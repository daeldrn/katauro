// Regenera la tarjeta social y los iconos a partir de los recursos propios.
// Sharp ya es una dependencia opcional de Next.js en este proyecto.
const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

const publicDir = path.resolve(__dirname, "../public");

async function main() {
  const photo = await sharp(path.join(publicDir, "fondo.webp"))
    .resize(510, 630, { fit: "cover", position: "north" })
    .png()
    .toBuffer();

  const wordmark = (await fs.readFile(path.join(publicDir, "logo.svg"), "utf8"))
    .replace(/fill="black"/g, 'fill="white"');
  const whiteWordmark = await sharp(Buffer.from(wordmark))
    .resize({ width: 420 })
    .png()
    .toBuffer();

  const panel = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#3b210e"/><stop offset="1" stop-color="#704318"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <rect x="690" width="510" height="630" fill="#694319"/>
    <rect x="684" width="6" height="630" fill="#63b3b4"/>
    <rect x="72" y="330" width="88" height="5" rx="2.5" fill="#63b3b4"/>
    <text x="72" y="409" fill="white" font-family="Arial, sans-serif" font-weight="700" font-size="55">Luminarias y tiendas</text>
    <text x="72" y="477" fill="white" font-family="Arial, sans-serif" font-weight="700" font-size="55">en La Habana</text>
    <text x="73" y="548" fill="#e8d8c4" font-family="Arial, sans-serif" font-size="26">Explora Katauro · Playa · Centro Habana</text>
  </svg>`);

  await sharp(panel)
    .composite([
      { input: photo, left: 690, top: 0 },
      { input: whiteWordmark, left: 72, top: 70 }
    ])
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, "social-card.png"));

  const favicon = path.join(publicDir, "favicon.svg");
  await Promise.all([
    sharp(path.join(publicDir, "logo.svg")).resize({ width: 600 }).png().toFile(path.join(publicDir, "logo.png")),
    sharp(favicon).resize(32, 32).png().toFile(path.join(publicDir, "favicon-32.png")),
    sharp(favicon).resize(180, 180).png().toFile(path.join(publicDir, "apple-touch-icon.png"))
  ]);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
