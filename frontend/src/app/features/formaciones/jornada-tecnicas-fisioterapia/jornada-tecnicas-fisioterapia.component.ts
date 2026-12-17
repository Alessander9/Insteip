import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../../core/components/navbar/navbar.component';
import { FooterComponent } from '../../../core/components/footer/footer.component';
import { CourseSyllabusComponent, SyllabusPhase } from '../../../shared/components/course-syllabus/course-syllabus.component';
import { DocenteSectionComponent, DocenteData } from '../../../shared/components/docente-section/docente-section.component';
import { CourseCtaComponent, CourseCtaData } from '../../../shared/components/course-cta/course-cta.component';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CourseHeroQuickcardComponent } from '../../../shared/components/course-hero-quickcard/course-hero-quickcard.component';
import { CourseCommunityFguComponent } from '../../../shared/components/course-community-fgu/course-community-fgu.component';

interface JornadaBenefit {
  icon: string;
  label: string;
  title: string;
  description: string;
  items: string[];
}

interface JornadaCourse {
  slug: string;
  title: string;
  fullName: string;
  price: number;
  duration: string;
  totalMinutes: string;
  areas: string;
  contentFocus: string;
  access: string;
  teacher: string;
  contact: string;
  temarioPdfUrl: string;
  temarioPdfFilename: string;
  heroDescription: string;
  heroImage: string;
  heroAlt: string;
  accessText: string;
  benefitsTitle: string;
  benefitsHighlight: string;
  benefitsIntro: string;
  benefits: JornadaBenefit[];
  sliderImages: string[];
  audienceIntro: string;
  distribucionJornada: Array<{ modulo: string; tema: string; tiempo: string }>;
  competencias: string[];
  syllabusData: SyllabusPhase[];
}

