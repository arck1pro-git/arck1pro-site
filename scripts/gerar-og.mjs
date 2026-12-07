// Gera public/og.jpg, a imagem de compartilhamento do site.
//
// A metadata apontava para hero.png: 2560px de lado e 2,7 MB. WhatsApp e X têm
// limite prático bem abaixo disso e simplesmente não geravam preview. Aqui sai
// um 1200x630 (a proporção que Open Graph pede) recomprimido até caber em
// 300 KB.
//
// Uso: node scripts/gerar-og.mjs
import sharp from 'sharp'
import { stat } from 'node:fs/promises'

const ORIGEM = 'public/hero.png'
const SAIDA = 'public/og.jpg'
const LIMITE = 300 * 1024

let qualidade = 82
let bytes = Infinity

// Desce a qualidade em passos até caber no limite, em vez de fixar um número:
// se a hero for trocada por uma imagem mais detalhada, o script se ajusta.
while (qualidade >= 50) {
  await sharp(ORIGEM)
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: qualidade, progressive: true, mozjpeg: true, chromaSubsampling: '4:2:0' })
    .toFile(SAIDA)

  bytes = (await stat(SAIDA)).size
  if (bytes <= LIMITE) break
  qualidade -= 6
}

const meta = await sharp(SAIDA).metadata()
console.log(`og.jpg ${meta.width}x${meta.height} q=${qualidade} ${(bytes / 1024).toFixed(0)} KB`)

if (bytes > LIMITE) {
  console.error(`acima do limite de ${LIMITE / 1024} KB`)
  process.exitCode = 1
}
