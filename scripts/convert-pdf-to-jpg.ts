import { fromPath } from 'pdf2pic';
import path from 'path';
import fs from 'fs';

async function convertPdfToJpg() {
  const publicDir = path.resolve(process.cwd(), 'public');
  const pdfPath = path.join(publicDir, 'informe-analisis-tecnico.pdf');
  const outputDir = publicDir;
  const outputName = 'informe-analisis-tecnico';

  console.log('🖼️  Convirtiendo PDF a JPG...');
  console.log(`📄 Entrada: ${pdfPath}`);

  try {
    const options = {
      density: 200,
      saveFilename: outputName,
      savePath: outputDir,
      format: 'jpg',
      width: 1200,
      height: 1600,
    };

    const store = fromPath(pdfPath, options);
    const result = await store(1); // Convert first page
    
    console.log(`✅ JPG guardado en: ${result.path}`);
    console.log(`📊 Tamaño: ${result.size} bytes`);
    
    // Also convert all pages if needed
    const pageCount = await store.getPageCount();
    console.log(`📄 Total páginas en PDF: ${pageCount}`);
    
    if (pageCount > 1) {
      for (let i = 2; i <= pageCount; i++) {
        const pageResult = await store(i);
        console.log(`✅ Página ${i} guardada en: ${pageResult.path}`);
      }
    }
    
  } catch (error: any) {
    console.error('❌ Error convirtiendo PDF:', error.message);
    console.log('\n💡 pdf2pic requiere GraphicsMagick o ImageMagick instalado en el sistema.');
    console.log('   En Windows: choco install graphicsmagick  (o descargar de graphicsmagick.org)');
    process.exit(1);
  }
}

convertPdfToJpg();