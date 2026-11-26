const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const os = require('os');

const downloadsDir = path.join(os.homedir(), 'Downloads');
const arquivos = fs.readdirSync(downloadsDir);
const arquivoEntrada = arquivos.find(f => f.startsWith('img-natal.'));

if (!arquivoEntrada) {
  console.log("Arquivo 'img-natal' não encontrado na pasta Downloads.");
  process.exit(1);
}

async function processar() {
  const caminhoEntrada = path.join(downloadsDir, arquivoEntrada);
  const caminhoSaida = path.join(downloadsDir, 'img-natal-sem-fundo.png');

  const { data, info } = await sharp(caminhoEntrada)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const tolerancia = 245;

  // Remove o fundo branco mantendo 100% da resolução
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    if (r >= tolerancia && g >= tolerancia && b >= tolerancia) {
      data[i + 3] = 0; // Alpha = 0 (transparente)
    }
  }

  // Recorta as bordas transparentes vazias automaticamente (trim) e salva
  await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 }
  })
    .trim()
    .png()
    .toFile(caminhoSaida);

  console.log(`Pronto! Salvo em: ${caminhoSaida}`);
}

processar();
