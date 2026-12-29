# -*- coding: utf-8 -*-
"""nonxo 網站編輯模式：只在這台電腦上執行的小伺服器（Python 3.8 以上，不用另外安裝套件）。

- 只接受本機 127.0.0.1 的連線；寫檔與 Claude 的請求都要帶開啟時產生的一次性密碼。
- 只能改網站資料夾裡「已經存在」的 .html / .js / .css；每次寫入前先備份到 _editor/backups/。
"""
import argparse, glob, hashlib, json, mimetypes, os, re, secrets, shutil, socket, subprocess, sys, threading, time, urllib.parse, urllib.request, webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
UI = os.path.join(HERE, 'ui')
BACKUPS = os.path.join(HERE, 'backups')
KEEP_BACKUPS = 60                      # 每個檔案保留最近幾份備份
TOKEN = secrets.token_urlsafe(24)
WINDOWS = os.name == 'nt'
EDITABLE = ('.html', '.js', '.css')

LOCK = threading.RLock()
DRAFTS = {}                            # 預覽用的暫存內容（不寫入硬碟）
SNAPSHOTS = {}                         # Claude 每次修改前的內容，用來還原
CLAUDE = {'proc': None, 'stop': False}

for ext, t in {'.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp4': 'video/mp4', '.svg': 'image/svg+xml',
               '.woff2': 'font/woff2', '.woff': 'font/woff', '.html': 'text/html', '.json': 'application/json'}.items():
    mimetypes.add_type(t, ext)         # Windows 登錄檔的對應有時是錯的，這裡直接指定


def sha(data):
    return hashlib.sha256(data).hexdigest()[:24]


def inside(rel):
    """網址路徑 → 網站資料夾裡的實際路徑；跑到外面或隱藏資料夾就回傳 None"""
    rel = rel.replace('\\', '/').lstrip('/')
    full = os.path.realpath(os.path.join(ROOT, rel))
    base = os.path.realpath(ROOT)
    if full != base and not full.startswith(base + os.sep):
        return None
    if any(p.startswith('.') for p in os.path.relpath(full, base).split(os.sep) if p != '.'):
        return None
    return full


def editable(rel):
    full = inside(rel)
    if not full or not full.lower().endswith(EDITABLE) or not os.path.isfile(full):
        return None
    editor = os.path.realpath(HERE)
    return None if full == editor or full.startswith(editor + os.sep) else full


def read(full):
    with open(full, 'rb') as f:
        return f.read()


def backup(rel, data):
    folder = os.path.join(BACKUPS, *rel.replace('\\', '/').split('/'))
    os.makedirs(folder, exist_ok=True)
    name = time.strftime('%Y%m%d-%H%M%S') + '-%03d' % (time.time() * 1000 % 1000) + os.path.splitext(rel)[1]
    with open(os.path.join(folder, name), 'wb') as f:
        f.write(data)
    for old in sorted(os.listdir(folder))[:-KEEP_BACKUPS]:
        os.remove(os.path.join(folder, old))


def write(rel, full, data):
    """先備份再寫入；用暫存檔替換，避免寫到一半壞掉"""
    old = read(full)
    if old == data:
        return
    backup(rel, old)
    tmp = full + '.nxtmp'
    with open(tmp, 'wb') as f:
        f.write(data)
    for i in range(6):
        try:
            os.replace(tmp, full)
            return
        except PermissionError:        # Windows：檔案剛好被別的程式開著
            time.sleep(0.15)
    os.remove(tmp)
    raise OSError('檔案被其他程式占用，沒有寫入：' + rel)


def site_files():
    """Claude 可能會改到的文字檔"""
    out = {}
    for pat in ('*.html', 'works/*.js', 'js/*.js', 'css/*.css'):
        for full in glob.glob(os.path.join(ROOT, *pat.split('/'))):
            out[os.path.relpath(full, ROOT).replace(os.sep, '/')] = read(full)
    return out