@Component({
  selector: 'app-jornada-tecnicas-fisioterapia',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    FooterComponent,
    CourseSyllabusComponent,
    DocenteSectionComponent,
    CourseCtaComponent, CourseHeroQuickcardComponent, CourseCommunityFguComponent],
  templateUrl: './jornada-tecnicas-fisioterapia.component.html',
  styleUrls: ['./jornada-tecnicas-fisioterapia.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class JornadaTecnicasFisioterapiaComponent implements OnInit, AfterViewInit, OnDestroy {
  private animationContext?: gsap.Context;
  activeBenefitIndex = 0;
  private autoplayInterval?: ReturnType<typeof setInterval>;

  showBenefitLightbox = false;
  benefitLightboxImage = '';

  readonly course: JornadaCourse = {
    slug: 'jornada-especial-tecnicas-abordaje-fisioterapia',
    title: 'Técnicas de Abordaje en Fisioterapia',
    fullName: 'Jornada Especial en Técnicas de Abordaje en Fisioterapia',
    price: 100,
    duration: '12 horas académicas',
    totalMinutes: '720 minutos (4 módulos)',
    areas: 'Terapia deportiva y anatomía palpatoria',
    contentFocus: 'Terapia manual y ejercicios terapéuticos',
    access: 'Clases en vivo y grabadas',
    teacher: 'Lic. Rosa Lucila Torrejón Salazar',
    contact: '+51 930 830 427 / ecabanillasbardales@gmail.com',
    temarioPdfUrl: 'assets/temarios/temario-jornada-tecnicas-fisioterapia.pdf',
    temarioPdfFilename: 'Temario - Jornada Especial en Técnicas de Abordaje en Fisioterapia.pdf',
    heroDescription: 'Jornada académica especializada de <strong>12 horas académicas (720 minutos)</strong> enfocada en <strong>terapia deportiva, anatomía palpatoria, técnicas de terapia manual y ejercicios terapéuticos</strong>, dictada por la <strong>Lic. Rosa Lucila Torrejón Salazar</strong>.',
    heroImage: 'assets/JornadaHero.webp',
    heroAlt: 'Jornada Especial en Técnicas de Abordaje en Fisioterapia',
    accessText: 'CETEIP · 4 módulos integrados de 180 minutos cada uno (720 minutos totales).',
    benefitsTitle: 'Integra evaluación, palpación y',
    benefitsHighlight: 'terapia manual + ejercicio.',
    benefitsIntro: 'Cuatro módulos progresivos diseñados para conectar el abordaje en terapia deportiva y anatomía palpatoria con la intervención manual y el ejercicio terapéutico.',
    benefits: [
      {
        icon: 'sports_gymnastics',
        label: 'Módulo 1 · Terapia Deportiva',
        title: 'Evaluación del deportista y retorno físico.',
        description: 'Aprende la evaluación fisioterapéutica del deportista, identificación de lesiones musculares y articulares frecuentes y criterios para el retorno progresivo.',
        items: [
          'Identificación de lesiones musculares y articulares',
          'Recuperación funcional y retorno progresivo'
        ]
      },
      {
        icon: 'accessibility_new',
        label: 'Módulo 2 · Anatomía Palpatoria',
        title: 'Referencias óseas, músculos, tendones y ligamentos.',
        description: 'Domina la palpación clínica de estructuras en hombro, columna y miembros superiores e inferiores aplicada directamente a la evaluación fisioterapéutica.',
        items: [
          'Palpación de músculos, tendones y ligamentos',
          'Hombro, columna y miembros superiores e inferiores'
        ]
      },
      {
        icon: 'physical_therapy',
        label: 'Módulos 3 y 4 · Terapia Manual y Ejercicios',
        title: 'Movilización, tejidos blandos y progresión de cargas.',
        description: 'Combina técnicas de movilización articular y liberación miofascial con prescripción de ejercicios de movilidad, fortalecimiento y control neuromuscular.',
        items: [
          'Movilización articular y liberación de tejidos blandos',
          'Estabilidad, control neuromuscular y progresión de cargas'
        ]
      }
    ],
    sliderImages: [
      'assets/JornadaMalla.webp',
      'assets/JornadaMalla.webp',
      'assets/JornadaMalla.webp'
    ],
    audienceIntro: 'Dirigido a estudiantes, egresados y licenciados en Fisioterapia que buscan integrar la evaluación palpatoria, terapia manual y ejercicio terapéutico.',
    distribucionJornada: [
      { modulo: 'Módulo 1', tema: 'Terapia deportiva', tiempo: '180 minutos' },
      { modulo: 'Módulo 2', tema: 'Anatomía palpatoria', tiempo: '180 minutos' },
      { modulo: 'Módulo 3', tema: 'Terapia manual', tiempo: '180 minutos' },
      { modulo: 'Módulo 4', tema: 'Ejercicios terapéuticos', tiempo: '180 minutos' }
    ],
    competencias: [
      'Reconocer los principios básicos del abordaje fisioterapéutico deportivo.',
      'Identificar estructuras anatómicas mediante técnicas de palpación.',
      'Conocer diferentes técnicas de terapia manual.',
      'Identificar ejercicios terapéuticos según los objetivos de rehabilitación.',
      'Comprender la importancia de integrar la evaluación, intervención manual y ejercicio terapéutico.'
    ],
    syllabusData: [
      {
        id: 'modulo1',
        tabLabel: '01 · Terapia Deportiva',
        title: '1. Abordaje en Terapia Deportiva (180 minutos)',
        description: 'Evaluación fisioterapéutica del deportista, identificación de lesiones frecuentes y retorno progresivo a la actividad física.',
        image: 'assets/stretching_plan_estudios1.jpg',
        imageAlt: 'Módulo 1 Abordaje en Terapia Deportiva',
        specimenLabel: 'MÓDULO 01 // TERAPIA DEPORTIVA (180 MIN)',
        items: [
          {
            number: '01',
            title: 'Evaluación Fisioterapéutica del Deportista',
            badge1: 'Evaluación',
            badge2: 'Deportiva',
            description: 'Valoración inicial del deportista orientada a detectar disfunciones, sobrecargas y factores de riesgo.'
          },
          {
            number: '02',
            title: 'Identificación de Lesiones Musculares y Articulares',
            badge1: 'Lesiones',
            badge2: 'Clínica',
            description: 'Reconocimiento de las lesiones musculares y articulares frecuentes en la práctica deportiva.'
          },
          {
            number: '03',
            title: 'Principios de Intervención en Lesiones Deportivas',
            badge1: 'Intervención',
            badge2: 'Protocolos',
            description: 'Criterios y principios de abordaje fisioterapéutico según el tipo y fase de la lesión.'
          },
          {
            number: '04',
            title: 'Recuperación Funcional y Retorno Progresivo',
            badge1: 'Return-to-Play',
            badge2: '180 min',
            description: 'Estrategias de recuperación funcional y pautas para el retorno progresivo y seguro a la actividad física.'
          }
        ]
      },
      {
        id: 'modulo2',
        tabLabel: '02 · Anatomía Palpatoria',
        title: '2. Anatomía Palpatoria (180 minutos)',
        description: 'Identificación de referencias óseas, músculos, tendones y ligamentos en hombro, columna y extremidades.',
        image: 'assets/formacion_stretching_online2.jpg',
        imageAlt: 'Módulo 2 Anatomía Palpatoria',
        specimenLabel: 'MÓDULO 02 // ANATOMÍA PALPATORIA (180 MIN)',
        items: [
          {
            number: '01',
            title: 'Fundamentos y Referencias Óseas',
            badge1: 'Anatomía',
            badge2: 'Base',
            description: 'Fundamentos de anatomía palpatoria e identificación precisa de referencias óseas y estructuras anatómicas.'
          },
          {
            number: '02',
            title: 'Palpación de Músculos, Tendones y Ligamentos',
            badge1: 'Palpación',
            badge2: 'Tejidos',
            description: 'Técnicas de palpación clínica diferenciada para vientres musculares, inserciones tendinosas y ligamentos.'
          },
          {
            number: '03',
            title: 'Hombro, Columna y Miembros Superiores e Inferiores',
            badge1: 'Regiones',
            badge2: 'Práctica',
            description: 'Reconocimiento anatómico topográfico de estructuras clave en hombro, columna vertebral y extremidades.'
          },
          {
            number: '04',
            title: 'Palpación en la Evaluación Fisioterapéutica',
            badge1: 'Evaluación',
            badge2: '180 min',
            description: 'Aplicación directa de la palpación como herramienta diagnóstica en la evaluación fisioterapéutica.'
          }
        ]
      },
      {
        id: 'modulo3',
        tabLabel: '03 · Terapia Manual',
        title: '3. Técnicas de Terapia Manual (180 minutos)',
        description: 'Movilización articular, liberación de tejidos blandos e intervención sobre estructuras musculares y miofasciales.',
        image: 'assets/stretching_plan_estudios2.jpg',
        imageAlt: 'Módulo 3 Técnicas de Terapia Manual',
        specimenLabel: 'MÓDULO 03 // TERAPIA MANUAL (180 MIN)',
        items: [
          {
            number: '01',
            title: 'Fundamentos y Principios de la Terapia Manual',
            badge1: 'Terapia Manual',
            badge2: 'Principios',
            description: 'Bases fisiológicas, biomecánicas y criterios de aplicación de la terapia manual clínica.'
          },
          {
            number: '02',
            title: 'Técnicas de Movilización Articular',
            badge1: 'Articular',
            badge2: 'Movilidad',
            description: 'Aplicación de técnicas específicas de movilización articular para restaurar el rango de movimiento.'
          },
          {
            number: '03',
            title: 'Liberación de Tejidos Blandos y Miofascial',
            badge1: 'Miofascial',
            badge2: 'Tejidos',
            description: 'Técnicas de liberación de tejidos blandos e intervención sobre estructuras musculares y miofasciales.'
          },
          {
            number: '04',
            title: 'Indicaciones y Precauciones Clínicas',
            badge1: 'Seguridad',
            badge2: '180 min',
            description: 'Indicaciones, precauciones y control clínico durante la aplicación de técnicas manuales.'
          }
        ]
      },
      {
        id: 'modulo4',
        tabLabel: '04 · Ejercicios Terapéuticos',
        title: '4. Ejercicios Terapéuticos (180 minutos)',
        description: 'Prescripción del ejercicio terapéutico, movilidad, fortalecimiento, control neuromuscular y progresión de cargas.',
        image: 'assets/formacion_stretching_online3.jpg',
        imageAlt: 'Módulo 4 Ejercicios Terapéuticos',
        specimenLabel: 'MÓDULO 04 // EJERCICIOS TERAPÉUTICOS (180 MIN)',
        items: [
          {
            number: '01',
            title: 'Principios de Prescripción del Ejercicio',
            badge1: 'Prescripción',
            badge2: 'Teoría',
            description: 'Fundamentos y principios para dosificar y prescribir el ejercicio terapéutico según objetivos.'
          },
          {
            number: '02',
            title: 'Movilidad Articular, Flexibilidad y Fortalecimiento',
            badge1: 'Movilidad',
            badge2: 'Fuerza',
            description: 'Ejercicios de movilidad articular, flexibilidad y fortalecimiento muscular aplicados a la rehabilitación.'
          },
          {
            number: '03',
            title: 'Estabilidad y Control Neuromuscular',
            badge1: 'Control Motor',
            badge2: 'Estabilidad',
            description: 'Ejercicios orientados a mejorar la estabilidad articular, propiocepción y control neuromuscular.'
          },
          {
            number: '04',
            title: 'Progresión de Cargas y Recuperación Funcional',
            badge1: 'Cargas',
            badge2: '180 min',
            description: 'Criterios de progresión de cargas para consolidar la recuperación funcional del paciente.'
          }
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

  get whatsappLink(): string {
    return `https://wa.me/51930830427?text=${encodeURIComponent(`Hola, deseo información sobre la ${this.course.fullName}`)}`;
  }

  get docenteData(): DocenteData {
    return {
      nombre: 'Lic. Rosa Lucila Torrejón Salazar',
      cargo: 'CEO de CETEIP · Especialista en Terapias Manuales y Abordaje Musculoesquelético',
      biografia: 'Egresada de la <strong>Universidad Nacional Federico Villarreal (UNFV)</strong>. Cuenta con <strong>Especialización en Maxilofacial</strong> (Universidad de Chile), <strong>Especialización en Cabeza, Cuello y Columna</strong> (Universidad Andrés Bello, Chile), formación en <strong>Osteopatía</strong> (Escuela Osteopática de Lima) y <strong>Punción Seca</strong>. Invitada especial por la UNMSM para capacitaciones clínicas.',
      fotoUrl: 'assets/docentes/lucila-torrejon.webp',
      kicker: 'PONENTE DE LA JORNADA',
      especialidades: [
        { icon: 'school', label: 'CEO de CETEIP' },
        { icon: 'public', label: 'Especialista Univ. de Chile & UNAB' },
        { icon: 'verified', label: 'Osteopatía y Terapia Manual' }
      ]
    };
  }

  get secondaryDocenteData(): DocenteData | undefined {
    return undefined;
  }

  get ctaData(): CourseCtaData {
    return {
      precio: this.course.price,
      moneda: '$',
      tipoPago: 'Precio referencial',
      cuotasInfo: `${this.course.duration} · ${this.course.totalMinutes} · Certificado incluido`,
      plazasDisponibles: 10,
      whatsappLink: this.whatsappLink,
      email: 'ecabanillasbardales@gmail.com',
      beneficios: [
        'Jornada Especial en Técnicas de Abordaje en Fisioterapia',
        'Precio referencial: $ 100 USD',
        'Duración: 12 horas académicas (720 minutos · 4 módulos)',
        'Terapia deportiva, anatomía palpatoria, terapia manual y ejercicios',
        'Ponente: Lic. Rosa Lucila Torrejón Salazar',
        'Temario oficial descargable en PDF e incluye certificado CETEIP / INSTEIP'
      ],
      headlineHtml: '¡Participa en la Jornada Especial en Técnicas de Abordaje en Fisioterapia!',
      description: 'Integra evaluación, anatomía palpatoria, terapia manual y ejercicio terapéutico en 4 módulos (720 minutos) junto a la Lic. Rosa Lucila Torrejón Salazar.',
      faqs: [
        { icon: 'schedule', pregunta: '¿Cuál es la duración total de la jornada?', respuesta: 'Tiene una duración de 12 horas académicas (720 minutos) distribuidas en 4 módulos de 180 minutos cada uno.' },
        { icon: 'payments', pregunta: '¿Cuál es la inversión?', respuesta: 'El precio referencial es de $ 100 USD e incluye acceso completo, temario y certificado oficial.' },
        { icon: 'verified', pregunta: '¿Incluye certificado?', respuesta: 'Sí, al completar la jornada recibirás tu certificado oficial emitido por INSTEIP / CETEIP.' },
        { icon: 'download', pregunta: '¿Puedo descargar el temario?', respuesta: 'Sí, puedes descargar el Temario Académico oficial en formato PDF directamente desde esta página.' }
      ],
      trustText: 'Pago seguro · Respaldo institucional INSTEIP / CETEIP · 12 horas académicas'
    };
  }

  ngOnInit(): void {
    this.startAutoplay();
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

  openBenefitLightbox(): void {
    this.benefitLightboxImage = this.course.sliderImages[this.activeBenefitIndex];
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
    this.animationContext?.revert();
    if (typeof window !== 'undefined') {
      document.body.style.overflow = '';
    }
  }
}
