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

interface IntegrativeBenefit {
  icon: string;
  label: string;
  title: string;
  description: string;
  items: string[];
}

interface IntegrativeCourse {
  slug: string;
  title: string;
  fullName: string;
  price: number;
  duration: string;
  hours: string;
  organization: string;
  modality: string;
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
  benefits: IntegrativeBenefit[];
  sliderImages: string[];
  audienceIntro: string;
  competencias: string[];
  distribucionHoras: Array<{ semana: string; sistema: string; horas: string }>;
  consideraciones: string[];
  syllabusData: SyllabusPhase[];
}

@Component({
  selector: 'app-tecnicas-integrativas-mtc',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    FooterComponent,
    CourseSyllabusComponent,
    DocenteSectionComponent,
    CourseCtaComponent, CourseHeroQuickcardComponent, CourseCommunityFguComponent],
  templateUrl: './tecnicas-integrativas-mtc.component.html',
  styleUrls: ['./tecnicas-integrativas-mtc.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class TecnicasIntegrativasMtcComponent implements OnInit, AfterViewInit, OnDestroy {
  private animationContext?: gsap.Context;
  activeBenefitIndex = 0;
  private autoplayInterval?: ReturnType<typeof setInterval>;

  showBenefitLightbox = false;
  benefitLightboxImage = '';

  readonly course: IntegrativeCourse = {
    slug: 'tecnicas-integrativas-medicina-tradicional-china',
    title: 'Técnicas Integrativas de Medicina Tradicional China',
    fullName: 'Técnicas Integrativas de Medicina Tradicional China (Online)',
    price: 100,
    duration: '1 mes (4 semanas)',
    hours: '15 horas académicas',
    organization: '4 semanas',
    modality: 'Teórico-práctica · Online',
    access: 'Clases en vivo y grabadas',
    teacher: 'Emanuel Cabanillas Bardales y Lic. Lázaro Regalado Ponte',
    contact: '+51 930 830 427 / ecabanillasbardales@gmail.com',
    temarioPdfUrl: 'assets/temarios/temario-tecnicas-integrativas-mtc.pdf',
    temarioPdfFilename: 'Temario - Técnicas Integrativas de Medicina Tradicional China.pdf',
    heroDescription: 'Programa teórico-práctico de <strong>4 semanas (15 horas académicas)</strong> que integra <strong>Acupuntura, Moxibustión, Ventosaterapia y Reflexología</strong> bajo los principios clínicos y protocolos de bioseguridad de la Medicina Tradicional China.',
    heroImage: 'assets/TecnicaHero.webp',
    heroAlt: 'Técnicas Integrativas de Medicina Tradicional China',
    accessText: 'Organización semanal teórico-práctica · 15 horas académicas totales.',
    benefitsTitle: 'Cuatro sistemas integrados en',
    benefitsHighlight: '15 horas académicas.',
    benefitsIntro: 'Cada semana combina fundamentos teóricos y demostración práctica en acupuntura, moxibustión, ventosaterapia y reflexología con criterios estrictos de seguridad.',
    benefits: [
      {
        icon: 'spa',
        label: 'Semana 1 y 2 · Acupuntura y Moxibustión',
        title: 'Localización de 15 puntos clave y terapia térmica.',
        description: 'Aprende localización anatómica, palpación de los 15 principales puntos de acupuntura y las técnicas de moxibustión con humo, sin humo y aguja caliente.',
        items: [
          'Principales 15 puntos de acupuntura y bioseguridad',
          'Moxibustión con humo, sin humo y aguja caliente'
        ]
      },
      {
        icon: 'healing',
        label: 'Semana 3 · Ventosaterapia',
        title: 'Ventosas de vidrio y acrílicas en práctica clínica.',
        description: 'Domina la preparación, presión de aplicación y técnicas de ventosas fijas y deslizantes seleccionando zonas anatómicas con seguridad.',
        items: [
          'Ventosas de vidrio y acrílicas: preparación y uso',
          'Técnicas fijas y deslizantes con control de presión'
        ]
      },
      {
        icon: 'footprint',
        label: 'Semana 4 · Reflexología Integrativa',
        title: 'Zonas reflejas y secuencias de estimulación manual.',
        description: 'Reconoce la anatomía refleja y aplica secuencias prácticas relacionadas con los sistemas nervioso, endocrino e inmunitario.',
        items: [
          'Anatomía y reconocimiento de zonas reflejas',
          'Técnicas de presión, secuencias y contraindicaciones'
        ]
      }
    ],
    sliderImages: [
      'assets/TecnicaMalla.webp',
      'assets/TecnicaMalla.webp',
      'assets/TecnicaMalla.webp'
    ],
    audienceIntro: 'Dirigido a estudiantes, terapeutas integrales, fisioterapeutas y profesionales de la salud que buscan dominar cuatro técnicas de la Medicina Tradicional China.',
    distribucionHoras: [
      { semana: 'Semana 1', sistema: 'Acupuntura', horas: '4 horas' },
      { semana: 'Semana 2', sistema: 'Moxibustión', horas: '4 horas' },
      { semana: 'Semana 3', sistema: 'Ventosaterapia', horas: '4 horas' },
      { semana: 'Semana 4', sistema: 'Reflexología', horas: '3 horas' }
    ],
    competencias: [
      'Reconocer los fundamentos de cuatro técnicas de la Medicina Tradicional China.',
      'Identificar y localizar puntos principales de acupuntura.',
      'Diferenciar y aplicar las modalidades de moxibustión.',
      'Manejar ventosas de vidrio y acrílicas según los protocolos de seguridad.',
      'Reconocer zonas reflejas y aplicar técnicas básicas de estimulación.',
      'Identificar indicaciones, precauciones y contraindicaciones de cada técnica.'
    ],
    consideraciones: [
      'Cada semana integra una parte teórica y otra práctica. La moxibustión con humo y la técnica de aguja caliente requieren supervisión, ventilación adecuada, control térmico y protocolos estrictos para prevenir quemaduras.',
      'En acupuntura se trabaja con material estéril de un solo uso y formación en anatomía y bioseguridad. Las referencias a efectos sobre los sistemas nervioso, endocrino e inmunitario se abordan como objetivos de estudio y mecanismos propuestos.'
    ],
    syllabusData: [
      {
        id: 'semana1',
        tabLabel: 'Semana 1 · Acupuntura (4h)',
        title: 'Semana 1: Acupuntura (4 horas académicas)',
        description: 'Fundamentos de la acupuntura, localización anatómica y palpación de los principales 15 puntos, indicaciones y bioseguridad.',
        image: 'assets/insteip acupuntura temario 1.jpg',
        imageAlt: 'Semana 1 Acupuntura - Técnicas Integrativas MTC',
        specimenLabel: 'SEMANA 1 // ACUPUNTURA (4 HORAS)',
        items: [
          {
            number: '01',
            title: 'Fundamentos y Localización Anatómica',
            badge1: 'MTC',
            badge2: 'Teoría',
            description: 'Fundamentos de la acupuntura, principios de la Medicina Tradicional China y localización anatómica y palpación de puntos.'
          },
          {
            number: '02',
            title: 'Estudio de los Principales 15 Puntos',
            badge1: '15 Puntos',
            badge2: 'Anatomía',
            description: 'Estudio detallado de los principales 15 puntos de acupuntura, puntos con acción relajante sobre el sistema nervioso y puntos relacionados con la modulación de la respuesta inmunitaria.'
          },
          {
            number: '03',
            title: 'Indicaciones, Precauciones y Contraindicaciones',
            badge1: 'Bioseguridad',
            badge2: 'Clínica',
            description: 'Criterios clínicos de seguridad, uso de material estéril de un solo uso, precauciones anatómicas y contraindicaciones.'
          },
          {
            number: '04',
            title: 'Práctica de Localización y Aplicación',
            badge1: 'Práctica',
            badge2: '4 Horas',
            description: 'Práctica guiada de localización anatómica y aplicación de los puntos seleccionados.'
          }
        ]
      },
      {
        id: 'semana2',
        tabLabel: 'Semana 2 · Moxibustión (4h)',
        title: 'Semana 2: Moxibustión (4 horas académicas)',
        description: 'Principios terapéuticos de la moxibustión con humo, sin humo, técnica de aguja caliente y prevención de quemaduras.',
        image: 'assets/insteip acupuntura temario 2.jpg',
        imageAlt: 'Semana 2 Moxibustión - Técnicas Integrativas MTC',
        specimenLabel: 'SEMANA 2 // MOXIBUSTIÓN (4 HORAS)',
        items: [
          {
            number: '01',
            title: 'Fundamentos y Principios Terapéuticos',
            badge1: 'Moxibustión',
            badge2: 'Teoría',
            description: 'Fundamentos y principios terapéuticos de la moxibustión y criterios de selección de puntos para la aplicación de moxa.'
          },
          {
            number: '02',
            title: 'Moxibustión con Humo y sin Humo',
            badge1: 'Modalidades',
            badge2: 'Aplicación',
            description: 'Características clínicas y aplicación práctica tanto de la moxibustión tradicional con humo como de la moxibustión sin humo.'
          },
          {
            number: '03',
            title: 'Técnica de Aguja Caliente',
            badge1: 'Aguja Caliente',
            badge2: 'Avanzado',
            description: 'Fundamentos y ejecución controlada de la técnica de aguja caliente (moxibustión con aguja) con ventilación adecuada.'
          },
          {
            number: '04',
            title: 'Prevención de Quemaduras y Demostración',
            badge1: 'Seguridad',
            badge2: '4 Horas',
            description: 'Indicaciones, precauciones, control térmico, prevención de quemaduras y demostración práctica de las diferentes técnicas.'
          }
        ]
      },
      {
        id: 'semana3',
        tabLabel: 'Semana 3 · Ventosaterapia (4h)',
        title: 'Semana 3: Ventosaterapia (4 horas académicas)',
        description: 'Mecanismos de acción, ventosas de vidrio y acrílicas, técnicas fijas y deslizantes, y práctica de aplicación segura.',
        image: 'assets/AcupunturaInsteip3.jpg',
        imageAlt: 'Semana 3 Ventosaterapia - Técnicas Integrativas MTC',
        specimenLabel: 'SEMANA 3 // VENTOSATERAPIA (4 HORAS)',
        items: [
          {
            number: '01',
            title: 'Fundamentos y Mecanismos de Acción',
            badge1: 'Ventosas',
            badge2: 'MTC',
            description: 'Fundamentos de la ventosaterapia en la Medicina Tradicional China, principios de aplicación y mecanismos de acción.'
          },
          {
            number: '02',
            title: 'Ventosas de Vidrio y Ventosas Acrílicas',
            badge1: 'Vidrio',
            badge2: 'Acrílicas',
            description: 'Características, preparación y técnicas específicas de aplicación para ventosas de vidrio y ventosas acrílicas.'
          },
          {
            number: '03',
            title: 'Técnicas Fijas, Deslizantes y Zonas',
            badge1: 'Fijas',
            badge2: 'Deslizantes',
            description: 'Aplicación de técnicas de ventosas fijas y deslizantes, selección de zonas anatómicas y control de la presión.'
          },
          {
            number: '04',
            title: 'Protocolos de Seguridad y Práctica',
            badge1: 'Práctica',
            badge2: '4 Horas',
            description: 'Indicaciones, precauciones, contraindicaciones y práctica guiada de aplicación de ventosas.'
          }
        ]
      },
      {
        id: 'semana4',
        tabLabel: 'Semana 4 · Reflexología (3h)',
        title: 'Semana 4: Reflexología (3 horas académicas)',
        description: 'Anatomía y reconocimiento de zonas reflejas, técnicas de presión manual y secuencias prácticas de aplicación.',
        image: 'assets/plan_estudios_reflexologia1.jpg',
        imageAlt: 'Semana 4 Reflexología - Técnicas Integrativas MTC',
        specimenLabel: 'SEMANA 4 // REFLEXOLOGÍA (3 HORAS)',
        items: [
          {
            number: '01',
            title: 'Fundamentos y Anatomía Refleja',
            badge1: 'Reflexología',
            badge2: 'Anatomía',
            description: 'Fundamentos de la reflexología, principios de aplicación, anatomía y reconocimiento preciso de zonas reflejas.'
          },
          {
            number: '02',
            title: 'Zonas Reflejas y Sistemas Orgánicos',
            badge1: 'Nervioso',
            badge2: 'Inmunitario',
            description: 'Estimulación de zonas reflejas relacionadas con el sistema nervioso, el sistema endocrino y el sistema inmunitario.'
          },
          {
            number: '03',
            title: 'Técnicas de Presión y Secuencias Prácticas',
            badge1: 'Estimulación',
            badge2: 'Secuencias',
            description: 'Técnicas de presión y estimulación manual junto con secuencias prácticas ordenadas de aplicación.'
          },
          {
            number: '04',
            title: 'Precauciones y Contraindicaciones',
            badge1: 'Seguridad',
            badge2: '3 Horas',
            description: 'Criterios clínicos de seguridad, precauciones y contraindicaciones en la práctica reflexológica.'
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
    return `https://wa.me/51930830427?text=${encodeURIComponent(`Hola, deseo información sobre el curso ${this.course.fullName}`)}`;
  }

  get docenteData(): DocenteData {
    return {
      nombre: 'Emanuel Cabanillas Bardales',
      cargo: 'Docente de Medicina Tradicional China y CEO de INSTEIP',
      biografia: 'Especialista en Medicina Tradicional China, Acupuntura y Terapias Integrales con más de 10 años de experiencia docente y clínica. Autor del libro digital interactivo <em>«Las rutas del qi»</em> y formador de cientos de terapeutas certificados en el Perú.',
      fotoUrl: 'assets/Lic Emanuel.jpg',
      kicker: 'DOCENCIA INSTEIP',
      especialidades: [
        { icon: 'verified', label: 'Especialista en MTC' },
        { icon: 'workspace_premium', label: '+10 años de experiencia' },
        { icon: 'school', label: 'Docente INSTEIP' }
      ]
    };
  }

  get secondaryDocenteData(): DocenteData | undefined {
    return {
      nombre: 'Lic. Lázaro Regalado Ponte',
      cargo: 'Docente Internacional de Medicina Tradicional China',
      biografia: 'Egresado de la <strong>Universidad de La Habana (Cuba)</strong>. Cuenta con <strong>más de 20 años de experiencia</strong> en la práctica y enseñanza de múltiples sistemas de Acupuntura y Medicina Tradicional China, formando profesionales y terapeutas en diversos países con un enfoque basado en casos reales y razonamiento terapéutico.',
      fotoUrl: 'assets/Lic Lazaro.jpg',
      kicker: 'PONENTE INTERNACIONAL',
      especialidades: [
        { icon: 'public', label: 'Ponente Internacional' },
        { icon: 'school', label: 'Egresado Univ. de La Habana' },
        { icon: 'verified', label: 'Más de 20 años de experiencia' }
      ]
    };
  }

  get ctaData(): CourseCtaData {
    return {
      precio: this.course.price,
      moneda: '$',
      tipoPago: 'Precio referencial',
      cuotasInfo: `${this.course.hours} · 4 semanas · Certificado incluido`,
      plazasDisponibles: 10,
      whatsappLink: this.whatsappLink,
      email: 'ecabanillasbardales@gmail.com',
      beneficios: [
        'Técnicas Integrativas de Medicina Tradicional China',
        'Inversión referencial: $ 100 USD',
        'Duración: 1 mes (4 semanas) · 15 horas académicas',
        '4 sistemas: Acupuntura, Moxibustión, Ventosas y Reflexología',
        '2 Docentes: Emanuel Cabanillas Bardales y Lic. Lázaro Regalado Ponte',
        'Temario oficial descargable en PDF e incluye certificado INSTEIP'
      ],
      headlineHtml: '¡Domina las Técnicas Integrativas de Medicina Tradicional China!',
      description: 'Fórmate en 4 semanas (15 horas académicas) integrando Acupuntura, Moxibustión, Ventosaterapia y Reflexología junto a Emanuel Cabanillas Bardales y el Lic. Lázaro Regalado Ponte.',
      faqs: [
        { icon: 'schedule', pregunta: '¿Cuál es la duración y carga horaria?', respuesta: 'Tiene una duración de 1 mes organizado en 4 semanas, con un total de 15 horas académicas (4h Acupuntura, 4h Moxibustión, 4h Ventosaterapia y 3h Reflexología).' },
        { icon: 'payments', pregunta: '¿Cuál es la inversión?', respuesta: 'El precio referencial es de $ 100 USD e incluye acceso a las clases, material académico y certificado oficial.' },
        { icon: 'verified', pregunta: '¿Incluye certificado?', respuesta: 'Sí, al completar el curso recibirás un certificado oficial emitido por INSTEIP.' },
        { icon: 'download', pregunta: '¿Puedo descargar el temario?', respuesta: 'Sí, puedes descargar el Temario Académico oficial en formato PDF directamente desde esta página.' }
      ],
      trustText: 'Pago seguro · Respaldo institucional INSTEIP / CETEIP · 15 horas académicas'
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
