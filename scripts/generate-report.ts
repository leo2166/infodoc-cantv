import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

const REPORT_CONTENT = `
ANALISIS TECNICO - INFODOC CANTV
=================================

Fecha: ${new Date().toLocaleDateString('es-VE')}
Proyecto: InfoDoc - Portal para Jubilados CANTV
Ubicacion: C:\\Users\\Lucidio\\Proyectos\\infodoc-cantv

---

1. ARQUITECTURA GENERAL
-----------------------
- Framework: Next.js 14.2.32 (App Router)
- Frontend: React 18.2 + TypeScript 5 + Tailwind CSS v4
- UI: Radix UI (shadcn/ui) - 45+ componentes
- Backend: API Routes Next.js (Node/Edge Runtime)
- IA: Cascada multi-LLM (Gemini -> OpenRouter -> Groq -> DeepSeek)
- Storage: Cloudflare R2 (S3-compatible)
- Deploy: Vercel

---

2. DEPENDENCIAS CLAVE
---------------------
- IA/LLM: @google/genai, groq-sdk, openai, @google/generative-ai
- Search/RAG: Tavily API, pdf-parse, mammoth
- Storage: @aws-sdk/client-s3 (R2), sharp
- Forms: react-hook-form, zod, @hookform/resolvers
- Analytics: @vercel/analytics
- Utils: date-fns, bcv-divisas, recharts, turndown

---

3. ERRORES CRITICOS (Prioridad ALTA)
------------------------------------
[CRITICO] API Keys HARDCODEADAS en .env.local (lineas 4-24)
   - GOOGLE_API_KEY, GROQ_API_KEY, OPENROUTER_API_KEY
   - DEEPSEEK_API_KEY, TAVILY_API_KEY
   - RIESGO: Fuga de credenciales si se commitea
   - ACCION: Rotar TODAS las keys inmediatamente en Vercel Dashboard

[CRITICO] Timeouts agresivos (4-5s) en chat-deepseek/route.ts:24-28
   - Limite Vercel = 10s total
   - Fallos en cascada bajo carga
   - ACCION: Aumentar timeouts, usar Edge Runtime

[CRITICO] Rutas hardcodeadas a ../bootie-dev (admin/upload/route.ts:17-18)
   - No existe en produccion Vercel
   - ACCION: Configurar por variables de entorno

[CRITICO] exec() sincronico para rebuild KB (admin/upload/route.ts:64-81)
   - Bloquea event loop, timeout en archivos grandes
   - ACCION: Mover a background job (Inngest/Upstash QStash)

---

4. ERRORES MEDIOS
-----------------
[ALTO] Duplicacion endpoints chat: /api/chat (proxy Bootie) vs /api/chat-deepseek (cascada propia)
[ALTO] Clasificador por regex fragil (query-classifier.ts:8-38)
[ALTO] dns.setDefaultResultOrder() global (side-effect peligroso)
[ALTO] Backup files en produccion (*.backup, *.qwen.backup)

---

5. OPORTUNIDADES DE OPTIMIZACION (Priorizadas)
----------------------------------------------
1. SEGURIDAD: Rotar todas las API keys expuestas
2. ARQUITECTURA IA: Unificar endpoints, mover cascada a lib/ai-cascade.ts
3. PROCESAMIENTO DOCS: Async/Queue (Vercel Blob + Background job)
4. CONFIG: Rutas por entorno (lib/config.ts)
5. PERFORMANCE: ISR/SSG paginas estaticas, RSC, Edge Runtime
6. CLASIFICADOR: Upgrade a embeddings (text-embedding-3-small)
7. OBSERVABILIDAD: Sentry/Vercel Analytics, logs estructurados
8. ACCESIBILIDAD: aria-live en chat, axe-core en CI
9. BUNDLE: Tree-shaking lucide-recharts, dynamic imports
10. LIMPIEZA: Eliminar backup_28_ene_2026/, test-*.js, *.backup

---

6. PLAN DE ACCION RECOMENDADO
-----------------------------
INMEDIATO (Hoy):
  [ ] Rotar TODAS las API keys en Vercel Dashboard
  [ ] Eliminar .env.local del repo (agregar a .gitignore)

CORTO PLAZO (Esta semana):
  [ ] Unificar /api/chat y /api/chat-deepseek
  [ ] Mover rebuild KB a background job (Upstash QStash)
  [ ] Configurar paths por env variables

MEDIO PLAZO (Proximas 2 semanas):
  [ ] Migrar paginas estaticas a ISR/SSG
  [ ] Implementar Edge Runtime en APIs de IA
  [ ] Agregar Sentry + metricas de latencia por capa IA

LARGO PLAZO (Mes):
  [ ] Clasificador semantico con embeddings
  [ ] Optimizacion de bundle (code splitting)
  [ ] Testing E2E (Playwright) + CI/CD

---

7. METRICAS TECNICAS
--------------------
- Paginas: 25+ rutas en app/
- Componentes UI: 45+ (Radix + custom)
- APIs: 8 endpoints (/api/chat, /chat-gemini, /chat-deepseek, /chat-bootie, /admin/upload, /upload-to-r2, /convert-pdf)
- Scripts: 25+ scripts de migracion/test
- Tamano repo: ~500MB (incluye .next/, node_modules/)
- TypeScript: Strict mode OK
- ESLint: Configurado OK

---

GENERADO AUTOMATICAMENTE POR OPENCODE
Analisis estatico de codigo - Sin ejecucion de tests
`;

