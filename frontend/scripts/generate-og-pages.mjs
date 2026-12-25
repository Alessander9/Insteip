import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_ROOT = path.resolve(__dirname, '..');

// Detectar carpeta de salida real de Angular (dist/frontend o dist/frontend/browser)
const CANDIDATE_DIRS = [
  path.join(FRONTEND_ROOT, 'dist', 'frontend', 'browser'),
  path.join(FRONTEND_ROOT, 'dist', 'frontend')
];
const DIST_DIR = CANDIDATE_DIRS.find((dir) => fs.existsSync(path.join(dir, 'index.html')));

if (!DIST_DIR) {
  console.error('[OG] No se encontró index.html en dist/frontend. Ejecuta ng build primero.');
  process.exit(1);
}

const SITE_URL = 'https://insteip.com';

const ROUTES_OG = [
  {
    route: 'inicio',
    title: 'INSTEIP — Instituto de Terapias Integrales Perú | Cursos Online y Presenciales',
    description: 'Formación profesional en acupuntura, auriculoterapia, masaje terapéutico y fisioterapia deportiva (CETEIP). Respaldo internacional Florida Global University.',
    image: 'assets/og/og-default.jpg'
  },
  {
    route: 'ceteip',
    title: 'CETEIP — Capacitaciones Especializadas en Fisioterapia | INSTEIP Perú',
    description: 'Cursos y talleres especializados en fisioterapia deportiva, traumatológica, terapia manual y rehabilitación clínica con plana docente de alto nivel.',
    image: 'assets/og/ceteip.jpg'
  },
  {
    route: 'certificacion',
    title: 'Certificación Internacional con Florida Global University | INSTEIP Perú',
    description: 'Accede al Executive Certified Diploma respaldado por Florida Global University (EE. UU.) y certificación oficial INSTEIP verificable.',
    image: 'assets/og/certificacion.jpg'
  },
  {
    route: 'cursos-online',
    title: 'Cursos Online de Terapias Integrales y Fisioterapia | INSTEIP Perú',
    description: 'Explora nuestro catálogo 100% online: fisioterapia deportiva, medicina tradicional china, acupuntura, auriculoterapia, reflexología y más.',
    image: 'assets/og/cursos-online.jpg'
  },
  {
    route: 'cursos-presenciales',
    title: 'Cursos Presenciales en Lima (Sede Lince) | INSTEIP Perú',
    description: 'Formación presencial con práctica clínica real en acupuntura, auriculoterapia, digitopresión mecánica, masaje terapéutico y más.',
    image: 'assets/og/cursos-presenciales.jpg'
  },
  {
    route: 'cursos',
    title: 'Catálogo de Cursos y Diplomados | INSTEIP Perú',
    description: 'Descubre todos nuestros programas online y presenciales en terapias complementarias y fisioterapia clínica.',
    image: 'assets/og/cursos-online.jpg'
  },
  {
    route: 'sedes',
    title: 'Nuestras Sedes a Nivel Nacional | INSTEIP Perú',
    description: 'Conoce nuestras sedes y coordinadores académicos en Lima, Huánuco y Piura.',
    image: 'assets/og/sedes.jpg'
  },
  {
    route: 'cursos/rehabilitacion-deportiva-futbol',
    title: 'Curso Online: Rehabilitación Deportiva en el Fútbol | CETEIP · INSTEIP',
    description: 'Prevención (FIFA 11+), evaluación funcional, protocolos PEACE & LOVE, Askling, vendaje funcional y retorno seguro al juego (RTP) en isquiotibiales y tobillo.',
    image: 'assets/og/rehabilitacion-deportiva-futbol.jpg'
  },
  {
    route: 'cursos/alteraciones-manguito-rotador',
    title: 'Taller de Alteraciones en el Manguito Rotador | CETEIP · INSTEIP',
    description: 'Evaluación clínica, diagnóstico diferencial y abordaje terapéutico del hombro con la Lic. Lucila Torrejón Salazar. Incluye temario PDF y certificado.',
    image: 'assets/og/alteraciones-manguito-rotador.jpg'
  },
  {
    route: 'cursos/tecnicas-integrativas-medicina-tradicional-china',
    title: 'Técnicas Integrativas de Medicina Tradicional China (Online) | INSTEIP',
    description: 'Acupuntura, moxibustión, ventosaterapia y reflexología en 4 semanas con Emanuel Cabanillas y Lázaro Regalado. Temario PDF descargable.',
    image: 'assets/og/tecnicas-integrativas-mtc.jpg'
  },
  {
    route: 'cursos/jornada-especial-tecnicas-abordaje-fisioterapia',
    title: 'Jornada Especial en Técnicas de Abordaje en Fisioterapia | CETEIP · INSTEIP',
    description: '12 horas académicas en terapia deportiva, anatomía palpatoria, terapia manual y ejercicios terapéuticos con la Lic. Lucila Torrejón.',
    image: 'assets/og/jornada-fisioterapia.jpg'
  },
  {
    route: 'cursos/acupuntura-china',
    title: 'Diplomado en Acupuntura China (Online) | INSTEIP Perú',
    description: 'Formación profesional en Medicina Tradicional China con acceso virtual, protocolos clínicos y certificación oficial.',
    image: 'assets/og/acupuntura-china.jpg'
  },
  {
    route: 'cursos/auriculoterapia',
    title: 'Curso Profesional de Auriculoterapia (Online) | INSTEIP Perú',
    description: 'Diagnóstico, mapeo y estímulo terapéutico del pabellón auricular desde cero con respaldo internacional.',
    image: 'assets/og/auriculoterapia.jpg'
  },
  {
    route: 'cursos/masaje-terapeutico',
    title: 'Curso de Masaje Terapéutico (Online) | INSTEIP Perú',
    description: 'Técnicas manuales y protocolos clínicos orientados al alivio del dolor y bienestar físico.',
    image: 'assets/og/masaje-terapeutico.jpg'
  },
  {
    route: 'cursos/electroacupuntura',
    title: 'Electroacupuntura Clínica (Online) | INSTEIP Perú',
    description: '8 horas de teoría aplicada a la práctica con casos reales junto al Lic. Lázaro Regalado Ponte.',
    image: 'assets/og/electroacupuntura.jpg'
  },
  {
    route: 'cursos/paralisis-facial-acupuntura-fisioterapia-online',
    title: 'Parálisis Facial con Acupuntura y Fisioterapia (Online) | INSTEIP',
    description: 'Abordaje clínico de parálisis facial integrando acupuntura, fisioterapia y razonamiento terapéutico.',
    image: 'assets/og/paralisis-facial.jpg'
  },
  {
    route: 'cursos/control-peso-auriculoterapia-acupuntura-online',
    title: 'Seminario Internacional de Auriculoterapia | INSTEIP Perú',
    description: 'Seminario internacional con Lic. Lázaro Regalado (Cuba) y Emanuel Cabanillas (Perú). Modalidad Zoom + Presencial.',
    image: 'assets/og/seminario-auriculoterapia.jpg'
  },
  {
    route: 'cursos/stretching-terapeutico-online',
    title: 'Stretching Terapéutico (Online) | INSTEIP Perú',
    description: 'Movilidad, elongación y criterios de cuidado corporal con enfoque terapéutico profesional.',
    image: 'assets/og/stretching-terapeutico.jpg'
  },
  {
    route: 'cursos/acupuntura-estetica-online',
    title: 'Acupuntura Estética (Online) | INSTEIP Perú',
    description: 'Protocolos faciales, seguridad y aplicación profesional en acupuntura estética.',
    image: 'assets/og/acupuntura-estetica.jpg'
  },
  {
    route: 'cursos/reflexologia-online',
    title: 'Curso de Reflexología (Online) | INSTEIP Perú',
    description: 'Base clara, ordenada y aplicable de reflexología para el bienestar integral.',
    image: 'assets/og/reflexologia.jpg'
  },
  {
    route: 'cursos/seminario-reflexologia-online',
    title: 'Seminario de Reflexología (Online) | INSTEIP Perú',
    description: 'Reflexología podal con enfoque clínico integrada con principios de acupuntura.',
    image: 'assets/og/seminario-reflexologia.jpg'
  },
  {
    route: 'cursos/aromaterapia-flores-bach',
    title: 'Aromaterapia y Flores de Bach (Online) | INSTEIP Perú',
    description: 'Integra aceites esenciales y Flores de Bach en el abordaje profesional de terapias integrales.',
    image: 'assets/og/aromaterapia-flores-bach.jpg'
  },
  {
    route: 'cursos/digitopresion-presencial',
    title: 'Curso de Masaje Terapéutico y Digitopresión Mecánica | INSTEIP Perú',
    description: 'Aprende paso a paso el abordaje musculoesquelético a través de la terapia manual e instrumental. Inicio: sábado 16 de enero en Sede Lince.',
    image: 'assets/og/digitopresion-presencial.jpg'
  },
  {
    route: 'cursos/auriculoterapia-presencial',
    title: 'Curso de Auriculoterapia Neurointegrativa | INSTEIP Perú',
    description: 'Aprende desde cero la estimulación del pabellón auricular, incluye kit de Auriculoterapia y certificación internacional con Florida Global University.',
    image: 'assets/og/auriculoterapia-presencial.jpg'
  },
  {
    route: 'cursos/acupuntura-presencial',
    title: 'Diplomado en Acupuntura China Presencial (12 meses) | INSTEIP Perú',
    description: 'Formación presencial completa en medicina tradicional china, moxibustión y microsistemas en Sede Lince.',
    image: 'assets/og/acupuntura-presencial.jpg'
  },
  {
    route: 'cursos/acupuntura-china-7-meses',
    title: 'Diplomado en Acupuntura China Presencial (7 meses) | INSTEIP Perú',
    description: 'Formación intensiva de 7 meses en Acupuntura China con práctica clínica supervisada en Sede Lince.',
    image: 'assets/og/acupuntura-presencial.jpg'
  },
  {
    route: 'cursos/moxibustion-ventosas-presencial',
    title: 'Curso de Moxibustión y Ventosas | INSTEIP Perú',
    description: 'Domina técnicas ancestrales de moxibustión y ventosaterapia para aliviar el dolor muscular y equilibrar el organismo.',
    image: 'assets/og/moxibustion-ventosas.jpg'
  },
  {
    route: 'cursos/reflexologia-podal-presencial',
    title: 'Curso de Reflexología Podal Presencial | INSTEIP Perú',
    description: 'Formación práctica en reflexología podal terapéutica para estimular puntos reflejos y mejorar el bienestar integral.',
    image: 'assets/og/reflexologia.jpg'
  },
  {
    route: 'cursos/stretching-terapeutico-presencial',
    title: 'Stretching Terapéutico Presencial (Sede Lince) | INSTEIP Perú',
    description: 'Técnicas presenciales de elongación, movilidad articular y cuidado postural con enfoque terapéutico.',
    image: 'assets/og/stretching-terapeutico.jpg'
  },
  {
    route: 'cursos/paralisis-facial-presencial',
    title: 'Parálisis Facial Presencial con Acupuntura y Fisioterapia | INSTEIP',
    description: 'Abordaje clínico presencial de parálisis facial integrando acupuntura y rehabilitación neuromuscular.',
    image: 'assets/og/paralisis-facial.jpg'
  },
  {
    route: 'cursos/acupuntura-estetica-presencial',
    title: 'Acupuntura Estética Presencial (Sede Lince) | INSTEIP Perú',
    description: 'Protocolos faciales presenciales con acupuntura estética, seguridad clínica y práctica supervisada.',
    image: 'assets/og/acupuntura-estetica.jpg'
  },
  {
    route: 'cursos/dietetica-presencial',
    title: 'Dietética Terapéutica China Presencial | INSTEIP Perú',
    description: 'Aprende los principios de alimentación terapéutica en Medicina Tradicional China aplicados a la salud integral.',
    image: 'assets/og/cursos-presenciales.jpg'
  },
  {
    route: 'cursos/fitoterapia-presencial',
    title: 'Fitoterapia Terapéutica Presencial | INSTEIP Perú',
    description: 'Formación presencial en uso terapéutico de plantas medicinales con criterio clínico y seguridad.',
    image: 'assets/og/cursos-presenciales.jpg'
  },
  {
    route: 'cursos/electroacupuntura-online',
    title: 'Electroacupuntura Clínica (Online) | INSTEIP Perú',
    description: '8 horas de teoría aplicada a la práctica con casos reales junto al Lic. Lázaro Regalado Ponte.',
    image: 'assets/og/electroacupuntura.jpg'
  },
  {
    route: 'programas',
    title: 'Programas y Formaciones Profesionales | INSTEIP Perú',
    description: 'Explora todos nuestros programas presenciales y online en terapias integrales, acupuntura y fisioterapia.',
    image: 'assets/og/og-default.jpg'
  },
  {
    route: 'libros',
    title: 'Biblioteca Digital y Libros Propios | INSTEIP Perú',
    description: 'Accede a tratados de acupuntura, cartogramas de auriculoterapia, guías de digitopresión y «Las rutas del qi».',
    image: 'assets/og/og-default.jpg'
  },
  {
    route: 'biblioteca',
    title: 'Biblioteca Digital y Manuales Clínicos | INSTEIP Perú',
    description: 'Colección editorial propia de INSTEIP en terapias integrales y medicina tradicional china.',
    image: 'assets/og/og-default.jpg'
  },
  {
    route: 'recursos',
    title: 'Recursos Académicos y Materiales | INSTEIP Perú',
    description: 'Guías, temarios descargables y recursos para estudiantes y terapeutas de INSTEIP.',
    image: 'assets/og/og-default.jpg'
  },
  {
    route: 'bolsa-de-trabajo',
    title: 'Bolsa de Trabajo para Terapeutas y Fisioterapeutas | INSTEIP Perú',
    description: 'Oportunidades laborales y alianzas profesionales para nuestra comunidad de egresados.',
    image: 'assets/og/og-default.jpg'
  },
  {
    route: 'por-que-elegirnos',
    title: '¿Por qué elegir INSTEIP? | Instituto de Terapias Integrales Perú',
    description: 'Docentes especialistas, práctica clínica real, biblioteca propia y respaldo internacional Florida Global University.',
    image: 'assets/og/og-default.jpg'
  },
  {
    route: 'como-aprenderas',
    title: '¿Cómo aprenderás en INSTEIP? | Metodología Clínica',
    description: 'Descubre nuestra metodología teórico-práctica presencial y campus virtual 24/7 con acompañamiento docente.',
    image: 'assets/og/og-default.jpg'
  },
  {
    route: 'experiencia-insteip',
    title: 'Experiencia Académica INSTEIP | Formación en Terapias Integrales',
    description: 'Vive la experiencia de formación profesional en INSTEIP con práctica real y certificación internacional.',
    image: 'assets/og/og-default.jpg'
  },
  {
    route: 'dia-acupuntura',
    title: 'Día de la Acupuntura | Evento Especial INSTEIP Perú',
    description: 'Participa en nuestras jornadas especiales y ponencias dedicadas a la Acupuntura y Medicina Tradicional China.',
    image: 'assets/og/acupuntura-china.jpg'
  },
  {
    route: 'login',
    title: 'Aula Virtual INSTEIP | Acceso de Estudiantes y Docentes',
    description: 'Ingresa a tu Campus Virtual INSTEIP para acceder a clases grabadas, materiales descargables y certificados.',
    image: 'assets/og/og-default.jpg'
  },
  {
    route: 'privacidad',
    title: 'Política de Privacidad | INSTEIP Perú',
    description: 'Conoce cómo protegemos tus datos personales en el Instituto de Terapias Integrales Perú (INSTEIP).',
    image: 'assets/og/og-default.jpg'
  },
  {
    route: 'terminos',
    title: 'Términos y Condiciones | INSTEIP Perú',
    description: 'Términos y condiciones de uso de la plataforma académica y cursos de INSTEIP Perú.',
    image: 'assets/og/og-default.jpg'
  }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceTag(html, regex, replacement) {
  return regex.test(html) ? html.replace(regex, replacement) : html;
}

const OG_CACHE_VERSION = 'v3';
const baseHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
let generated = 0;

for (const item of ROUTES_OG) {
  const cleanRoute = item.route.replace(/^\/+|\/+$/g, '');
  const url = `${SITE_URL}/${cleanRoute}`;
  const imageUrl = `${SITE_URL}/${item.image}?${OG_CACHE_VERSION}`;
  const title = escapeHtml(item.title);
  const desc = escapeHtml(item.description);

  let html = baseHtml;
  html = replaceTag(html, /<title>[^<]*<\/title>/i, `<title>${title}</title>`);
  html = replaceTag(html, /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${desc}">`);
  html = replaceTag(html, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${url}">`);

  // Open Graph
  html = replaceTag(html, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${url}">`);
  html = replaceTag(html, /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${title}">`);
  html = replaceTag(html, /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${desc}">`);
  html = replaceTag(html, /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${imageUrl}">`);
  html = replaceTag(html, /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:secure_url" content="${imageUrl}">`);
  html = replaceTag(html, /<link\s+rel="image_src"\s+href="[^"]*"\s*\/?>/i, `<link rel="image_src" href="${imageUrl}">`);
  html = replaceTag(html, /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:alt" content="${title}">`);

  // Twitter Card
  html = replaceTag(html, /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:url" content="${url}">`);
  html = replaceTag(html, /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${title}">`);
  html = replaceTag(html, /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${desc}">`);
  html = replaceTag(html, /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${imageUrl}">`);
  html = replaceTag(html, /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image:alt" content="${title}">`);

  const targetDir = path.join(DIST_DIR, ...cleanRoute.split('/'));
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  generated++;
}

console.log(`[OG] Generadas ${generated} páginas estáticas con metadatos Open Graph en ${DIST_DIR}`);
