// Draws the app icons and the social sharing images. Run again only if the name or colours change:
//   node scripts/brand-images.mjs
import { mkdtempSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const temp = mkdtempSync(path.join(os.tmpdir(), 'brand-'))
const posix = (value) => value.replaceAll('\\', '/')
writeFileSync(
  path.join(temp, 'fonts.conf'),
  `<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig>
    <dir>${posix(root)}/node_modules/@fontsource/tiro-bangla/files</dir>
    <cachedir>${posix(temp)}/cache</cachedir>
  </fontconfig>`,
)
process.env.FONTCONFIG_FILE = path.join(temp, 'fonts.conf')
const { default: sharp } = await import('sharp')

const [paper, green, ink, rule, red] = ['#edf1ec', '#0f3b30', '#17201c', '#c3cdc5', '#b3261e']

// The mark is the courtroom plan reduced to the bench, the two counsel tables and the person.
const mark = (pad) => `
  <rect width="512" height="512" fill="${green}"/>
  <g transform="translate(256 256) scale(${pad}) translate(-256 -256)">
    <circle cx="256" cy="104" r="40" fill="${red}" stroke="${paper}" stroke-width="10"/>
    <rect x="116" y="176" width="280" height="84" fill="${paper}"/>
    <g fill="none" stroke="${paper}" stroke-width="22">
      <rect x="75" y="331" width="142" height="80"/>
      <rect x="295" y="331" width="142" height="80"/>
    </g>
  </g>`
const icon = (pad) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">${mark(pad)}</svg>`)

await Promise.all([
  sharp(icon(1)).resize(192).png().toFile(path.join(root, 'public/icon-192.png')),
  sharp(icon(1)).png().toFile(path.join(root, 'public/icon-512.png')),
  sharp(icon(0.72)).png().toFile(path.join(root, 'public/icon-maskable.png')),
  sharp(icon(0.85)).resize(180).png().toFile(path.join(root, 'src/app/apple-icon.png')),
])
writeFileSync(path.join(root, 'src/app/icon.svg'), icon(1))

const share = {
  bn: ['আজিজুর রহমান দুলু', 'অ্যাডভোকেট, বাংলাদেশ সুপ্রিম কোর্ট', 'সাবেক বিচারক', 108],
  en: ['Azizur Rahman Dulu', 'Advocate, Supreme Court of Bangladesh', 'Former judge', 104],
}
for (const [locale, [name, role, past, size]] of Object.entries(share)) {
  const text = (x, y, px, fill, value) =>
    `<text x="${x}" y="${y}" font-family="Tiro Bangla" font-size="${px}" fill="${fill}">${value}</text>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="${paper}"/>
    <rect x="72" y="92" width="14" height="446" fill="${red}"/>
    ${text(128, 330, size, green, name)}
    ${text(130, 414, 46, ink, role)}
    ${text(130, 478, 38, ink, past)}
    <g transform="translate(128 92)" fill="none" stroke="${green}" stroke-width="4">
      <rect x="40" y="26" width="90" height="28" fill="${green}"/>
      <rect x="0" y="82" width="70" height="28"/><rect x="100" y="82" width="70" height="28"/>
      <circle cx="85" cy="10" r="9" fill="${red}" stroke="none"/>
    </g>
    <path d="M128 538H1128" stroke="${rule}" stroke-width="2"/>
  </svg>`
  await sharp(Buffer.from(svg)).png({ palette: true }).toFile(path.join(root, `public/og-${locale}.png`))
}
