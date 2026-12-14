import { createCanvas, loadImage } from 'canvas';
import fs from 'fs';
import path from 'path';

const WIDTH = 1200;
const HEIGHT = 1600;
const MARGIN = 60;
const LINE_HEIGHT = 28;
const TITLE_FONT = 'bold 32px "Segoe UI", Arial, sans-serif';
const HEADER_FONT = 'bold 24px "Segoe UI", Arial, sans-serif';
const SUBHEADER_FONT = 'bold 20px "Segoe UI", Arial, sans-serif';
const BODY_FONT = '18px "Segoe UI", Arial, sans-serif';
const SMALL_FONT = '16px "Segoe UI", Arial, sans-serif';
const MONO_FONT = '16px "Consolas", "Courier New", monospace';

const COLORS = {
  bg: '#ffffff',
  text: '#1f2937',
  textLight: '#4b5563',
  primary: '#0891b2',
  primaryDark: '#0e7490',
  accent: '#f59e0b',
  critical: '#dc2626',
  high: '#ea580c',
  medium: '#d97706',
  low: '#16a34a',
  border: '#e5e7eb',
  cardBg: '#f9fafb',
  codeBg: '#f3f4f6',
};

function wrapText(ctx: any, text: string, maxWidth: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';
  
  for (const word of words) {
    const testLine = currentLine + (currentLine ? ' ' : '') + word;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

function drawRoundedRect(ctx: any, x: number, y: number, w: number, h: number, radius: number, fillColor: string) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  ctx.fillStyle = fillColor;
  ctx.fill();
}

async function generateReportImage() {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Top accent bar
  const gradient = ctx.createLinearGradient(0, 0, WIDTH, 0);
  gradient.addColorStop(0, COLORS.primary);
  gradient.addColorStop(1, COLORS.primaryDark);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, WIDTH, 8);
  
  let y = MARGIN;
  const maxWidth = WIDTH - 2 * MARGIN;
  
  // Title
  ctx.font = TITLE_FONT;
  ctx.fillStyle = COLORS.primary;
  const titleLines = wrapText(ctx, 'ANALISIS TECNICO - INFODOC CANTV', maxWidth);
  titleLines.forEach(line => {
    ctx.fillText(line, MARGIN, y);
    y += LINE_HEIGHT + 4;
  });
  
  // Subtitle
  y += 8;
  ctx.font = SMALL_FONT;
  ctx.fillStyle = COLORS.textLight;
  const dateStr = new Date().toLocaleDateString('es-VE', { 
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
  });
  ctx.fillText(`Generado: ${dateStr} | Proyecto: InfoDoc CANTV`, MARGIN, y);
  y += LINE_HEIGHT;
  ctx.fillText('Next.js 14 + React 18 + TypeScript + Tailwind v4 + Multi-LLM IA', MARGIN, y);
  y += LINE_HEIGHT + 16;
  
  // Separator
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(MARGIN, y);
  ctx.lineTo(WIDTH - MARGIN, y);
  ctx.stroke();
  y += 20;
  
  // CRITICAL ISSUES SECTION
  ctx.font = HEADER_FONT;
  ctx.fillStyle = COLORS.critical;
  ctx.fillText('🔴 ERRORES CRITICOS (Accion Inmediata)', MARGIN, y);
  y += LINE_HEIGHT + 8;
  
  const criticalIssues = [
    'API Keys HARDCODEADAS en .env.local (GOOGLE, GROQ, OPENROUTER, DEEPSEEK, TAVILY)',
    'Timeouts agresivos 4-5s en chat-deepseek/route.ts (limite Vercel = 10s)',
    'Rutas hardcodeadas a ../bootie-dev (no existe en Vercel produccion)',
    'exec() sincronico para rebuild KB - bloquea event loop',
  ];
  
  criticalIssues.forEach((issue, i) => {
    // Bullet
    ctx.fillStyle = COLORS.critical;
    ctx.font = '20px Arial';
    ctx.fillText('●', MARGIN + 10, y + 4);
    
    // Text
    ctx.font = BODY_FONT;
    ctx.fillStyle = COLORS.text;
    const lines = wrapText(ctx, `${i + 1}. ${issue}`, maxWidth - 30);
    lines.forEach((line, li) => {
      ctx.fillText(line, MARGIN + 35, y + (li * (LINE_HEIGHT - 2)));
    });
    y += lines.length * (LINE_HEIGHT - 2) + 8;
  });
  
  y += 10;
  
  // HIGH PRIORITY SECTION
  ctx.font = HEADER_FONT;
  ctx.fillStyle = COLORS.high;
  ctx.fillText('🟠 ERRORES DE ALTA PRIORIDAD', MARGIN, y);
  y += LINE_HEIGHT + 8;
  
  const highIssues = [
    'Duplicacion endpoints: /api/chat vs /api/chat-deepseek',
    'Clasificador por regex fragil (query-classifier.ts)',
    'dns.setDefaultResultOrder() global - side-effect peligroso',
    'Backup files en produccion (*.backup, *.qwen.backup)',
  ];
  
  highIssues.forEach((issue, i) => {
    ctx.fillStyle = COLORS.high;
    ctx.font = '20px Arial';
    ctx.fillText('●', MARGIN + 10, y + 4);
    
    ctx.font = BODY_FONT;
    ctx.fillStyle = COLORS.text;
    const lines = wrapText(ctx, `${i + 1}. ${issue}`, maxWidth - 30);
    lines.forEach((line, li) => {
      ctx.fillText(line, MARGIN + 35, y + (li * (LINE_HEIGHT - 2)));
    });
    y += lines.length * (LINE_HEIGHT - 2) + 8;
  });
  
  y += 10;
  
  // TOP OPTIMIZATIONS
  ctx.font = HEADER_FONT;
  ctx.fillStyle = COLORS.primary;
  ctx.fillText('🚀 TOP 5 OPORTUNIDADES DE OPTIMIZACION', MARGIN, y);
  y += LINE_HEIGHT + 8;
  
  const optimizations = [
    { num: 1, text: 'SEGURIDAD: Rotar TODAS las API keys expuestas AHORA', color: COLORS.critical },
    { num: 2, text: 'ARQUITECTURA IA: Unificar endpoints, mover cascada a lib compartida', color: COLORS.primary },
    { num: 3, text: 'PROCESAMIENTO DOCS: Async/Queue (Background jobs via Upstash QStash)', color: COLORS.primary },
    { num: 4, text: 'PERFORMANCE: ISR/SSG paginas estaticas + Edge Runtime APIs IA', color: COLORS.primary },
    { num: 5, text: 'CLASIFICADOR: Upgrade a embeddings semanticos (text-embedding-3-small)', color: COLORS.primary },
  ];
  
  optimizations.forEach(opt => {
    // Number badge
    drawRoundedRect(ctx, MARGIN + 5, y - 18, 36, 36, 8, opt.color);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(opt.num.toString(), MARGIN + 23, y + 2);
    ctx.textAlign = 'left';
    
    // Text
    ctx.font = BODY_FONT;
    ctx.fillStyle = COLORS.text;
    const lines = wrapText(ctx, opt.text, maxWidth - 60);
    lines.forEach((line, li) => {
      ctx.fillText(line, MARGIN + 55, y + 4 + (li * (LINE_HEIGHT - 2)));
    });
    y += Math.max(lines.length * (LINE_HEIGHT - 2), 36) + 10;
  });
  
  y += 10;
  
  // ACTION PLAN
  ctx.font = HEADER_FONT;
  ctx.fillStyle = COLORS.accent;
  ctx.fillText('📋 PLAN DE ACCION RECOMENDADO', MARGIN, y);
  y += LINE_HEIGHT + 8;
  
  const phases = [
    { phase: 'INMEDIATO (Hoy)', items: ['Rotar API keys en Vercel Dashboard', 'Eliminar .env.local del repo'] },
    { phase: 'CORTO PLAZO (Semana)', items: ['Unificar endpoints chat', 'Mover rebuild KB a background job', 'Configurar paths por env vars'] },
    { phase: 'MEDIO PLAZO (2 Semanas)', items: ['Migrar a ISR/SSG + Edge Runtime', 'Agregar Sentry + metricas IA'] },
    { phase: 'LARGO PLAZO (Mes)', items: ['Clasificador semantico embeddings', 'Optimizacion bundle + E2E tests'] },
  ];
  
  phases.forEach(p => {
    ctx.font = SUBHEADER_FONT;
    ctx.fillStyle = COLORS.primary;
    ctx.fillText(p.phase, MARGIN, y);
    y += LINE_HEIGHT - 2;
    
    p.items.forEach(item => {
      ctx.fillStyle = COLORS.accent;
      ctx.font = '18px Arial';
      ctx.fillText('✓', MARGIN + 15, y + 4);
      
      ctx.font = SMALL_FONT;
      ctx.fillStyle = COLORS.textLight;
      ctx.fillText(item, MARGIN + 35, y + 4);
      y += LINE_HEIGHT - 4;
    });
    y += 8;
  });
  
  // Footer
  y = HEIGHT - 60;
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(MARGIN, y);
  ctx.lineTo(WIDTH - MARGIN, y);
  ctx.stroke();
  
  y += 16;
  ctx.font = SMALL_FONT;
  ctx.fillStyle = COLORS.textLight;
  ctx.textAlign = 'center';
  ctx.fillText('METRICAS: 25+ paginas | 45+ componentes UI | 8 APIs | 25+ scripts | TS Strict + ESLint', WIDTH / 2, y);
  y += LINE_HEIGHT - 4;
  ctx.fillText('Generado automaticamente por OpenCode - Analisis estatico sin ejecucion de tests', WIDTH / 2, y);
  ctx.textAlign = 'left';
  
  // Save
  const publicDir = path.resolve(process.cwd(), 'public');
  const outputPath = path.join(publicDir, 'informe-analisis-tecnico.jpg');
  const buffer = canvas.toBuffer('image/jpeg', { quality: 0.9 });
  fs.writeFileSync(outputPath, buffer);
  
  console.log(`✅ JPG guardado en: ${outputPath}`);
  console.log(`📊 Tamaño: ${(buffer.length / 1024).toFixed(1)} KB`);
  console.log(`📐 Dimensiones: ${WIDTH}x${HEIGHT}px`);
}

generateReportImage().catch(console.error);