# ---------------------------------------------------------------- Claude
def find_claude():
    home = os.path.expanduser('~')
    app, local = os.environ.get('APPDATA', ''), os.environ.get('LOCALAPPDATA', '')
    found = [shutil.which('claude')]
    if WINDOWS:
        found += [os.path.join(home, '.local', 'bin', 'claude.exe'), os.path.join(app, 'npm', 'claude.cmd')]
        # Claude 桌面版自己帶的 Claude Code
        ver = lambda p: [int(x) for x in re.search(r'claude-code[\\/](\d+(?:\.\d+)*)', p)[1].split('.')] if re.search(r'claude-code[\\/]\d', p) else []
        for base in (app, os.path.join(local, 'Packages', 'Claude_*', 'LocalCache', 'Roaming')):
            code = os.path.join(base, 'Claude', 'claude-code', '*')      # 新版多一層資料夾
            found += sorted(glob.glob(os.path.join(code, 'claude.exe')) + glob.glob(os.path.join(code, '*', 'claude.exe')), key=ver, reverse=True)
    else:
        found.append(os.path.join(home, '.local', 'bin', 'claude'))
    return next((p for p in found if p and os.path.isfile(p)), None)


def claude_env():
    return {k: v for k, v in os.environ.items() if not k.startswith('CLAUDECODE') and k != 'CLAUDE_CODE_ENTRYPOINT'}


def stop_claude():
    p = CLAUDE['proc']
    if not p or p.poll() is not None:
        return
    CLAUDE['stop'] = True
    if WINDOWS:
        subprocess.run(['taskkill', '/F', '/T', '/PID', str(p.pid)], capture_output=True, creationflags=0x08000000)
    else:
        p.terminate()


RULES = """你在 nonxo.studio 的網站資料夾裡工作，使用者正在「編輯模式」看著網頁，透過旁邊的對話框請你修改。
- 用繁體中文回答，簡短，先說改了什麼。不要提到程式碼細節，除非對方問。
- 只改對方要求的地方，其他文字、排版、註解保持原樣。語意不清楚時，先問一句再動手。
- 作品頁 case.html?p=<id> 的內容在 works/<id>.js；共用版型是 js/case.js 與 css/case.css（會影響所有作品頁）。只想改單一作品的樣式時，寫在該作品檔的 css 欄位，選擇器用 .case-<id> 開頭。
- 作品名稱、列表與首頁精選在 js/works-data.js。
- 改了 css/ 或 js/ 的共用檔時，把引用它的頁面裡的 ?v= 數字加一。
- 不要動 _editor、以往版本、unused 資料夾。"""


