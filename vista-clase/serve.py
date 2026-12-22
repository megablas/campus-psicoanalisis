"""Vista local del campus. Ejecutar con python vista-clase/serve.py."""
import re
import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]


class Campus(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        name = unquote(urlsplit(path).path).lstrip("/")
        if name in ("", "index.html"):
            name = "vista-clase/inicio.html"
        elif name in {"units/mapa.html", "units/glosario.html", "units/simulador.html"}:
            name = "vista-clase/herramientas.html"
        elif name == "units/casos.html":
            name = "units/simulador.html"
        elif re.fullmatch(r"units/(clase-[0-9]{2}|unit[1-4])\.html", name) and (ROOT / name).is_file():
            name = "vista-clase/index.html" if "/clase-" in name else "vista-clase/unidad.html"
        elif re.fullmatch(r"contenido/(clase-[0-9]{2}|unit[1-4])\.html", name):
            name = name.replace("contenido/", "units/")
        file = (ROOT / name).resolve()
        allowed = file.parent == ROOT and file.name in ("index.html", "style.css")
        for folder in ("vista-clase", "assets", "js", "units", "Textos"):
            if file.is_relative_to(ROOT / folder):
                allowed = file.suffix.lower() in {".html", ".js", ".css", ".woff2", ".png", ".svg", ".pdf", ".jpg", ".webp"}
        return str(file if allowed and file.is_file() else ROOT / ".no-publicado")

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=4175)
    ThreadingHTTPServer(("127.0.0.1", parser.parse_args().port), Campus).serve_forever()








