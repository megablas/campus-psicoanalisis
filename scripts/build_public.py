"""Construye en dist/ únicamente los archivos públicos del campus."""

from __future__ import annotations

import hashlib
import re
import shutil
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"

ROOT_FILES = (
    "index.html",
    "style.css",
    "bienvenida_foro.html",
    "forum_header.html",
    "forum_presentacion.html",
    "header_general.html",
    "mapa_conceptual.html",
    "notas_parcial2.html",
    "pautas_foro_consultas.html",
)
PUBLIC_DIRS = ("assets", "js", "units")
BASE = "/campus-psicoanalisis"


def build_campus() -> None:
    """Reproduce las rutas de vista-clase/serve.py en GitHub Pages."""
    source = ROOT / "vista-clase"
    public = DIST / "vista-clase"
    public.mkdir()
    shutil.copytree(source / "fonts", public / "fonts")

    def render(template: Path, target: Path) -> None:
        text = template.read_text(encoding="utf-8")
        # Las plantillas y sus scripts generan rutas desde la raíz en localhost.
        # Conservar fragmentos, separadores de cadenas y enlaces externos.
        text = re.sub(r"""((?:href|src)=["']|['"](?=(?:/units/|/contenido/|/\#)))/""",
                      lambda m: m[1] + BASE + "/", text)
        text = re.sub(r"""([?>]'|href=')/'\+""", lambda m: m[1] + BASE + "/'+", text)
        text = text.replace(BASE + "/contenido/", BASE + "/units/contenido-")
        if template.suffix == ".html":
            # Moodle puede conservar scripts y estilos de la publicación anterior.
            def version(match: re.Match) -> str:
                asset = public / match[1]
                digest = hashlib.sha256(asset.read_bytes()).hexdigest()[:12]
                return match[0] + "?v=" + digest
            text = re.sub(r'/vista-clase/([\w-]+\.(?:css|js))(?=")', version, text)
        target.write_text(text, encoding="utf-8")

    for file in source.iterdir():
        if file.suffix in {".css", ".png"}:
            shutil.copy2(file, public / file.name)
        elif file.suffix == ".js":
            render(file, public / file.name)

    render(source / "laboratorio.html", public / "laboratorio.html")
    render(source / "inicio.html", DIST / "index.html")
    units = DIST / "units"
    shutil.copy2(units / "simulador.html", units / "casos.html")
    for name in ("mapa", "glosario", "simulador"):
        render(source / "herramientas.html", units / f"{name}.html")
    for page in list(units.glob("*.html")):
        if re.fullmatch(r"clase-\d{2}|unit[1-4]", page.stem):
            # Mantener la base de los enlaces relativos de las fuentes.
            page.rename(units / ("contenido-" + page.name))
            template = "index.html" if page.stem.startswith("clase-") else "unidad.html"
            render(source / template, page)


class LinkCollector(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.links: list[str] = []

    def handle_starttag(self, _tag: str, attrs: list[tuple[str, str | None]]) -> None:
        for name, value in attrs:
            if name in {"href", "src"} and value:
                self.links.append(value)


def copy_public_files() -> None:
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()

    for relative in ROOT_FILES:
        source = ROOT / relative
        if source.exists():
            shutil.copy2(source, DIST / relative)

    for relative in PUBLIC_DIRS:
        shutil.copytree(ROOT / relative, DIST / relative)

    textos_dest = DIST / "Textos"
    for unit_dir in sorted((ROOT / "Textos").glob("Unidad [1-4]")):
        destination = textos_dest / unit_dir.name
        destination.mkdir(parents=True, exist_ok=True)
        for pdf in unit_dir.glob("*.pdf"):
            shutil.copy2(pdf, destination / pdf.name)

    build_campus()
    (DIST / ".nojekyll").touch()


def resolve_local(page: Path, raw_url: str) -> Path | None:
    if raw_url.startswith(("http://", "https://", "mailto:", "tel:", "data:", "javascript:", "#")):
        return None

    parsed = urlsplit(raw_url)
    relative = unquote(parsed.path).removeprefix(BASE + "/")
    if parsed.path.startswith(BASE + "/"):
        return (DIST / relative).resolve()
    if not relative:
        return None

    if relative.startswith("/"):
        target = DIST / relative.lstrip("/")
    else:
        target = page.parent / relative
    return target.resolve()


def validate_links() -> list[str]:
    errors: list[str] = []
    dist_root = DIST.resolve()

    for page in DIST.rglob("*.html"):
        parser = LinkCollector()
        parser.feed(page.read_text(encoding="utf-8"))

        for raw_url in parser.links:
            target = resolve_local(page, raw_url)
            if target is not None:
                try:
                    target.relative_to(dist_root)
                except ValueError:
                    errors.append(f"{page.relative_to(DIST)}: ruta fuera de dist: {raw_url}")
                else:
                    if not target.exists():
                        errors.append(f"{page.relative_to(DIST)}: no existe {raw_url}")

            file_values = parse_qs(urlsplit(raw_url).query).get("file", [])
            for file_url in file_values:
                nested_target = resolve_local(page, file_url)
                if nested_target is not None and not nested_target.exists():
                    errors.append(f"{page.relative_to(DIST)}: PDF inexistente {file_url}")

    return errors


def main() -> int:
    copy_public_files()
    errors = validate_links()
    if errors:
        print("Se encontraron enlaces locales rotos:", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1

    file_count = sum(1 for path in DIST.rglob("*") if path.is_file())
    print(f"Publicación lista: {file_count} archivos en {DIST}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