def run_claude(req, emit):
    exe = find_claude()
    if not exe:
        emit({'t': 'missing'})
        return
    before = site_files()
    cmd = [exe, '-p', '--output-format', 'stream-json', '--verbose', '--include-partial-messages',
           '--permission-mode', 'acceptEdits', '--tools', 'Read,Edit,Write,Glob,Grep', '--strict-mcp-config']
    if re.fullmatch(r'[0-9a-f-]{36}', req.get('session') or ''):
        cmd += ['--resume', req['session']]
    prompt = ('' if req.get('session') else '<rules>\n' + RULES + '\n</rules>\n\n') + req['prompt']
    kw = {'creationflags': 0x08000000} if WINDOWS else {}
    p = subprocess.Popen(cmd, cwd=ROOT, env=claude_env(), stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE, **kw)
    CLAUDE.update(proc=p, stop=False)
    errs = []
    threading.Thread(target=lambda: errs.append(p.stderr.read()), daemon=True).start()
    done, touched = False, set()       # touched：Claude 自己動過的檔案（別的程式同時改的不算）
    try:
        try:
            p.stdin.write(prompt.encode('utf-8'))
            p.stdin.close()
        except OSError:
            pass
        for raw in p.stdout:
            try:
                m = json.loads(raw.decode('utf-8', 'replace'))
            except ValueError:
                continue
            kind = m.get('type')
            if kind == 'stream_event':
                ev = m.get('event', {})
                if ev.get('type') == 'content_block_delta' and ev.get('delta', {}).get('type') == 'text_delta':
                    emit({'t': 'text', 'd': ev['delta']['text']})
                elif ev.get('type') == 'content_block_start' and ev.get('content_block', {}).get('type') == 'text':
                    emit({'t': 'para'})
            elif kind == 'assistant':
                for c in m.get('message', {}).get('content', []):
                    if isinstance(c, dict) and c.get('type') == 'tool_use':
                        path = c.get('input', {}).get('file_path') or ''
                        if path and c.get('name') in ('Edit', 'Write'):
                            touched.add(os.path.normcase(os.path.realpath(os.path.join(ROOT, path))))
                        emit({'t': 'tool', 'name': c.get('name'), 'file': os.path.basename(path.replace('\\', '/'))})
            elif kind == 'result':
                done = True
                text = m.get('result') if isinstance(m.get('result'), str) else ''
                login = bool(m.get('is_error')) and bool(re.search(r'log ?in|authenticat|oauth|api key', text, re.I))
                emit({'t': 'result', 'ok': not m.get('is_error'), 'text': text, 'session': m.get('session_id'), 'login': login})
        p.wait()
    finally:
        if p.poll() is None:           # 視窗被關掉：不讓它在背景繼續改
            stop_claude()
            p.wait()
        after = site_files()
        changed = [k for k in after if before.get(k) != after[k] and os.path.normcase(os.path.realpath(os.path.join(ROOT, k))) in touched]
        restorable = [k for k in changed if k in before]
        snap = None
        if restorable:
            snap = secrets.token_hex(6)
            for k in restorable:
                backup(k, before[k])
            SNAPSHOTS[snap] = {k: (before[k], sha(after[k])) for k in restorable}
        CLAUDE['proc'] = None
    if not done:
        time.sleep(0.1)
        msg = b''.join(errs).decode('utf-8', 'replace').strip()[-600:]
        emit({'t': 'stopped'} if CLAUDE['stop'] else
             {'t': 'result', 'ok': False, 'text': msg or 'Claude 沒有回應就結束了', 'login': bool(re.search(r'log ?in|authenticat', msg, re.I))})
    emit({'t': 'changed', 'files': changed, 'undo': snap})


