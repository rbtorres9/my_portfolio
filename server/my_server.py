from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from urllib.parse import parse_qs
from datetime import datetime
from pathlib import Path

# paths based on this file's location
SERVER_DIR = Path(__file__).resolve().parent
MYSITE_DIR = SERVER_DIR.parent / "my_site"   
MESSAGES_FILE = SERVER_DIR / "messages.txt"


MAX_BYTES = 10_000  # reject anything larger than ~10 KB

class Handler(SimpleHTTPRequestHandler):
    # hide the server folder from visitors
    def translate_path(self, path):
        full = Path(super().translate_path(path)).resolve()
        if full == SERVER_DIR or SERVER_DIR in full.parents:
            return str(MYSITE_DIR / "__blocked__")   # doesn't exist -> 404
        return str(full)

    def do_POST(self):
        if self.path != "/message":
            self.send_error(404)
            return
        length = int(self.headers.get("Content-Length", 0))
        if length > MAX_BYTES:
            self.send_error(413)
            return
        data = parse_qs(self.rfile.read(length).decode("utf-8"))
        # write next to my_server.py 
        with open(MESSAGES_FILE, "a", encoding="utf-8") as f:
            f.write(f"--- {datetime.now():%Y-%m-%d %H:%M:%S} ---\n")
            for key in ("visitor_name", "visitor_message"): # from input name="<>" in fieldset
                f.write(f"{key}: {data.get(key, [''])[0]}\n")
        self.send_response(200)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.end_headers()
        self.wfile.write("Message received".encode("utf-8"))

# serve the parent folder
handler = partial(Handler, directory=str(MYSITE_DIR))
with ThreadingHTTPServer(("0.0.0.0", 8000), handler) as httpd:
    print(f"Serving {MYSITE_DIR.name} at http://localhost:8000 (Ctrl+C to stop)")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down...")
print("Server stopped.")