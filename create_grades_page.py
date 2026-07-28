"""Genera la página pública de notas desde un CSV local ignorado por Git.

El archivo de entrada puede contener otras columnas, incluido DNI, pero la salida
sólo utiliza nombre, legajo y nota del segundo parcial.
"""

from __future__ import annotations

import argparse
import csv
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DEFAULT_INPUT = ROOT / "private" / "notas.csv"
DEFAULT_OUTPUT = ROOT / "notas_parcial2.html"
REQUIRED_FIELDS = {"NOMBRE Y APELLIDO", "N° LEGAJO", "2° PARCIAL"}


def read_rows(source: Path) -> list[dict[str, str]]:
    with source.open(encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        fields = set(reader.fieldnames or [])
        missing = REQUIRED_FIELDS - fields
        if missing:
            raise ValueError(f"Faltan columnas requeridas: {', '.join(sorted(missing))}")

        rows = []
        for row in reader:
            grade = (row.get("2° PARCIAL") or "").strip()
            if not grade.isdigit():
                continue
            rows.append(
                {
                    "legajo": (row.get("N° LEGAJO") or "").strip(),
                    "nombre": (row.get("NOMBRE Y APELLIDO") or "").strip(),
                    "nota": grade,
                }
            )
        return rows


def render_rows(rows: list[dict[str, str]]) -> str:
    rendered = []
    for index, row in enumerate(rows):
        class_name = ' class="is-alt"' if index % 2 == 0 else ""
        rendered.append(
            f"""        <tr{class_name}>
          <td>{escape(row['legajo'])}</td>
          <td>{escape(row['nombre'])}</td>
          <td class="grade">{escape(row['nota'])}</td>
        </tr>"""
        )
    return "\n".join(rendered)


def render_page(rows: list[dict[str, str]]) -> str:
    return f"""<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Notas Segundo Parcial | Psicoanálisis</title>
  <link rel="stylesheet" href="style.css">
  <style>
    body {{ background: #f8fafc; padding: 2rem; }}
    .grades-container {{ max-width: 800px; margin: auto; background: white; border-radius: 20px; overflow: hidden; }}
    .grades-header {{ padding: 2rem; background: var(--accent-color); color: white; text-align: center; }}
    .table-wrap {{ overflow-x: auto; }}
    table {{ width: 100%; border-collapse: collapse; min-width: 560px; }}
    caption {{ padding: 1rem; text-align: left; font-weight: 600; }}
    th, td {{ padding: 15px 20px; border-bottom: 1px solid rgba(0, 0, 0, .06); text-align: left; }}
    th {{ background: rgba(0, 0, 0, .02); }}
    .is-alt {{ background: rgba(0, 0, 0, .01); }}
    .grade {{ font-weight: 800; color: var(--accent-color); text-align: center; }}
    .back-link {{ display: block; max-width: 800px; margin: 0 auto 1rem; }}
  </style>
</head>
<body>
  <a href="index.html" class="back-link">← Volver al inicio</a>
  <main class="grades-container">
    <header class="grades-header">
      <h1>Notas Segundo Parcial</h1>
      <p>Resultados del Segundo Parcial Evaluador · 2026</p>
    </header>
    <div class="table-wrap">
      <table>
        <caption>{len(rows)} resultados publicados</caption>
        <thead>
          <tr>
            <th scope="col">Legajo</th>
            <th scope="col">Nombre y apellido</th>
            <th scope="col">Nota</th>
          </tr>
        </thead>
        <tbody>
{render_rows(rows)}
        </tbody>
      </table>
    </div>
  </main>
</body>
</html>
"""


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, default=DEFAULT_INPUT)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()

    if not args.input.exists():
        parser.error(
            f"No existe {args.input}. Copia examples/notas.example.csv a "
            "private/notas.csv y reemplaza los datos."
        )

    rows = read_rows(args.input)
    args.output.write_text(render_page(rows), encoding="utf-8")
    print(f"Página generada con {len(rows)} resultados: {args.output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