# ---------------------------------------------------------------- HTTP
class Handler(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    server_version = 'nonxo-editor'

    def log_message(self, *a):
        pass

    def local(self):
        """擋掉其他網站借用瀏覽器來連（DNS rebinding）"""
        return re.fullmatch(r'(127\.0\.0\.1|localhost)(:\d+)?', self.headers.get('Host', '')) is not None

    def reply(self, code, body, ctype='application/json; charset=utf-8', extra=None):
        if not isinstance(body, bytes):
            body = json.dumps(body, ensure_ascii=False).encode('utf-8')
        self.send_response(code)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        for k, v in (extra or {}).items():
            self.send_header(k, v)
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(body)

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        if not self.local():
            return self.reply(403, {'error': 'local only'})
        u = urllib.parse.urlsplit(self.path)
        path = urllib.parse.unquote(u.path)
        if path == '/__nxe/ping':
            return self.reply(200, {'app': 'nonxo-editor', 'root': ROOT})
        if path in ('/__nxe', '/__nxe/'):
            page = read(os.path.join(UI, 'index.html')).replace(b'%TOKEN%', TOKEN.encode())
            return self.reply(200, page, 'text/html; charset=utf-8', {'X-Frame-Options': 'DENY'})
        if path.startswith('/__nxe/'):
            name = path[7:]
            full = os.path.join(UI, name)
            if re.fullmatch(r'[\w.-]+', name) and os.path.isfile(full):
                return self.reply(200, read(full), mimetypes.guess_type(full)[0] + '; charset=utf-8')
            return self.reply(404, {'error': 'not found'})
        if path.endswith('/'):
            path += 'index.html'
        # 編輯預覽：優先給暫存內容
        q = urllib.parse.parse_qs(u.query).get('__nxe') or \
            urllib.parse.parse_qs(urllib.parse.urlsplit(self.headers.get('Referer', '')).query).get('__nxe')
        if q:
            draft = DRAFTS.get(q[0], {}).get(path.lstrip('/'))
            if draft is not None:
                return self.reply(200, draft.encode('utf-8'), mimetypes.guess_type(path)[0] + '; charset=utf-8')
        full = inside(path)
        if not full or not os.path.isfile(full):
            return self.reply(404, b'not found', 'text/plain')
        self.send_file(full)

    def send_file(self, full):
        size = os.path.getsize(full)
        ctype = mimetypes.guess_type(full)[0] or 'application/octet-stream'
        if ctype.startswith('text/') or ctype.endswith('javascript'):
            ctype += '; charset=utf-8'
        start, end, code = 0, size - 1, 200
        m = re.fullmatch(r'bytes=(\d*)-(\d*)', self.headers.get('Range', ''))
        if m and size and (m[1] or m[2]):   # 影片需要分段讀取
            start, end = (int(m[1]), int(m[2]) if m[2] else size - 1) if m[1] else (max(0, size - int(m[2])), size - 1)
            end = min(end, size - 1)
            if start > end:
                return self.reply(416, b'', 'text/plain', {'Content-Range': 'bytes */%d' % size})
            code = 206
        self.send_response(code)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(end - start + 1))
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Cache-Control', 'no-cache' if full.lower().endswith(EDITABLE) else 'max-age=600')
        if code == 206:
            self.send_header('Content-Range', 'bytes %d-%d/%d' % (start, end, size))
        self.end_headers()
        if self.command == 'HEAD':
            return
        left = end - start + 1
        with open(full, 'rb') as f:
            f.seek(start)
            while left > 0:
                chunk = f.read(min(262144, left))
                if not chunk:
                    break
                try:
                    self.wfile.write(chunk)
                except OSError:        # 瀏覽器中途不要了，正常現象
                    self.close_connection = True
                    return
                left -= len(chunk)

    def do_POST(self):
        size = int(self.headers.get('Content-Length') or 0)
        body = self.rfile.read(size) if size <= 30_000_000 else b''
        if not self.local() or not secrets.compare_digest(self.headers.get('X-NXE-Token', ''), TOKEN):
            return self.reply(403, {'error': '這個分頁已過期，請重新整理'})
        try:
            req = json.loads(body.decode('utf-8') or '{}')
            fn = getattr(self, 'api_' + self.path.rsplit('/', 1)[-1], None) if self.path.startswith('/__nxe/api/') else None
            if not fn:
                return self.reply(404, {'error': 'not found'})
            fn(req)
        except (OSError, ValueError, KeyError) as e:
            self.reply(500, {'error': str(e)})

    def api_open(self, req):
        out = {}
        for rel in req['files']:
            full = editable(rel)
            if full:
                data = read(full)
                out[rel] = {'text': data.decode('utf-8'), 'hash': sha(data)}
        self.reply(200, {'files': out})

    def api_stat(self, req):
        out = {}
        for rel in req['files']:
            full = editable(rel)
            out[rel] = sha(read(full)) if full else None
        self.reply(200, {'files': out})

    def api_draft(self, req):
        with LOCK:
            DRAFTS[req['key']] = req['files']
            for k in list(DRAFTS)[:-6]:
                del DRAFTS[k]
        self.reply(200, {})

    def api_save(self, req):
        with LOCK:
            jobs, clash = [], []
            for f in req['files']:
                full = editable(f['path'])
                if not full:
                    raise ValueError('不能寫入這個檔案：' + f['path'])
                if sha(read(full)) != f['base'] and not req.get('force'):
                    clash.append(f['path'])
                jobs.append((f['path'], full, f['text'].encode('utf-8')))
            if clash:
                return self.reply(409, {'clash': clash})
            for job in jobs:
                write(*job)
            self.reply(200, {'files': {rel: sha(data) for rel, _, data in jobs}})

    def api_undo(self, req):
        with LOCK:
            snap = SNAPSHOTS.get(req['id'])
            if not snap:
                raise ValueError('找不到這次修改的紀錄，備份在 _editor/backups')
            done, skipped = [], []
            for rel, (data, after) in snap.items():
                full = editable(rel)
                if full and sha(read(full)) == after:
                    write(rel, full, data)
                    done.append(rel)
                else:                  # 之後又被改過，不蓋掉新的內容
                    skipped.append(rel)
            if not skipped:
                del SNAPSHOTS[req['id']]
            self.reply(200, {'done': done, 'skipped': skipped})

    def api_claude(self, req):
        with LOCK:
            if CLAUDE['proc']:
                return self.reply(409, {'error': 'Claude 還在處理上一件事'})
            CLAUDE['proc'] = subprocess.Popen([sys.executable, '-c', ''])   # 先占位
        self.send_response(200)
        self.send_header('Content-Type', 'application/x-ndjson; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Connection', 'close')
        self.end_headers()
        self.close_connection = True

        def emit(o):
            self.wfile.write((json.dumps(o, ensure_ascii=False) + '\n').encode('utf-8'))
            self.wfile.flush()
        try:
            run_claude(req, emit)
        except OSError as e:
            try:
                emit({'t': 'result', 'ok': False, 'text': str(e), 'login': False})
            except OSError:
                pass
        finally:
            CLAUDE['proc'] = None

    def api_stop(self, req):
        stop_claude()
        self.reply(200, {})

    def api_status(self, req):
        self.reply(200, {'claude': bool(find_claude())})

    def api_login(self, req):
        exe = find_claude()
        if not exe or not WINDOWS:
            return self.reply(200, {'ok': False})
        subprocess.Popen([exe], cwd=ROOT, env=claude_env(), creationflags=subprocess.CREATE_NEW_CONSOLE)
        self.reply(200, {'ok': True})