async function generatePDF() {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  
  const pages: any[] = [];
  let currentPage = pdfDoc.addPage([595.28, 841.89]); // A4
  pages.push(currentPage);
  
  const { width, height } = currentPage.getSize();
  const margin = 50;
  const lineHeight = 14;
  const maxWidth = width - 2 * margin;
  let y = height - margin;
  
  const lines = REPORT_CONTENT.split('\n');
  
  for (const line of lines) {
    if (y < margin + lineHeight) {
      currentPage = pdfDoc.addPage([595.28, 841.89]);
      pages.push(currentPage);
      y = height - margin;
    }
    
    const isHeader = line.startsWith('===') || line.startsWith('---') || 
                     /^\d+\./.test(line) || line.match(/^[A-ZÁÉÍÓÚÑ\s]+:$/);
    const isBullet = line.startsWith('•') || line.startsWith('☐') || line.startsWith('🔴') || 
                     line.startsWith('🟠') || line.startsWith('🟡') || line.startsWith('🟢');
    
    const currentFont = isHeader ? fontBold : font;
    const fontSize = isHeader ? 12 : 10;
    const color = isHeader ? rgb(0, 0.2, 0.4) : rgb(0.2, 0.2, 0.2);
    
    // Word wrap
    const words = line.split(' ');
    let currentLine = '';
    
    for (const word of words) {
      const testLine = currentLine + (currentLine ? ' ' : '') + word;
      const textWidth = currentFont.widthOfTextAtSize(testLine, fontSize);
      
      if (textWidth > maxWidth && currentLine) {
        currentPage.drawText(currentLine, {
          x: margin,
          y,
          size: fontSize,
          font: currentFont,
          color,
        });
        y -= lineHeight;
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    
    if (currentLine) {
      currentPage.drawText(currentLine, {
        x: margin,
        y,
        size: fontSize,
        font: currentFont,
        color,
      });
      y -= lineHeight;
    }
    
    if (isHeader) y -= 4; // Extra space after headers
  }
  
  // Page numbers
  pages.forEach((page, i) => {
    page.drawText(`${i + 1} / ${pages.length}`, {
      x: width / 2 - 20,
      y: 30,
      size: 9,
      font,
      color: rgb(0.5, 0.5, 0.5),
    });
  });
  
  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}

async function main() {
  try {
    console.log('📄 Generando PDF...');
    const pdfBuffer = await generatePDF();
    
    const publicDir = path.resolve(process.cwd(), 'public');
    const pdfPath = path.join(publicDir, 'informe-analisis-tecnico.pdf');
    
    fs.writeFileSync(pdfPath, pdfBuffer);
    console.log(`✅ PDF guardado en: ${pdfPath}`);
    console.log(`📊 Tamaño: ${(pdfBuffer.length / 1024).toFixed(1)} KB`);
    
    // Also save as text for reference
    const txtPath = path.join(publicDir, 'informe-analisis-tecnico.txt');
    fs.writeFileSync(txtPath, REPORT_CONTENT);
    console.log(`📝 Texto guardado en: ${txtPath}`);
    
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

main();