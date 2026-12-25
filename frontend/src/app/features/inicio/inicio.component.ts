import { Component, OnInit, OnDestroy, AfterViewInit, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../core/components/navbar/navbar.component';
import { FooterComponent } from '../../core/components/footer/footer.component';

interface Slide {
  pill?: string;
  pillIcon?: string;
  headline: string;
  headlineHighlights?: { text: string; color: string }[];
  description: string;
  cta?: { text: string; link: string; primary?: boolean }[];
  image?: string;
  imageLabel?: string;
  fullBanner?: boolean;
  bannerLink?: string;
}

interface HomeCourseSlide {
  title: string;
  badge: string;
  duration: string;
  price: string;
  description: string;
  image: string;
  link: string;
}

interface HomeTeacher {
  name: string;
  badge: string;
  role: string;
  highlight: string;
  image: string;
}

interface EcosystemPillar {
  number: string;
  tag: string;
  icon: string;
  title: string;
  teaser: string;
  description: string;
  highlights: string[];
  metricLabel: string;
  ctaText: string;
  link: string;
  image: string;
}

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent, RouterLink],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('virtualTrack') virtualTrack?: ElementRef<HTMLDivElement>;
  @ViewChild('presencialTrack') presencialTrack?: ElementRef<HTMLDivElement>;
  currentSlide = 0;
  activeEcosystemIndex = 0;
  private intervalId: any;

  // Modal de video de bienvenida
  showVideoModal = true;
  videoUrl: SafeResourceUrl;
  private readonly YOUTUBE_VIDEO_ID = 'Jzg9ws_HzkE';
  private sanitizer = inject(DomSanitizer);

  constructor() {
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${this.YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`
    );
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const shown = sessionStorage.getItem('insteip-ceteip-modal-shown');
      if (shown) {
        this.showVideoModal = false;
      } else {
        sessionStorage.setItem('insteip-ceteip-modal-shown', 'true');
      }
    }
  }

  closeVideoModal(): void {
    this.showVideoModal = false;
    // Detener el video al cerrar limpiando la URL
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl('');
  }

  slides: Slide[] = [
    {
      pill: 'CETEIP — Formación en Fisioterapia',
      pillIcon: 'school',
      headline: 'FORMACIÓN ESPECIALIZADA EN FISIOTERAPIA',
      description: 'Capacítate en anatomía palpatoria, fisioterapia deportiva, traumatológica, neurológica, suelo pélvico, dolor y más.\n\nCursos presenciales y online para estudiantes, egresados y licenciados. ¡Impulsa tu desarrollo profesional con CETEIP!',
      cta: [
        { text: 'Conocer CETEIP', link: '/ceteip', primary: true },
        { text: 'Ver Plana Docente', link: '/ceteip', primary: false }
      ],
      image: 'assets/insteip-ceteip_opt.webp',
      imageLabel: 'LÁMINA 01 / CETEIP FISIOTERAPIA'
    },
    {
      pill: 'Convenio Internacional · FGU EE. UU.',
      pillIcon: 'public',
      headline: 'CERTIFICACIÓN INTERNACIONAL CON FLORIDA GLOBAL UNIVERSITY',
      description: 'INSTEIP y Florida Global University (FGU – EE. UU.) unen esfuerzos para que accedas a tu Executive Certified Diploma con reconocimiento internacional.\n\nDisponible en Auriculoterapia, Acupuntura y Digitopresión Mecánica.',
      cta: [
        { text: 'Conocer el Convenio', link: '/certificacion', primary: true },
        { text: 'Explorar Cursos', link: '/cursos', primary: false }
      ],
      image: 'assets/convenio-fgu-hero.webp',
      imageLabel: 'LÁMINA 02 / CONVENIO INTERNACIONAL FGU'
    }
    /* Slides 2, 3, 4 y 5 anteriores comentados:
    {
      pill: 'INSTEIP — Instituto de Terapias Integrales',
      pillIcon: 'school',
      headline: 'CURSOS ONLINE DE TERAPIAS COMPLEMENTARIAS CON RESPALDO INTERNACIONAL',
      description: 'Más de 500 terapeutas ya obtuvieron su certificado con respaldo internacional. Estudia desde casa y transforma tu carrera profesional.',
      cta: [
        { text: 'Explorar Cursos', link: '/cursos', primary: true },
        { text: 'Iniciar Sesión', link: '/login', primary: false }
      ],
      image: 'assets/index_hero_1.jpg',
      imageLabel: 'LÁMINA 02 / ECOESFERA DE ESTUDIOS'
    },
    {
      pill: 'Formaciones Especializadas',
      pillIcon: 'local_hospital',
      headline: 'ACUPUNTURA · AURICULOTERAPIA · MASAJE TERAPÉUTICO',
      description: 'Programas completos diseñados por profesionales con más de 15 años de experiencia. Aprende técnicas ancestrales y modernas.',
      cta: [
        { text: 'Ver Programas', link: '/programas', primary: true },
        { text: 'Acupuntura', link: '/cursos/acupuntura-china', primary: false }
      ],
      image: 'assets/index_hero_2.jpg',
      imageLabel: 'LÁMINA 03 / PRÁCTICA CLÍNICA'
    },
    {
      pill: 'Certificación y Respaldo',
      pillIcon: 'workspace_premium',
      headline: 'CERTIFICACIÓN CON RESPALDO INTERNACIONAL',
      description: 'Obtén un certificado digital con respaldo internacional',
      cta: [
        { text: 'Más Información', link: '/certificacion', primary: true },
        { text: 'Validar Certificado', link: '/certificados/validar', primary: false }
      ],
      image: 'assets/index_hero_3.jpg',
      imageLabel: 'LÁMINA 04 / ACREDITACIÓN GLOBAL'
    },
    {
      pill: 'Comunidad INSTEIP',
      pillIcon: 'diversity_3',
      headline: '+1000 TERAPEUTAS YA CONFÍAN EN NOSOTROS',
      description: 'Únete a una comunidad de profesionales que transforman vidas a través de las terapias complementarias. 100% online, 100% flexible.',
      cta: [
        { text: 'Comenzar Ahora', link: '/cursos', primary: true },
        { text: 'Saber Más', link: '/por-que-elegirnos', primary: false }
      ],
      image: 'assets/index_hero_4.jpg',
      imageLabel: 'LÁMINA 05 / CONEXIÓN COMUNITARIA'
    }
    */
  ];

  readonly virtualCourses: HomeCourseSlide[] = [
    {
      title: 'Taller de Alteraciones en el Manguito Rotador',
      badge: 'CETEIP · ONLINE',
      duration: 'Sáb 12 Dic · 3:00 p. m.',
      price: 'S/ 90',
      description: 'Evaluación, diagnóstico y tratamiento de alteraciones del manguito rotador con la Lic. Lucila Torrejón.',
      image: 'assets/manguito-rotador-card.webp',
      link: '/cursos/alteraciones-manguito-rotador'
    },
    {
      title: 'Jornada Especial en Técnicas de Abordaje en Fisioterapia',
      badge: 'CETEIP · ONLINE',
      duration: '12 h · 4 módulos',
      price: '$ 100 USD',
      description: 'Terapia deportiva, anatomía palpatoria, terapia manual y ejercicios terapéuticos con temario PDF.',
      image: 'assets/Jornada1.webp',
      link: '/cursos/jornada-especial-tecnicas-abordaje-fisioterapia'
    },
    {
      title: 'Técnicas Integrativas de Medicina Tradicional China',
      badge: 'ONLINE',
      duration: '1 mes · 15 h',
      price: '$ 100 USD',
      description: 'Acupuntura, moxibustión, ventosaterapia y reflexología en 4 semanas con temario descargable.',
      image: 'assets/Tecnica1.webp',
      link: '/cursos/tecnicas-integrativas-medicina-tradicional-china'
    },
    {
      title: 'Acupuntura China (Online)',
      badge: 'DIPLOMADO',
      duration: 'Acceso virtual',
      price: 'S/ 180/mes',
      description: 'Formación profesional en medicina tradicional china con acceso virtual y certificación.',
      image: 'assets/acupuntura_china_virtual.jpg',
      link: '/cursos/acupuntura-china'
    },
    {
      title: 'Auriculoterapia (Online)',
      badge: 'ONLINE',
      duration: 'Acceso virtual',
      price: 'S/ 150/mes',
      description: 'Diagnóstico, mapeo y estímulo terapéutico del pabellón auricular desde cero.',
      image: 'assets/auriculoterapia_online.jpg',
      link: '/cursos/auriculoterapia'
    },
    {
      title: 'Masaje Terapéutico (Online)',
      badge: 'ONLINE',
      duration: 'Acceso virtual',
      price: 'S/ 160/mes',
      description: 'Técnicas manuales y protocolos clínicos orientados a la salud y bienestar físico.',
      image: 'assets/masaje_terapeutico_virtual.jpg',
      link: '/cursos/masaje-terapeutico'
    },
    {
      title: 'Electroacupuntura Clínica (Online)',
      badge: 'ONLINE',
      duration: '8 horas · Grabado',
      price: 'S/ 180',
      description: 'Teoría aplicada a la práctica con casos reales junto al Lic. Lázaro Regalado Ponte.',
      image: 'assets/electroAcupuntura_IMG/foto_electro.jpg',
      link: '/cursos/electroacupuntura'
    },
    {
      title: 'Parálisis Facial con Acupuntura y Fisioterapia',
      badge: 'ONLINE',
      duration: '2 horas',
      price: 'S/ 120',
      description: 'Abordaje de parálisis facial integrando acupuntura, fisioterapia y criterio clínico.',
      image: 'assets/paralisis_virtual.jpg',
      link: '/cursos/paralisis-facial-acupuntura-fisioterapia-online'
    },
    {
      title: 'Seminario Internacional de Auriculoterapia',
      badge: 'SEMINARIO',
      duration: 'Zoom + Presencial',
      price: 'S/ 280',
      description: 'Seminario internacional con Lic. Lázaro Regalado (Cuba) y Emanuel Cabanillas (Perú).',
      image: 'assets/ficha_curso.jpg',
      link: '/cursos/control-peso-auriculoterapia-acupuntura-online'
    },
    {
      title: 'Stretching Terapéutico (Online)',
      badge: 'ONLINE',
      duration: '2 horas',
      price: 'S/ 90',
      description: 'Movilidad, elongación y criterios de cuidado corporal con enfoque terapéutico.',
      image: 'assets/stretching_online.jpg',
      link: '/cursos/stretching-terapeutico-online'
    },
    {
      title: 'Acupuntura Estética (Online)',
      badge: 'ONLINE',
      duration: '2 horas',
      price: 'S/ 90',
      description: 'Protocolos faciales, seguridad y aplicación profesional en acupuntura estética.',
      image: 'assets/acupuntura_estetica_virtual.jpg',
      link: '/cursos/acupuntura-estetica-online'
    },
    {
      title: 'Curso de Reflexología',
      badge: 'ONLINE',
      duration: '2 horas',
      price: 'S/ 120',
      description: 'Base clara, ordenada y aplicable de reflexología para el bienestar integral.',
      image: 'assets/reflexologia_online.jpg',
      link: '/cursos/reflexologia-online'
    },
    {
      title: 'Seminario de Reflexología (Online)',
      badge: 'SEMINARIO',
      duration: 'Clases en vivo',
      price: 'S/ 150',
      description: 'Reflexología podal con enfoque clínico integrada con principios de acupuntura.',
      image: 'assets/seminario_reflexologia.jpg',
      link: '/cursos/seminario-reflexologia-online'
    },
    {
      title: 'Aromaterapia y Flores de Bach (Online)',
      badge: 'ONLINE',
      duration: '1 mes · En vivo',
      price: 'S/ 120',
      description: 'Integra aceites esenciales y Flores de Bach en el abordaje de terapias integrales.',
      image: 'assets/curso_aromaterapia_flores_bach.jpg',
      link: '/cursos/aromaterapia-flores-bach'
    }
  ];

  readonly presencialCourses: HomeCourseSlide[] = [
    {
      title: 'Taller de Rehabilitación Deportiva en el Fútbol',
      badge: 'TALLER · CETEIP',
      duration: 'Modalidad Online · En vivo',
      price: 'Consultar',
      description: 'Prevención de lesiones, evaluación funcional, tratamiento, rehabilitación y retorno seguro al juego.',
      image: 'assets/rehabilitacion-deportiva-futbol-card.webp',
      link: '/cursos/rehabilitacion-deportiva-futbol'
    },
    {
      title: 'Digitopresión Mecánica',
      badge: 'PRESENCIAL',
      duration: '2 meses · Sede Lince',
      price: 'S/ 260/mes',
      description: 'Técnicas de presión digital terapéutica para contracturas, puntos gatillo y dolor musculoesquelético.',
      image: 'assets/digitopresion_presencial.jpg',
      link: '/cursos/digitopresion-presencial'
    },
    {
      title: 'Auriculoterapia Presencial',
      badge: 'PRESENCIAL',
      duration: '2 meses · Sede Lince',
      price: 'S/ 260/mes',
      description: 'Diagnóstico y estimulación del pabellón auricular con técnicas orientales y occidentales.',
      image: 'assets/curso_auriculoterapia_presencial.jpg',
      link: '/cursos/auriculoterapia-presencial'
    },
    {
      title: 'Acupuntura China (12 meses)',
      badge: 'DIPLOMADO',
      duration: '12 meses · Práctica clínica',
      price: 'S/ 270/mes',
      description: 'Formación presencial completa en medicina tradicional china, moxibustión y microsistemas.',
      image: 'assets/acupuntura_china_presencial.jpg',
      link: '/cursos/acupuntura-presencial'
    },
    {
      title: 'Acupuntura China (7 meses)',
      badge: 'DIPLOMADO',
      duration: '7 meses · Intensivo',
      price: 'S/ 150/mes',
      description: 'Formación intensiva para dominar los principios y la práctica clínica de la acupuntura.',
      image: 'assets/acupuntura_7meses_presencial.jpg',
      link: '/cursos/acupuntura-china-7-meses'
    },
    {
      title: 'Masaje Terapéutico Integral',
      badge: 'PRESENCIAL',
      duration: '2 meses · Presencial',
      price: 'S/ 260/mes',
      description: 'Masaje descontracturante, drenaje y liberación miofascial con práctica real en camilla.',
      image: 'assets/curso_masaje_digitopresion.jpg',
      link: '/cursos/masaje-terapeutico'
    },
    {
      title: 'Moxibustión y Ventosaterapia',
      badge: 'FULL DAY',
      duration: 'Full Day · Presencial',
      price: 'S/ 220',
      description: 'Taller presencial intensivo de moxibustión y ventosas para dolor y desbloqueo muscular.',
      image: 'assets/moxibustion-ventosas-card.webp',
      link: '/cursos/moxibustion-ventosas-presencial'
    },
    {
      title: 'Dietética y Nutrición Energética',
      badge: 'PRESENCIAL',
      duration: '1 mes · Presencial',
      price: 'S/ 250/mes',
      description: 'Evaluación nutricional y diseño de planes dietéticos terapéuticos según medicina energética.',
      image: 'assets/curso_dietetica.jpg',
      link: '/cursos/dietetica-presencial'
    },
    {
      title: 'Fitoterapia y Plantas Medicinales',
      badge: 'PRESENCIAL',
      duration: '1 mes · Presencial',
      price: 'S/ 250/mes',
      description: 'Uso terapéutico de plantas medicinales de forma segura, práctica y basada en evidencia.',
      image: 'assets/fitoterapia_insteip.jpg',
      link: '/cursos/fitoterapia-presencial'
    },
    {
      title: 'Aromaterapia y Flores de Bach',
      badge: 'PRESENCIAL',
      duration: '1 mes · Presencial',
      price: 'S/ 200',
      description: 'Integración clínica de aceites esenciales y Flores de Bach en terapias integrales.',
      image: 'assets/curso_aromaterapia_flores_bach.jpg',
      link: '/cursos/aromaterapia-flores-bach'
    },
    {
      title: 'Acupuntura Estética Facial',
      badge: 'PRESENCIAL',
      duration: '1 mes · Presencial',
      price: 'S/ 260/mes',
      description: 'Lifting facial bioenergético, microagujas intradérmicas y rejuvenecimiento no invasivo.',
      image: 'assets/acupuntura_estetica_virtual.jpg',
      link: '/cursos/acupuntura-estetica-presencial'
    },
    {
      title: 'Tratamiento de Parálisis Facial',
      badge: 'PRESENCIAL',
      duration: '1 mes · Presencial',
      price: 'S/ 240',
      description: 'Abordaje clínico combinando acupuntura, electroestimulación y masaje neuromuscular.',
      image: 'assets/paralisis_virtual.jpg',
      link: '/cursos/paralisis-facial-presencial'
    },
    {
      title: 'Reflexología Podal Clínica',
      badge: 'PRESENCIAL',
      duration: '1 mes · Presencial',
      price: 'S/ 230',
      description: 'Cartografía podal completa y maniobras neuroreflejas para regulación y bienestar.',
      image: 'assets/reflexologia-card.webp',
      link: '/cursos/reflexologia-podal-presencial'
    },
    {
      title: 'Stretching Terapéutico y Movilidad',
      badge: 'PRESENCIAL',
      duration: '1 mes · Presencial',
      price: 'S/ 200',
      description: 'Elongación asistida, descompresión articular y reeducación postural en fisioterapia.',
      image: 'assets/stretching_online.jpg',
      link: '/cursos/stretching-terapeutico-presencial'
    }
  ];

  readonly featuredTeachers: HomeTeacher[] = [
    {
      name: 'Lic. Lucila Torrejón Salazar',
      badge: 'CEO de CETEIP',
      role: 'Terapias Manuales y Abordaje Musculoesquelético',
      highlight: 'UNFV · Univ. de Chile · UNAB · Osteopatía',
      image: 'assets/docentes/lucila-torrejon.webp'
    },
    {
      name: 'T.F.R. Emanuel Cabanillas Bardales',
      badge: 'CEO INSTEIP & Autor',
      role: 'Acupuntura Clínica, Auriculoterapia y Biomagnetismo',
      highlight: 'Autor de «Las rutas del qi» · IPD · PUCP',
      image: 'assets/docentes/emanuel-cabanillas.webp'
    },
    {
      name: 'Mg. Lic. Leticia Vásquez',
      badge: 'Docente Universitaria',
      role: 'Neurorehabilitación Pediátrica · Método NDT & PediaSuit®',
      highlight: 'Gerente Intensive Brain Therapy · NDTA',
      image: 'assets/docentes/leticia-vasquez.webp'
    },
    {
      name: 'Lic. César Tito Quispe',
      badge: '+12 años de experiencia',
      role: 'Fisioterapia Deportiva y Columna Vertebral',
      highlight: 'Subgerente Stabilizer · Ex Alianza Lima & Liga Vóley',
      image: 'assets/docentes/cesar-tito.webp'
    },
    {
      name: 'Lic. Jonathan Jesús Francia Cuya',
      badge: 'Hospital FAP & UNMSM',
      role: 'Kinesiología Musculoesquelética y Terapia Manual',
      highlight: 'Director KINEZIZ · Instructor SpiderTech',
      image: 'assets/docentes/jonathan.webp'
    }
  ];

  readonly ecosystemPillars: EcosystemPillar[] = [
    {
      number: '01',
      tag: 'Aula Virtual',
      icon: 'laptop_mac',
      title: 'Campus Virtual 24/7',
      teaser: 'Clases grabadas en HD y evaluaciones a tu ritmo',
      description: 'Accede a tus clases grabadas en alta definición, guías descargables, evaluaciones prácticas y seguimiento académico desde celular, tablet o computadora sin restricciones de horario.',
      highlights: [
        'Disponible las 24 horas desde cualquier país',
        'Repetición ilimitada de maniobras y protocolos clínicos',
        'Material de estudio ordenado por módulos'
      ],
      metricLabel: 'Acceso 24/7 · Clases HD',
      ctaText: 'Ingresar al Aula Virtual',
      link: '/login',
      image: 'assets/ecosistema-pilar-1.webp'
    },
    {
      number: '02',
      tag: 'Biblioteca',
      icon: 'menu_book',
      title: 'Biblioteca Digital & Manuales Propios',
      teaser: 'Tratados clínicos, mapas y «Las rutas del qi»',
      description: 'Consulta nuestra colección editorial propia: tratados de acupuntura, cartogramas de auriculoterapia, guías de digitopresión y obras exclusivas como «Las rutas del qi».',
      highlights: [
        'Manuales clínicos elaborados por nuestros docentes',
        'Mapas anatómicos y protocolos listos para consulta',
        'Descarga inmediata en alta resolución'
      ],
      metricLabel: 'Colección Editorial Propia',
      ctaText: 'Explorar Biblioteca',
      link: '/libros',
      image: 'assets/index_elegirnos_3.jpg'
    },
    {
      number: '03',
      tag: 'Mentoría',
      icon: 'clinical_notes',
      title: 'Acompañamiento Docente Directo',
      teaser: 'Orientación clínica real con especialistas activos',
      description: 'No estudias solo: resuelve tus dudas clínicas, revisa casos reales y recibe retroalimentación directa de terapeutas y licenciados con amplia experiencia en consulta.',
      highlights: [
        'Docentes colegiados y profesionales en ejercicio activo',
        'Resolución de dudas en vivo y seguimiento continuo',
        'Enfoque orientado a la seguridad del paciente'
      ],
      metricLabel: 'Tutoría Clínica Real',
      ctaText: 'Cómo aprenderás',
      link: '/como-aprenderas',
      image: 'assets/index_elegirnos_2.jpg'
    },
    {
      number: '04',
      tag: 'CETEIP',
      icon: 'school',
      title: 'CETEIP · Especialización en Fisioterapia',
      teaser: 'Anatomía palpatoria, terapia manual y deportiva',
      description: 'División especializada para estudiantes, egresados y licenciados en Fisioterapia con programas teórico-prácticos en anatomía palpatoria, dolor, lesiones deportivas, neurología y suelo pélvico.',
      highlights: [
        'Programas presenciales y online basados en evidencia',
        'Plana docente de especialistas y docentes universitarios',
        'Enfoque clínico aplicable desde la primera sesión'
      ],
      metricLabel: 'División de Fisioterapia',
      ctaText: 'Conocer CETEIP',
      link: '/ceteip',
      image: 'assets/ecosistema-pilar-4.webp'
    }
  ];

  get activeEcosystemPillar(): EcosystemPillar {
    return this.ecosystemPillars[this.activeEcosystemIndex] ?? this.ecosystemPillars[0];
  }

  setEcosystemPillar(index: number): void {
    this.activeEcosystemIndex = index;
  }

  scrollCourseSlider(type: 'virtual' | 'presencial', direction: -1 | 1): void {
    const el = type === 'virtual' ? this.virtualTrack?.nativeElement : this.presencialTrack?.nativeElement;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.85, 320);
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

  ngOnInit(): void {
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
    this.resetAutoPlay();
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.resetAutoPlay();
  }

  prevSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.resetAutoPlay();
  }

  private startAutoPlay(): void {
    this.intervalId = setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    }, 6000);
  }

  private stopAutoPlay(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private resetAutoPlay(): void {
    this.stopAutoPlay();
    this.startAutoPlay();
  }

  ngAfterViewInit(): void {
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
      });

      const items = document.querySelectorAll('.timeline-item');
      items.forEach(item => observer.observe(item));
    }
  }
}
