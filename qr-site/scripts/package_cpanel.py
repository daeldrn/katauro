"""Package the static export for extraction into public_html/qr."""

from pathlib import Path
import sys
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parents[1]
output = root / "out"
filename = sys.argv[1] if len(sys.argv) == 2 else "katauro-qr-cpanel.zip"
if Path(filename).name != filename or not filename.lower().endswith(".zip"):
    raise SystemExit("Indica solo un nombre de archivo .zip, sin carpetas.")
archive = root / "artifacts" / filename

if not (output / "index.html").is_file():
    raise SystemExit("Falta out/index.html. Ejecuta npm run build primero.")
if not (output / ".htaccess").is_file():
    raise SystemExit("Falta out/.htaccess. Comprueba la exportación estática.")

with ZipFile(archive, "w", ZIP_DEFLATED) as bundle:
    for path in sorted(output.rglob("*")):
        if path.is_file():
            bundle.write(path, path.relative_to(output).as_posix())

print(f"Paquete listo: {archive}")
