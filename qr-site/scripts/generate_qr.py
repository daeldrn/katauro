"""Generate print-ready QR files for the production landing URL."""

from pathlib import Path
from PIL import Image
from qrcodegen import QrCode

URL = "https://katauro.com/qr"
QUIET_ZONE = 4
PIXELS_PER_MODULE = 32

root = Path(__file__).resolve().parents[1]
target = root / "artifacts"
target.mkdir(exist_ok=True)

qr = QrCode.encode_text(URL, QrCode.Ecc.HIGH)
size = qr.get_size() + QUIET_ZONE * 2
svg = [
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" shape-rendering="crispEdges">',
    f'<title>QR para {URL}</title>',
    f'<rect width="{size}" height="{size}" fill="white"/>',
]
image = Image.new("RGB", (size * PIXELS_PER_MODULE, size * PIXELS_PER_MODULE), "white")
pixels = image.load()

for y in range(qr.get_size()):
    for x in range(qr.get_size()):
        if qr.get_module(x, y):
            col, row = x + QUIET_ZONE, y + QUIET_ZONE
            svg.append(f'<rect x="{col}" y="{row}" width="1" height="1" fill="black"/>')
            for py in range(row * PIXELS_PER_MODULE, (row + 1) * PIXELS_PER_MODULE):
                for px in range(col * PIXELS_PER_MODULE, (col + 1) * PIXELS_PER_MODULE):
                    pixels[px, py] = (0, 0, 0)

svg.append("</svg>")
(target / "katauro-qr.svg").write_text("\n".join(svg) + "\n", encoding="utf-8")
image.save(target / "katauro-qr.png", optimize=True)
print(f"Generated QR for {URL} ({qr.get_size()}x{qr.get_size()} modules)")
