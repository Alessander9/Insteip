import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../../core/components/navbar/navbar.component';
import { FooterComponent } from '../../../core/components/footer/footer.component';
import { SyllabusPhase } from '../../../shared/components/course-syllabus/course-syllabus.component';
import { DocenteSectionComponent, DocenteData } from '../../../shared/components/docente-section/docente-section.component';
import { CourseCtaComponent, CourseCtaData } from '../../../shared/components/course-cta/course-cta.component';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface TallerBenefit {
  icon: string;
  label: string;
  title: string;
  description: string;
  items: string[];
}

interface TallerCourse {
  slug: string;
  title: string;
  fullName: string;
  price: number;
  date: string;
  schedule: string;
  access: string;
  teacher: string;
  contact: string;
  heroDescription: string;
  heroImage: string;
  heroAlt: string;
  accessText: string;
  benefitsTitle: string;
  benefitsHighlight: string;
  benefitsIntro: string;
  benefits: TallerBenefit[];
  sliderImages: string[];
  audienceIntro: string;
  syllabusData: SyllabusPhase[];
}

@Component({
  selector: 'app-alteraciones-manguito-rotador',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    NavbarComponent,
    FooterComponent,
    DocenteSectionComponent,
    CourseCtaComponent
  ],
  templateUrl: './alteraciones-manguito-rotador.component.html',
  styleUrls: ['./alteraciones-manguito-rotador.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class AlteracionesManguitoRotadorComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('coursesTrack') coursesTrack?: ElementRef<HTMLDivElement>;
  private animationContext?: gsap.Context;
  activeBenefitIndex = 0;
  activeSyllabusId = 'bloque1';
  readonly syllabusPdfUrl = 'assets/temarios/temario-alteraciones-manguito-rotador.pdf';
  private autoplayInterval?: ReturnType<typeof setInterval>;
  private countdownInterval?: ReturnType<typeof setInterval>;

  // Temporizador hacia el inicio del taller: Sábado 12 de diciembre de 2026, 3:00 p. m. (hora Perú -05:00)
  private readonly targetDate = new Date('2026-12-12T15:00:00-05:00').getTime();
  countdown = { days: '00', hours: '00', minutes: '00', seconds: '00', finished: false };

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
      url: 'https://wa.me/51930830427?text=Hola%20CETEIP%2C%20deseo%20informaci%C3%B3n%20sobre%20el%20Taller%20de%20Alteraciones%20en%20el%20Manguito%20Rotador',
      colorClass: 'bg-[#25D366]'
    }
  ];

  linkCopied = false;
  private copyTimeout?: ReturnType<typeof setTimeout>;

  readonly onlineCoursesPromo = [
    {
      title: 'Taller de Rehabilitación Deportiva en el Fútbol',
      category: 'CETEIP · ONLINE',
      duration: '3 módulos · Online',
      price: 'Consultar',
      description: 'Prevención, evaluación funcional, protocolos PEACE & LOVE, Askling y retorno seguro al juego.',
      image: 'assets/rehabilitacion-deportiva-futbol-card.webp',
      link: '/cursos/rehabilitacion-deportiva-futbol'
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
      title: 'Seminario Internacional de Auriculoterapia',
      category: 'SEMINARIO',
      duration: 'Zoom + Presencial',
      price: 'S/ 280',
      description: 'Seminario internacional con Lic. Lázaro Regalado (Cuba) y Emanuel Cabanillas (Perú).',
      image: 'assets/ficha_curso.jpg',
      link: '/cursos/control-peso-auriculoterapia-acupuntura-online'
    },
    {
      title: 'Stretching Terapéutico (Online)',
      category: 'ONLINE',
      duration: '2 horas',
      price: 'S/ 90',
      description: 'Movilidad, elongación y criterios de cuidado corporal con enfoque terapéutico.',
      image: 'assets/stretching_online.jpg',
      link: '/cursos/stretching-terapeutico-online'
    },
    {
      title: 'Acupuntura Estética (Online)',
      category: 'ONLINE',
      duration: '2 horas',
      price: 'S/ 90',
      description: 'Protocolos faciales, seguridad y aplicación profesional en acupuntura estética.',
      image: 'assets/acupuntura_estetica_virtual.jpg',
      link: '/cursos/acupuntura-estetica-online'
    },
    {
      title: 'Curso de Reflexología',
      category: 'ONLINE',
      duration: '2 horas',
      price: 'S/ 120',
      description: 'Base clara, ordenada y aplicable de reflexología para el bienestar integral.',
      image: 'assets/reflexologia_online.jpg',
      link: '/cursos/reflexologia-online'
    },
    {
      title: 'Seminario de Reflexología (Online)',
      category: 'SEMINARIO',
      duration: 'Clases en vivo',
      price: 'S/ 150',
      description: 'Reflexología podal con enfoque clínico integrada con principios de acupuntura.',
      image: 'assets/seminario_reflexologia.jpg',
      link: '/cursos/seminario-reflexologia-online'
    },
    {
      title: 'Aromaterapia y Flores de Bach (Online)',
      category: 'ONLINE',
      duration: '1 mes · En vivo',
      price: 'S/ 120',
      description: 'Integra aceites esenciales y Flores de Bach en el abordaje de terapias integrales.',
      image: 'assets/curso_aromaterapia_flores_bach.jpg',
      link: '/cursos/aromaterapia-flores-bach'
    }
  ];

  showBenefitLightbox = false;
  benefitLightboxImage = '';

  readonly course: TallerCourse = {
    slug: 'alteraciones-manguito-rotador',
    title: 'Alteraciones en el Manguito Rotador',
    fullName: 'Taller de Fisioterapia: Abordaje de Alteraciones en el Manguito Rotador',
    price: 90,
    date: 'Sábado 12 de diciembre de 2026',
    schedule: '3:00 p. m. a 6:30 p. m.',
    access: 'Clases en vivo y grabadas',
    teacher: 'Lic. Lucila Torrejón Salazar',
    contact: '+51 930 830 427 / ecabanillasbardales@gmail.com',
    heroDescription: 'Fortalece tus conocimientos en la <strong>evaluación, diagnóstico y tratamiento de las principales alteraciones del manguito rotador</strong>, mediante un enfoque teórico-práctico guiado por la <strong>Lic. Lucila Torrejón Salazar</strong>.',
    heroImage: 'assets/2ceteip.webp',
    heroAlt: 'Taller de Fisioterapia: Abordaje de Alteraciones del Manguito Rotador',
    accessText: 'Sábado 12 de diciembre de 2026 · 3:00 p. m. a 6:30 p. m. · CETEIP.',
    benefitsTitle: 'Enfoque teórico-práctico para abordar el',
    benefitsHighlight: 'manguito rotador.',
    benefitsIntro: 'Domina los criterios clínicos de evaluación, diagnóstico diferencial y tratamiento terapéutico del complejo articular del hombro.',
    benefits: [
      {
        icon: 'clinical_notes',
        label: 'Bloque 01 · Evaluación',
        title: 'Evaluación clínica del manguito rotador.',
        description: 'Aprende a realizar una valoración funcional ordenada del hombro, reconociendo la biomecánica escapulohumeral y las pruebas ortopédicas clave.',
        items: ['Valoración funcional del complejo del hombro', 'Pruebas clínicas específicas del manguito rotador']
      },
      {
        icon: 'biotech',
        label: 'Bloque 02 · Diagnóstico',
        title: 'Diagnóstico de sus principales alteraciones.',
        description: 'Diferencia tendinopatías, pinzamiento subacromial, desgarros parciales y disfunciones escapulares mediante razonamiento clínico.',
        items: ['Tendinopatías y síndrome subacromial', 'Diagnóstico diferencial y banderas rojas']
      },
      {
        icon: 'physical_therapy',
        label: 'Bloque 03 · Tratamiento',
        title: 'Tratamiento y abordaje terapéutico.',
        description: 'Estructura intervenciones combinando terapia manual, modulación del dolor y progresión de ejercicios terapéuticos para la recuperación funcional.',
        items: ['Terapia manual y control del dolor', 'Dosificación de ejercicios y retorno funcional']
      }
    ],
    sliderImages: [
      'assets/2ceteip.webp',
      'assets/2ceteip.webp',
      'assets/2ceteip.webp'
    ],
    audienceIntro: 'Dirigido a estudiantes de fisioterapia, egresados, licenciados y profesionales de la rehabilitación interesados en el abordaje clínico del hombro.',
    syllabusData: [
      {
        id: 'bloque1',
        tabLabel: '01 · Evaluación del Manguito Rotador',
        title: '1. Evaluación del Manguito Rotador',
        description: 'Anatomía funcional, biomecánica del hombro y batería de pruebas clínicas para una evaluación precisa.',
        image: 'assets/2ceteip.webp',
        imageAlt: 'Evaluación del manguito rotador',
        specimenLabel: 'BLOQUE 01 // EVALUACIÓN CLÍNICA',
        items: [
          { number: '01', title: 'Anatomía y Biomecánica del Hombro', badge1: 'Anatomía', badge2: 'Base', description: 'Revisión funcional de supraespinoso, infraespinoso, redondo menor, subescapular y ritmo escapulohumeral.' },
          { number: '02', title: 'Anamnesis y Palpación Dirigida', badge1: 'Evaluación', badge2: 'Clínica', description: 'Recolección de datos clave, patrones de dolor referido y palpación de estructuras subacromiales.' },
          { number: '03', title: 'Pruebas Ortopédicas Específicas', badge1: 'Pruebas', badge2: 'Práctica', description: 'Ejecución e interpretación clínica de tests funcionales para el manguito rotador.' }
        ]
      },
      {
        id: 'bloque2',
        tabLabel: '02 · Diagnóstico de Alteraciones',
        title: '2. Diagnóstico de sus Principales Alteraciones',
        description: 'Identificación y diferenciación clínica de las patologías más frecuentes del manguito rotador.',
        image: 'assets/2ceteip.webp',
        imageAlt: 'Diagnóstico de alteraciones del manguito rotador',
        specimenLabel: 'BLOQUE 02 // DIAGNÓSTICO CLÍNICO',
        items: [
          { number: '01', title: 'Tendinopatías y Pinzamiento Subacromial', badge1: 'Diagnóstico', badge2: 'Hombro', description: 'Criterios clínicos para diferenciar fases reactivas, degenerativas y compromiso del espacio subacromial.' },
          { number: '02', title: 'Lesiones Parciales, Bursitis y Disquinesia', badge1: 'Patologías', badge2: 'Clínica', description: 'Reconocimiento de alteraciones asociadas y compensaciones escapulotorácicas.' },
          { number: '03', title: 'Razonamiento Clínico y Derivación', badge1: 'Criterio', badge2: 'Seguridad', description: 'Identificación de signos de alarma y toma de decisiones terapéuticas basadas en evidencia.' }
        ]
      },
      {
        id: 'bloque3',
        tabLabel: '03 · Tratamiento y Abordaje',
        title: '3. Tratamiento y Abordaje Terapéutico',
        description: 'Estrategias de intervención manual, ejercicio terapéutico y progresión funcional del paciente.',
        image: 'assets/2ceteip.webp',
        imageAlt: 'Tratamiento del manguito rotador',
        specimenLabel: 'BLOQUE 03 // ABORDAJE TERAPÉUTICO',
        items: [
          { number: '01', title: 'Terapia Manual y Modulación del Dolor', badge1: 'Terapia Manual', badge2: 'Dolor', description: 'Técnicas manuales articulares y miofasciales para disminuir el dolor y mejorar el rango de movimiento.' },
          { number: '02', title: 'Ejercicio Terapéutico y Control Escapular', badge1: 'Ejercicios', badge2: 'Control Motor', description: 'Selección y dosificación de ejercicios isométricos, excéntricos y de estabilización escapular.' },
          { number: '03', title: 'Casos Clínicos y Progresión de Cargas', badge1: 'Casos', badge2: 'Práctica', description: 'Integración del plan terapéutico en casos reales hasta la recuperación funcional completa.' }
        ]
      }
    ]
  };

  constructor(
    private readonly host: ElementRef<HTMLElement>
  ) { }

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
    const shareUrl = 'https://insteip.com/cursos/alteraciones-manguito-rotador';
    const text = `Mira este taller de fisioterapia en CETEIP: *${this.course.fullName}* (${this.course.date}, ${this.course.schedule}) 👉 ${shareUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  copyCourseLink(): void {
    const url = typeof window !== 'undefined' ? window.location.href : 'https://insteip.com/cursos/alteraciones-manguito-rotador';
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
      nombre: 'Lic. Lucila Torrejón Salazar',
      cargo: 'CEO de CETEIP · Especialista en Maxilofacial, Cabeza, Cuello y Columna · Osteópata',
      biografia: 'Egresada de la <strong>Universidad Nacional Federico Villarreal (UNFV)</strong>. Cuenta con <strong>Especialización en Maxilofacial</strong> (Universidad de Chile), <strong>Especialización en Cabeza, Cuello y Columna</strong> (Universidad Andrés Bello, Chile), formación en <strong>Osteopatía</strong> (Escuela Osteopática de Lima) y <strong>Punción Seca</strong>. CEO de CETEIP – Centro Especializado en Terapias Integrales Perú.',
      fotoUrl: 'assets/docentes/lucila-torrejon.webp',
      kicker: 'PONENTE DEL TALLER',
      especialidades: [
        { icon: 'school', label: 'CEO de CETEIP' },
        { icon: 'public', label: 'Especialista Univ. de Chile & UNAB' },
        { icon: 'verified', label: 'Osteópata & Terapia Manual' }
      ]
    };
  }

  get secondaryDocenteData(): DocenteData | undefined {
    return undefined;
  }

  get ctaData(): CourseCtaData {
    return {
      precio: this.course.price,
      tipoPago: 'Pago Único',
      cuotasInfo: `${this.course.date} · ${this.course.schedule} · Certificado incluido`,
      plazasDisponibles: 15,
      whatsappLink: this.whatsappLink,
      email: 'ecabanillasbardales@gmail.com',
      beneficios: [
        'Taller: Abordaje de Alteraciones en el Manguito Rotador',
        'Fecha: Sábado 12 de diciembre de 2026 (3:00 p. m. a 6:30 p. m.)',
        'Evaluación, diagnóstico y tratamiento terapéutico',
        'Ponente: Lic. Lucila Torrejón Salazar (CEO de CETEIP)',
        'Modalidad Online (En vivo y acceso a grabación)',
        'Incluye certificado oficial CETEIP / INSTEIP'
      ],
      headlineHtml: '¡Especialízate en el Abordaje de Alteraciones del Manguito Rotador!',
      description: 'Fortalece tu evaluación, diagnóstico y tratamiento clínico del hombro mediante un enfoque teórico-práctico con la Lic. Lucila Torrejón Salazar.',
      faqs: [
        { icon: 'event', pregunta: '¿Cuándo y en qué horario se dicta?', respuesta: 'El sábado 12 de diciembre de 2026, de 3:00 p. m. a 6:30 p. m.' },
        { icon: 'devices', pregunta: '¿Cuál es la modalidad?', respuesta: 'Modalidad online en vivo con enfoque teórico-práctico y acceso posterior a la grabación.' },
        { icon: 'verified', pregunta: '¿Incluye certificado?', respuesta: 'Sí, al finalizar el taller recibirás tu certificado oficial emitido por CETEIP / INSTEIP.' },
        { icon: 'support_agent', pregunta: '¿Cómo reservo mi vacante?', respuesta: 'Haz clic en "Reservar mi lugar ahora" para comunicarte directamente por WhatsApp al 930 830 427.' }
      ],
      trustText: 'Pago seguro · Respaldo institucional CETEIP / INSTEIP · Certificado incluido'
    };
  }

  ngOnInit(): void {
    this.startAutoplay();
    this.updateCountdown();
    this.countdownInterval = setInterval(() => this.updateCountdown(), 1000);
  }

  private updateCountdown(): void {
    const diff = this.targetDate - Date.now();
    if (diff <= 0) {
      this.countdown = { days: '00', hours: '00', minutes: '00', seconds: '00', finished: true };
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    this.countdown = {
      days: String(days).padStart(2, '0'),
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
      finished: false
    };
  }

  startAutoplay(): void {
    this.autoplayInterval = setInterval(() => {
      this.nextBenefit(true);
    }, 4500);
  }

  stopAutoplay(): void {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
      this.autoplayInterval = undefined;
    }
  }

  resetAutoplay(): void {
    this.stopAutoplay();
    this.startAutoplay();
  }

  prevBenefit(): void {
    this.resetAutoplay();
    this.activeBenefitIndex = this.activeBenefitIndex === 0 ? 2 : this.activeBenefitIndex - 1;
  }

  nextBenefit(isAuto = false): void {
    if (!isAuto) this.resetAutoplay();
    this.activeBenefitIndex = (this.activeBenefitIndex + 1) % 3;
  }

  setBenefit(i: number): void {
    this.resetAutoplay();
    this.activeBenefitIndex = i;
  }

  openBenefitLightbox(customImage?: string): void {
    this.benefitLightboxImage = customImage || this.course.sliderImages[this.activeBenefitIndex];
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
    this.stopAutoplay();
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
      this.countdownInterval = undefined;
    }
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
