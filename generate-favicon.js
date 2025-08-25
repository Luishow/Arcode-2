import sharp from 'sharp';
import { promises as fs } from 'fs';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Obter o diretório atual em ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Verificar se o diretório public existe
const publicDir = join(__dirname, 'public');
if (!existsSync(publicDir)) {
  mkdirSync(publicDir);
}

// Caminho para o arquivo SVG
const svgPath = join(__dirname, 'public', 'favicon.svg');

// Função para converter SVG para PNG
async function convertToPng(size, outputName) {
  try {
    await sharp(svgPath)
      .resize(size, size)
      .png()
      .toFile(join(publicDir, outputName));
    console.log(`✅ Gerado: ${outputName} (${size}x${size})`);
  } catch (error) {
    console.error(`❌ Erro ao gerar ${outputName}:`, error);
  }
}

// Gerar diferentes tamanhos
async function generateFavicons() {
  console.log('🚀 Gerando favicons a partir do SVG...');
  
  try {
    // Verificar se o arquivo SVG existe
    if (!existsSync(svgPath)) {
      console.error('❌ Arquivo SVG não encontrado em public/favicon.svg');
      return;
    }
    
    // Gerar os diferentes tamanhos
    await convertToPng(16, 'favicon-16x16.png');
    await convertToPng(32, 'favicon-32x32.png');
    await convertToPng(180, 'apple-touch-icon.png');
    await convertToPng(32, 'favicon.ico.png');
    
    console.log('✨ Todos os favicons foram gerados com sucesso!');
    console.log('');
    console.log('📋 Lembre-se de adicionar estas tags ao seu index.html:');
    console.log('<link rel="icon" type="image/svg+xml" href="/favicon.svg" />');
    console.log('<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />');
    console.log('<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />');
    console.log('<link rel="apple-touch-icon" href="/apple-touch-icon.png" />');
  } catch (error) {
    console.error('❌ Erro ao gerar favicons:', error);
  }
}

// Executar o gerador
generateFavicons(); 