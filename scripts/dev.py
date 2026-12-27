#!/usr/bin/env python3
"""Run `python3 scripts/dev.py` for a built preview with automatic source rebuilds and reload."""
import hashlib
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import subprocess
import threading

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / '.build.noindex/site'
revision = ''
stop = threading.Event()
RELOAD = b'''<script>
// Development only. Keep the loaded revision, including across hidden-tab edits.
const loaded = '__DEV_LOADED_REVISION__';
async function checkBuild() {
  try {
    const current = await (await fetch('/__dev_revision', {cache:'no-store'})).text();
    if (loaded && current !== loaded && !document.hidden) {
      sessionStorage.setItem('dev-scroll', String(scrollY));
      location.reload();
    }
  } catch {}
}
const saved = sessionStorage.getItem('dev-scroll');
if (saved) { scrollTo(0, Number(saved)); sessionStorage.removeItem('dev-scroll'); }
checkBuild(); setInterval(checkBuild, 1000);
document.addEventListener('visibilitychange', checkBuild);
</script>'''


def fingerprint():
    digest = hashlib.sha256()
    inputs = [ROOT / name for name in ('package-lock.json', 'tsconfig.json')]
    for folder in ('docs', 'src', 'scripts', 'modmic'):
        inputs.extend(p for p in (ROOT / folder).rglob('*') if p.is_file() and '__pycache__' not in p.parts)
    for source in sorted(inputs):
        digest.update(str(source.relative_to(ROOT)).encode())
        digest.update(source.read_bytes())
    return digest.hexdigest()


def watch():
    global revision
    attempted = revision
    while not stop.is_set():
        current = fingerprint()
        if current != attempted:
            attempted = current
            result = subprocess.run(['python3', 'scripts/build.py'], cwd=ROOT)
            if result.returncode == 0:
                revision = current
        stop.wait(1)


class Preview(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(SITE), **kwargs)

    def do_GET(self):
        if self.path == '/__dev_revision':
            content = revision.encode()
        else:
            target = self.translate_path(self.path)
            file = Path(target) / 'index.html' if Path(target).is_dir() else Path(target)
            if file.suffix != '.html' or not file.is_file():
                return super().do_GET()
            script = RELOAD.replace(b'__DEV_LOADED_REVISION__', revision.encode())
            content = file.read_bytes().replace(b'</body>', script + b'</body>')
        self.send_response(200)
        self.send_header('Content-Type', 'text/html' if self.path != '/__dev_revision' else 'text/plain')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(content)))
        self.end_headers()
        self.wfile.write(content)


if __name__ == '__main__':
    subprocess.run(['python3', 'scripts/build.py'], cwd=ROOT, check=True)
    revision = fingerprint()
    threading.Thread(target=watch, daemon=True).start()
    server = ThreadingHTTPServer(('127.0.0.1', 8853), Preview)
    print('Preview with automatic reload at http://127.0.0.1:8853/', flush=True)
    try:
        server.serve_forever()
    finally:
        stop.set()
        server.server_close()
