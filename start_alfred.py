#!/usr/bin/env python3
"""Start Alfred's private static site. No external network listener."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser

ROOT = Path(__file__).resolve().parent / "site"
HOST, PORT = "127.0.0.1", 8765
URL = f"http://{HOST}:{PORT}/alfred-study-hub.html"

def main():
    if not (ROOT / "alfred-study-hub.html").is_file():
        raise SystemExit("Extract the complete ZIP before running this launcher.")
    try:
        server = ThreadingHTTPServer((HOST, PORT), partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
    except OSError as exc:
        raise SystemExit(f"Cannot start Alfred at {HOST}:{PORT}. Close the other local server using this port and retry. Details: {exc}")
    with server:
        print(f"Alfred University: {URL}\nKeep this window open. Press Ctrl+C to stop.", flush=True)
        try:
            webbrowser.open(URL)
        except Exception:
            print("Open the address above manually.", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nAlfred stopped.")

if __name__ == "__main__":
    main()