class Server(ThreadingHTTPServer):
    daemon_threads = True

    def handle_error(self, request, client_address):
        if not isinstance(sys.exc_info()[1], ConnectionError):   # 瀏覽器換頁時中斷連線是正常的
            super().handle_error(request, client_address)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--port', type=int, default=5577)
    ap.add_argument('--no-open', action='store_true')
    a = ap.parse_args()
    url = None
    for port in range(a.port, a.port + 10):
        try:                           # 已經開著就直接開網頁
            with urllib.request.build_opener(urllib.request.ProxyHandler({})).open('http://127.0.0.1:%d/__nxe/ping' % port, timeout=0.5) as r:
                info = json.load(r)
            if info.get('app') == 'nonxo-editor' and info.get('root') == ROOT:
                url = 'http://127.0.0.1:%d/__nxe/' % port
                print('編輯模式已經開著：' + url)
                if not a.no_open:
                    webbrowser.open(url)
                return
            continue
        except (OSError, ValueError):
            pass
        with socket.socket() as s:
            if s.connect_ex(('127.0.0.1', port)) == 0:
                continue               # 被別的程式用掉了
        try:
            httpd = Server(('127.0.0.1', port), Handler)
        except OSError:
            continue
        url = 'http://127.0.0.1:%d/__nxe/' % port
        break
    if not url:
        sys.exit('找不到可用的連接埠')
    print('\n  nonxo 編輯模式已開啟：' + url + '\n  用完直接關掉這個視窗就好。\n', flush=True)
    if not a.no_open:
        webbrowser.open(url)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        stop_claude()


if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    main()
