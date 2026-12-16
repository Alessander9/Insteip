import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../../core/components/navbar/navbar.component';
import { FooterComponent } from '../../../core/components/footer/footer.component';
import { SyllabusPhase } from '../../../shared/components/course-syllabus/course-syllabus.component';
import { DocenteSectionComponent, DocenteData } from '../../../shared/components/docente-section/docente-section.component';
import { CourseCtaComponent, CourseCtaData } from '../../../shared/components/course-cta/course-cta.component';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface FutbolCourse {
  slug: string;
  title: string;
  fullName: string;
  priceLabel: string;
  modality: string;
  schedule: string;
  access: string;
  teacher: string;
  teacherCredential: string;
  contact: string;
  heroDescription: string;
  heroImage: string;
  heroAlt: string;
  accessText: string;
  audienceIntro: string;
  syllabusData: SyllabusPhase[];
}

@Component({
  selector: 'app-rehabilitacion-deportiva-futbol',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    NavbarComponent,
    FooterComponent,
    DocenteSectionComponent,
    CourseCtaComponent
  ],
  templateUrl: './rehabilitacion-deportiva-futbol.component.html',
  styleUrls: ['./rehabilitacion-deportiva-futbol.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class RehabilitacionDeportivaFutbolComponent implements AfterViewInit, OnDestroy {
  @ViewChild('coursesTrack') coursesTrack?: ElementRef<HTMLDivElement>;
  private animationContext?: gsap.Context;
  activeSyllabusId = 'modulo1';
  readonly syllabusPdfUrl = 'assets/temarios/temario-rehabilitacion-deportiva-futbol.pdf';

  readonly socialLinks = [
    {
      id: 'facebook',
      name: 'Facebook',
      handle: '/insteip',
      url: 'https://www.facebook.com/insteip',
      colorClass: 'bg-[#1877F2]'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@institutodeterapias',
      url: 'https://www.instagram.com/institutodeterapias/?hl=es%20insteip',
      colorClass: 'bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af]'
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      handle: '@terapias.integrales',
      url: 'https://www.tiktok.com/@terapias.integrales',
      colorClass: 'bg-slate-900'
    },
    {
      id: 'youtube',
      name: 'YouTube',
      handle: 'INSTEIP Perú',
      url: 'https://www.youtube.com/@insteipperucursosterapiasc4318',
      colorClass: 'bg-[#FF0000]'
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      handle: '+51 930 830 427',
      url: 'https://wa.me/51930830427?text=Hola%20CETEIP%2C%20deseo%20informaci%C3%B3n%20sobre%20el%20Curso%20Taller%20de%20Rehabilitaci%C3%B3n%20Deportiva%20en%20el%20F%C3%BAtbol',
      colorClass: 'bg-[#25D366]'
    }
  ];

  readonly keyTakeaways = [
    {
      number: '01',
      icon: 'shield',
      title: 'Prevenir es posible',
      description: 'Implementa programas de prevención con respaldo científico como FIFA 11+, Nordic Hamstring Exercise y reeducación propioceptiva.'
    },
    {
      number: '02',
      icon: 'healing',
      title: 'Proteger sin inmovilizar',
      description: 'Aplica el paradigma moderno PEACE & LOVE, carga progresiva temprana y técnica paso a paso de vendaje funcional inelástico.'
    },
    {
      number: '03',
      icon: 'sports_score',
      title: 'Criterios, no calendario',
      description: 'Decide el retorno al juego (RTP) con métricas objetivas: LSI ≥ 90%, 4 Hop Tests, Askling H-test, SEBT modificado y escala TSK-11.'
    }
  ];

  linkCopied = false;
  private copyTimeout?: ReturnType<typeof setTimeout>;

  readonly onlineCoursesPromo = [
    {
      title: 'Taller de Alteraciones en el Manguito Rotador',
      category: 'CETEIP · ONLINE',
      duration: 'Sáb 12 Dic · 3:00 p. m.',
      price: 'S/ 90',
      description: 'Evaluación, diagnóstico diferencial y abordaje terapéutico del hombro con la Lic. Lucila Torrejón.',
      image: 'assets/manguito-rotador-card.webp',
      link: '/cursos/alteraciones-manguito-rotador'
    },
    {
      title: 'Jornada Especial en Técnicas de Abordaje en Fisioterapia',
      category: 'CETEIP · ONLINE',
      duration: '12 h · 4 módulos',
      price: '$ 100 USD',
      description: 'Terapia deportiva, anatomía palpatoria, terapia manual y ejercicios terapéuticos.',
      image: 'assets/Jornada1.webp',
      link: '/cursos/jornada-especial-tecnicas-abordaje-fisioterapia'
    },
    {
      title: 'Técnicas Integrativas de Medicina Tradicional China',
      category: 'ONLINE',
      duration: '1 mes · 15 h',
      price: '$ 100 USD',
      description: 'Acupuntura, moxibustión, ventosaterapia y reflexología con temario PDF.',
      image: 'assets/Tecnica1.webp',
      link: '/cursos/tecnicas-integrativas-medicina-tradicional-china'
    },
    {
      title: 'Acupuntura China (Online)',
      category: 'DIPLOMADO',
      duration: 'Acceso virtual',
      price: 'S/ 180/mes',
      description: 'Formación profesional en medicina tradicional china con acceso virtual.',
      image: 'assets/acupuntura_china_virtual.jpg',
      link: '/cursos/acupuntura-china'
    },
    {
      title: 'Auriculoterapia (Online)',
      category: 'ONLINE',
      duration: 'Acceso virtual',
      price: 'S/ 150/mes',
      description: 'Diagnóstico, mapeo y estímulo terapéutico del pabellón auricular.',
      image: 'assets/auriculoterapia_online.jpg',
      link: '/cursos/auriculoterapia'
    },
    {
      title: 'Masaje Terapéutico (Online)',
      category: 'ONLINE',
      duration: 'Acceso virtual',
      price: 'S/ 160/mes',
      description: 'Técnicas manuales y protocolos clínicos orientados al bienestar físico.',
      image: 'assets/masaje_terapeutico_virtual.jpg',
      link: '/cursos/masaje-terapeutico'
    },
    {
      title: 'Electroacupuntura Clínica (Online)',
      category: 'ONLINE',
      duration: '8 horas · Grabado',
      price: 'S/ 180',
      description: 'Teoría aplicada a la práctica con casos reales junto al Lic. Lázaro Regalado.',
      image: 'assets/electroAcupuntura_IMG/foto_electro.jpg',
      link: '/cursos/electroacupuntura'
    },
    {
      title: 'Parálisis Facial con Acupuntura y Fisioterapia',
      category: 'ONLINE',
      duration: '2 horas',
      price: 'S/ 120',
      description: 'Abordaje de parálisis facial integrando acupuntura, fisioterapia y criterio clínico.',
      image: 'assets/paralisis_virtual.jpg',
      link: '/cursos/paralisis-facial-acupuntura-fisioterapia-online'
    },
    {
      title: 'Stretching Terapéutico (Online)',
      category: 'ONLINE',
      duration: '2 horas',
      price: 'S/ 90',
      description: 'Movilidad, elongación y criterios de cuidado corporal con enfoque terapéutico.',
      image: 'assets/stretching_online.jpg',
      link: '/cursos/stretching-terapeutico-online'
    }
  ];

  showBenefitLightbox = false;
  benefitLightboxImage = '';

  readonly course: FutbolCourse = {
    slug: 'rehabilitacion-deportiva-futbol',
    title: 'Rehabilitación Deportiva en el Fútbol',
    fullName: 'Curso Online: Rehabilitación Deportiva en el Fútbol',
    priceLabel: 'Consultar',
    modality: 'Online (En vivo + Grabación)',
    schedule: '3 Módulos · 9 Bloques',
    access: 'Clases en vivo y acceso a grabación',
    teacher: 'Lic. Milagros Carolina Huamán Ballarte',
    teacherCredential: 'CTP N.º 23993 · @fisio.carohb',
    contact: '+51 930 830 427 / ecabanillasbardales@gmail.com',
    heroDescription: 'Formación práctica basada en <strong>evidencia científica para la prevención, evaluación funcional, tratamiento y retorno seguro al juego (RTP)</strong> de las lesiones más frecuentes en el fútbol: control de carga, lesiones musculares de <strong>isquiotibiales</strong> y lesiones ligamentarias de <strong>tobillo</strong>.',
    heroImage: 'assets/rehabilitacion-deportiva-futbol-hero.webp',
    heroAlt: 'Curso Online: Rehabilitación Deportiva en el Fútbol - INSTEIP / CETEIP',
    accessText: 'CTP N.º 23993 · CETEIP – Centro de Fisioterapia · Evidencia y práctica en las lesiones más frecuentes.',
    audienceIntro: 'Dirigido a estudiantes de fisioterapia, egresados, licenciados en terapia física, preparadores físicos y profesionales de la salud deportiva interesados en la rehabilitación y readaptación en fútbol.',
    syllabusData: [
      {
        id: 'modulo1',
        tabLabel: '01 · Fundamentos y Prevención',
        title: '1. Fundamentos de la Rehabilitación Deportiva en el Fútbol',
        description: 'Epidemiología lesional, demandas biomecánicas del fútbol moderno, control multidimensional de la carga y prevención basada en evidencia.',
        image: 'assets/rehabilitacion-deportiva-futbol-hero.webp',
        imageAlt: 'Fundamentos de la Rehabilitación Deportiva en el Fútbol',
        specimenLabel: 'MÓDULO 01 // FUNDAMENTOS, CARGA Y PREVENCIÓN',
        items: [
          {
            number: '01',
            title: 'Epidemiología y Demandas Biomecánicas',
            badge1: 'FIFA',
            badge2: 'Biomecánica',
            description: 'Lesiones traumáticas (25–30%) vs. sin contacto (70–75%), exigencias físicas por partido (10–13 km, alta velocidad y sprints) y riesgo por congestión competitiva.'
          },
          {
            number: '02',
            title: 'Control de Carga y Monitoreo',
            badge1: '6 Dimensiones',
            badge2: 'GPS / HRV',
            description: 'Modelo de Cartera (mecánica, metabólica, cognitiva, emocional, social y ambiental). Monitoreo objetivo (GPS, FC, HRV, DOMS) y subjetivo (Hooper, sueño, estrés).'
          },
          {
            number: '03',
            title: 'Prevención y Readaptación por Criterios',
            badge1: 'FIFA 11+',
            badge2: 'Readaptación',
            description: 'Secuencia van Mechelen, modelo TRIPP (Finch), programa FIFA 11+ (reducción de 30–50% de lesiones) y diferencia entre rehabilitación convencional y readaptación funcional.'
          }
        ]
      },
      {
        id: 'modulo2',
        tabLabel: '02 · Lesiones de Isquiotibiales',
        title: '2. Isquiotibiales: Lesiones Musculares en el Fútbol',
        description: 'Desde la anatomía funcional y el Consenso de Múnich hasta la dinamometría manual, el Protocolo de Askling y la batería de retorno seguro al juego.',
        image: 'assets/rehabilitacion-deportiva-futbol-hero.webp',
        imageAlt: 'Isquiotibiales: Lesiones Musculares en el Fútbol',
        specimenLabel: 'MÓDULO 02 // LESIONES MUSCULARES DE ISQUIOTIBIALES',
        items: [
          {
            number: '01',
            title: 'Anatomía, Mecanismos y Consenso de Múnich',
            badge1: '24–28% Lesiones',
            badge2: 'Múnich',
            description: 'Bíceps femoral cabeza larga (>80% en sprint), longitud fascicular (<10.56 cm = 4× riesgo), mecanismo tipo sprint vs. estiramiento y clasificación funcional vs. estructural (1–4).'
          },
          {
            number: '02',
            title: 'Evaluación Clínica y Dinamometría Manual',
            badge1: 'Slump / FABER',
            badge2: 'HHD 30°–90°',
            description: 'Palpación dirigida (tuberosidad isquiática, unión miotendinosa, vientre BFCL), diagnóstico diferencial neural/sacroilíaco y dinamometría manual (HHD) a 30° y 90°.'
          },
          {
            number: '03',
            title: 'Protocolos PEACE & LOVE, Askling y RTP',
            badge1: 'L-Protocol',
            badge2: 'Nordic · RTP',
            description: 'PEACE & LOVE muscular, Protocolo de Askling (Extender, Diver, Glider), Nordic Hamstring, 4 fases (Mendiguchia) y alta por criterios (LSI ≥ 90%, H-test, TSK-11 < 22, 4 Hop Tests).'
          }
        ]
      },
      {
        id: 'modulo3',
        tabLabel: '03 · Tobillo y Retorno al Juego',
        title: '3. Tobillo: Lesiones Ligamentarias y Retorno al Juego',
        description: 'Evaluación ortopédica de precisión, manejo agudo sin inmovilización innecesaria, vendaje funcional inelástico, propiocepción en 4 fases y matriz final RTP.',
        image: 'assets/rehabilitacion-deportiva-futbol-hero.webp',
        imageAlt: 'Tobillo: Lesiones Ligamentarias y Retorno al Juego',
        specimenLabel: 'MÓDULO 03 // LESIONES LIGAMENTARIAS DE TOBILLO Y RTP',
        items: [
          {
            number: '01',
            title: 'Biomecánica, Reglas de Ottawa y Tests',
            badge1: 'Ottawa 97–99%',
            badge2: 'Ortopedia',
            description: 'Complejo lateral (LPAA >85%, LPC, LPAP), grados I–III, Reglas de Ottawa y pruebas clínicas: Cajón Anterior (LTFA), Talar Tilt (LCF) y Weight-Bearing Lunge Test.'
          },
          {
            number: '02',
            title: 'PEACE & LOVE y Vendaje Funcional Inelástico',
            badge1: 'Sin inmovilizar',
            badge2: 'Tape 38 mm',
            description: 'Remodelación de colágeno tipo III a I mediante carga progresiva y técnica paso a paso de vendaje funcional inelástico (underwrap, anclajes, estribos en U, tiras en 8 y cierre).'
          },
          {
            number: '03',
            title: 'Propiocepción en 4 Fases y Batería RTP',
            badge1: 'SEBT',
            badge2: '4 Hop Tests',
            description: 'Reeducación propioceptiva (35% menos recidivas), STAR Excursion Balance Test modificado (≤ 4 cm, LSI ≥ 90%), 4 Hop Tests y matriz comparativa final de criterios de alta.'
          }
        ]
      }
    ]
  };

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  get syllabusData(): SyllabusPhase[] {
    return this.course.syllabusData;
  }

  get activeSyllabusPhase(): SyllabusPhase {
    return this.course.syllabusData.find(p => p.id === this.activeSyllabusId) ?? this.course.syllabusData[0];
  }

  setSyllabusPhase(phaseId: string): void {
    this.activeSyllabusId = phaseId;
  }

  get whatsappLink(): string {
    return `https://wa.me/51930830427?text=${encodeURIComponent(`Hola CETEIP, deseo información e inscripción para el ${this.course.fullName}.`)}`;
  }

  get shareWhatsappLink(): string {
    const shareUrl = 'https://insteip.com/cursos/rehabilitacion-deportiva-futbol';
    const text = `Mira este curso online en CETEIP / INSTEIP: *${this.course.fullName}* con la ${this.course.teacher} 👉 ${shareUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  copyCourseLink(): void {
    const url = typeof window !== 'undefined' ? window.location.href : 'https://insteip.com/cursos/rehabilitacion-deportiva-futbol';
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    this.linkCopied = true;
    if (this.copyTimeout) {
      clearTimeout(this.copyTimeout);
    }
    this.copyTimeout = setTimeout(() => {
      this.linkCopied = false;
    }, 2500);
  }

  scrollCourses(direction: -1 | 1): void {
    const el = this.coursesTrack?.nativeElement;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.85, 300);
    if (direction === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 16) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }
    if (direction === -1 && el.scrollLeft <= 16) {
      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
      return;
    }
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  get docenteData(): DocenteData {
    return {
      nombre: 'Lic. Milagros Carolina Huamán Ballarte',
      cargo: 'Fisioterapeuta Deportiva · Colegiatura CTP N.º 23993 · Ponente CETEIP',
      biografia: 'Licenciada en Terapia Física y Rehabilitación (<strong>CTP N.º 23993</strong>), especialista en <strong>fisioterapia deportiva, prevención de lesiones y readaptación funcional en fútbol</strong>. Aplica protocolos internacionales basados en evidencia científica como FIFA 11+, Consenso de Múnich, PEACE & LOVE, Protocolo de Askling y baterías objetivas de retorno al juego (RTP). Comunidad clínica en Instagram: <strong>&#64;fisio.carohb</strong>.',
      fotoUrl: 'assets/docentes/carolina-huaman.webp',
      kicker: 'PONENTE DEL CURSO TALLER',
      especialidades: [
        { icon: 'badge', label: 'CTP N.º 23993' },
        { icon: 'sports_soccer', label: 'Rehabilitación en Fútbol' },
        { icon: 'verified', label: 'Readaptación & RTP' }
      ]
    };
  }

  get ctaData(): CourseCtaData {
    return {
      precio: this.course.priceLabel,
      moneda: '',
      tipoPago: 'Inscripción Abierta',
      cuotasInfo: 'Modalidad Online (En vivo + Grabación) · Certificado incluido',
      plazasDisponibles: 20,
      whatsappLink: this.whatsappLink,
      email: 'ecabanillasbardales@gmail.com',
      beneficios: [
        'Curso Online: Rehabilitación Deportiva en el Fútbol',
        '3 módulos completos: Fundamentos/Carga, Isquiotibiales y Tobillo',
        'Protocolos actuales: FIFA 11+, PEACE & LOVE, Askling, Nordic y Vendaje Funcional',
        'Batería objetiva de retorno al juego (LSI ≥ 90%, Hop Tests, SEBT, H-test)',
        'Ponente: Lic. Milagros Carolina Huamán Ballarte (CTP N.º 23993)',
        'Incluye temario PDF descargable y certificado oficial CETEIP / INSTEIP'
      ],
      headlineHtml: '¡Domina la Rehabilitación Deportiva y el Retorno al Juego en el Fútbol!',
      description: 'Aprende a prevenir, evaluar, tratar y dar el alta deportiva por criterios objetivos en las lesiones más frecuentes del fútbol junto a la Lic. Milagros Carolina Huamán Ballarte.',
      faqs: [
        { icon: 'devices', pregunta: '¿Cuál es la modalidad?', respuesta: '100% Online con sesiones en vivo y acceso posterior a la grabación en el Aula Virtual.' },
        { icon: 'school', pregunta: '¿Pueden participar estudiantes?', respuesta: 'Sí, está diseñado tanto para estudiantes de pregrado como para egresados y fisioterapeutas en ejercicio.' },
        { icon: 'verified', pregunta: '¿Incluye certificado?', respuesta: 'Sí, al completar el curso taller recibirás certificado oficial CETEIP / INSTEIP y opción de certificación internacional con Florida Global University.' },
        { icon: 'support_agent', pregunta: '¿Cómo consulto fechas e inversión?', respuesta: 'Haz clic en "Reservar mi lugar ahora" para recibir la fecha de próxima apertura y promociones vigentes por WhatsApp al 930 830 427.' }
      ],
      trustText: 'Respaldo institucional CETEIP / INSTEIP · Convenio Internacional Florida Global University · Certificado incluido'
    };
  }

  openBenefitLightbox(customImage: string): void {
    this.benefitLightboxImage = customImage;
    this.showBenefitLightbox = true;
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeBenefitLightbox(): void {
    this.showBenefitLightbox = false;
    this.benefitLightboxImage = '';
    if (typeof window !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  ngAfterViewInit(): void {
    gsap.registerPlugin(ScrollTrigger);

    this.animationContext = gsap.context(() => {
      gsap.from('.ac-kicker', { opacity: 0, y: 14, duration: 0.45, ease: 'power3.out' });
      gsap.from('.ac-title', { opacity: 0, y: 28, duration: 0.65, delay: 0.08, ease: 'power3.out' });
      gsap.from('.ac-description, .ac-actions, .ac-proof', { opacity: 0, y: 18, duration: 0.55, delay: 0.18, stagger: 0.08, ease: 'power3.out' });
      gsap.from('.ac-hero__visual', { opacity: 0, scale: 0.94, duration: 0.75, delay: 0.2, ease: 'power3.out' });
      gsap.from('.ac-fact', { opacity: 0, y: 20, duration: 0.48, delay: 0.4, stagger: 0.06, ease: 'power3.out' });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.set(element, { autoAlpha: 1, y: 0 });
        ScrollTrigger.create({
          trigger: element,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.fromTo(element,
              { autoAlpha: 0, y: 22 },
              { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' }
            );
          }
        });
      });
      window.setTimeout(() => {
        gsap.set('[data-reveal]', { autoAlpha: 1, y: 0, clearProps: 'visibility,opacity,transform' });
      }, 1200);
    }, this.host.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.copyTimeout) {
      clearTimeout(this.copyTimeout);
      this.copyTimeout = undefined;
    }
    this.animationContext?.revert();
    if (typeof window !== 'undefined') {
      document.body.style.overflow = '';
    }
  }
}
