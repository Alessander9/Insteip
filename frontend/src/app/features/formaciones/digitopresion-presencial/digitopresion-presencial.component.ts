import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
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

@Component({
  selector: 'app-digitopresion-presencial',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    FooterComponent,
    CourseSyllabusComponent,
    DocenteSectionComponent,
    CourseCtaComponent, CourseHeroQuickcardComponent, CourseCommunityFguComponent],
  templateUrl: './digitopresion-presencial.component.html',
  styleUrls: ['./digitopresion-presencial.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class DigitopresionPresencialComponent implements OnInit, AfterViewInit, OnDestroy {
  private animationContext?: gsap.Context;
  activeBenefitIndex = 0;
  showBenefitLightbox = false;
  benefitLightboxImage = '';
  activeJourneyStep = 0;
  private autoplayInterval?: ReturnType<typeof setInterval>;

  promoIndex = 0;
  promoVisibleCount = 3;
  private promoPaused = false;
  private promoInterval?: ReturnType<typeof setInterval>;

  readonly journeySteps = [
    {
      shortTitle: 'Fundamentos',
      period: 'Semana 1 al 3',
      icon: 'touch_app',
      title: 'Bases anatómicas y técnica manual',
      description: 'Aprende anatomía muscular aplicada, palpación terapéutica y los principios de la presión digital en puntos clave.',
      outcomes: ['Anatomía palpable', 'Puntos de presión', 'Seguridad terapéutica']
    },
    {
      shortTitle: 'Técnica',
      period: 'Semana 4 al 6',
      icon: 'front_hand',
      title: 'Protocolos clínicos de digitopresión',
      description: 'Desarrolla secuencias y protocolos de tratamiento para contracturas, tensión y dolor musculoesquelético.',
      outcomes: ['Protocolos de dolor', 'Maniobras especiales', 'Práctica supervisada']
    },
    {
      shortTitle: 'Profesión',
      period: 'Semana 7 al 8',
      icon: 'workspace_premium',
      title: 'Integración clínica y certificación',
      description: 'Consolida tu práctica con casos reales y obtén la certificación que respalda tu competencia profesional.',
      outcomes: ['Casos clínicos reales', 'Evaluación práctica', 'Certificación institucional']
    }
  ];

  syllabusData: SyllabusPhase[] = [
    {
      id: 'fase1',
      tabLabel: '01 · Digitopresión Clásica (Semanas 1-4)',
      title: 'Fase 1: Fundamentos de Digitopresión',
      description: 'Aprendizaje de la anatomía muscular palpable y técnicas de presión digital para el manejo del dolor y las contracturas.',
      image: 'assets/plan_estudios_digitopresion_presencial_1.jpg',
      imageAlt: 'Digitopresión clínica',
      specimenLabel: 'SPECIMEN // PUNTOS DE PRESIÓN TERAPÉUTICA',
      items: [
        { number: '01', title: 'Anatomía Muscular Aplicada', badge1: 'Teoría', badge2: 'Fase 1', description: 'Identificación de grupos musculares, inserciones y puntos gatillo de mayor relevancia clínica.' },
        { number: '02', title: 'Técnica de Palpación', badge1: 'Práctica', badge2: 'Fase 1', description: 'Desarrollo de sensibilidad palmar para ubicar contracturas, nódulos y zonas de tensión tisular.' },
        { number: '03', title: 'Puntos de Presión Digital', badge1: 'Técnica', badge2: 'Reflejo', description: 'Localización y estimulación de puntos terapéuticos de alta efectividad para el alivio del dolor.' },
        { number: '04', title: 'Seguridad y Contraindicaciones', badge1: 'Clínica', badge2: 'Fase 1', description: 'Criterios de aplicación segura, contraindicaciones absolutas y relativas, e higiene postural del terapeuta.' }
      ]
    },
    {
      id: 'fase2',
      tabLabel: '02 · Protocolos Avanzados (Semanas 5-8)',
      title: 'Fase 2: Protocolos Clínicos',
      description: 'Diseño y aplicación de protocolos completos de tratamiento para condiciones musculoesqueléticas frecuentes.',
      image: 'assets/plan_estudios_digitopresion_presencial_2.jpg',
      imageAlt: 'Protocolo de digitopresión',
      specimenLabel: 'SPECIMEN // PROTOCOLOS DE TRATAMIENTO MANUAL',
      items: [
        { number: '01', title: 'Cervicalgia y Contractura', badge1: 'Protocolo', badge2: 'Fase 2', description: 'Secuencia terapéutica para el abordaje de la tensión cervical, trapecios y región escapular.' },
        { number: '02', title: 'Dolor Lumbar', badge1: 'Protocolo', badge2: 'Fase 2', description: 'Maniobras específicas para la región lumbar, cadena posterior y musculatura paravertebral.' },
        { number: '03', title: 'Digitopresión Refleja', badge1: 'Reflejo', badge2: 'Fase 2', description: 'Integración de puntos reflejos y zonas de estimulación indirecta para el equilibrio sistémico.' },
        { number: '04', title: 'Casos Clínicos Integrales', badge1: 'Clínica', badge2: 'Práctica', description: 'Evaluación y tratamiento completo de casos reales bajo supervisión docente directa.' }
      ]
    }
  ];

  readonly learningAxes = [
    {
      number: '01',
      title: 'Anatomía palpatoria',
      icon: 'accessibility_new',
      description: 'Identificación precisa de estructuras óseas, musculares y puntos clave mediante la palpación clínica.',
      image: 'assets/eje-anatomia-palpatoria.jpg',
      youtubeUrl: 'https://youtube.com/shorts/PJXLoaG9XD8?si=8ed82_WIKfsO3uLA'
    },
    {
      number: '02',
      title: 'Terapia manual',
      icon: 'front_hand',
      description: 'Aplicación práctica de técnicas manuales terapéuticas para liberar contracturas y reducir el dolor.',
      image: 'assets/eje-terapia-manual.jpg',
      youtubeUrl: 'https://youtube.com/shorts/DIvAmjjj-JE?si=MBTL3oVFZcZUO86a'
    },
    {
      number: '03',
      title: 'Terapia instrumental',
      icon: 'healing',
      description: 'Uso clínico de herramientas especializadas para potenciar el abordaje miofascial y musculoesquelético.',
      image: 'assets/eje-terapia-instrumental.jpg',
      youtubeUrl: 'https://youtube.com/shorts/RXnJolRxlkU?si=Aetn0t9K1j9KAMem'
    },
    {
      number: '04',
      title: 'Estiramientos',
      icon: 'self_improvement',
      description: 'Secuencias de estiramiento terapéutico para recuperar la movilidad articular y elasticidad muscular.',
      image: 'assets/eje-estiramientos.jpg',
      youtubeUrl: 'https://youtube.com/shorts/aOyHdq1ie7k?si=M7V5CazDPJrwujEt'
    },
    {
      number: '05',
      title: 'Ejercicios terapéuticos',
      icon: 'fitness_center',
      description: 'Prescripción de ejercicios funcionales orientados a consolidar la recuperación del paciente.',
      image: 'assets/eje-ejercicios-terapeuticos.jpg',
      youtubeUrl: 'https://youtube.com/shorts/iPg-yt8GQIQ?si=W6bJPHc8ewzOz7fL'
    }
  ];

  readonly promotionPhotos = [
    { src: 'assets/promociones/promocion-1.webp', alt: 'Promoción y egresados INSTEIP 1', label: 'Promoción presencial' },
    { src: 'assets/promociones/promocion-2.webp', alt: 'Promoción y egresados INSTEIP 2', label: 'Práctica en sede Lince' },
    { src: 'assets/promociones/promocion-3.webp', alt: 'Promoción y egresados INSTEIP 3', label: 'Comunidad de egresados' },
    { src: 'assets/promociones/promocion-4.webp', alt: 'Promoción y egresados INSTEIP 4', label: 'Formación clínica real' },
    { src: 'assets/promociones/promocion-5.webp', alt: 'Práctica clínica presencial INSTEIP 5', label: 'Sesión supervisada' },
    { src: 'assets/promociones/promocion-6.webp', alt: 'Entrega de certificados a egresados INSTEIP 6', label: 'Certificación oficial' }
  ];

  readonly testimonials = [
    {
      name: 'Experiencia en clase',
      role: 'Formación presencial INSTEIP',
      image: 'assets/testimonio-dm-1.jpg',
      youtubeUrl: 'https://youtube.com/shorts/GaldKTN4rU4?si=8q6PTuLfTyvH4Hso'
    },
    {
      name: 'Tsegereda',
      role: 'Egresada · Digitopresión Mecánica',
      image: 'assets/testimonio-dm-2.jpg',
      youtubeUrl: 'https://youtube.com/shorts/wDXheJEiyy4?si=nHFuAP0erIfUUA62'
    },
    {
      name: 'Anayibe Vera',
      role: 'Egresada · Digitopresión Mecánica',
      image: 'assets/testimonio-dm-3.jpg',
      youtubeUrl: 'https://youtube.com/shorts/-CTBYk-Fv1M?si=8e8LneU_pHWqChVu'
    },
    {
      name: 'Comunidad de terapeutas',
      role: 'Práctica clínica INSTEIP',
      image: 'assets/testimonio-dm-4.jpg',
      youtubeUrl: 'https://youtube.com/shorts/Hgltfzn3Vcc?si=QtquHVLRExxNV4sR'
    },
    {
      name: 'Dr. Ismael',
      role: 'Profesional de la salud',
      image: 'assets/testimonio-dm-5.jpg',
      youtubeUrl: 'https://youtube.com/shorts/dEuLNZhChdQ?si=DN_IfWlCXs1rb_yR'
    }
  ];

  docenteData: DocenteData = {
    nombre: 'Emanuel Cabanillas Bardales',
    cargo: 'Fisioterapeuta y experto en medicina complementaria',
    biografia: 'Fisioterapeuta y experto en medicina complementaria con más de 12 años de experiencia.',
    fotoUrl: 'assets/emanuel-cabanillas-docente.jpg',
    kicker: 'DOCENTE DEL CURSO',
    especialidades: [
      { icon: 'verified', label: 'Fisioterapeuta' },
      { icon: 'workspace_premium', label: 'Experto en medicina complementaria · +12 años de experiencia' }
    ]
  };

  ctaData: CourseCtaData = {
    precio: 250,
    cuotasInfo: '2 meses · Matrícula S/ 30 · Clases los domingos (3:00 PM – 6:00 PM)',
    plazasDisponibles: 8,
    whatsappLink: 'https://wa.me/51930830427?text=Hola%2C%20deseo%20reservar%20mi%20cupo%20para%20la%20Formaci%C3%B3n%20de%20Masaje%20Terap%C3%A9utico%20y%20Digitopresi%C3%B3n%20Mec%C3%A1nica',
    email: 'ecabanillasbardales@gmail.com',
    beneficios: [
      '2 meses de clases presenciales (domingos 3:00 PM – 6:00 PM)',
      'Sede: Julio C Tello 438, Lince, Lima, Perú',
      'Práctica presencial 100% interactiva en camillas',
      'Docente: Emanuel Cabanillas Bardales'
    ],
    headlineHtml: 'El momento de iniciar tu<br><span class="text-secondary">carrera en digitopresión</span> es ahora.',
    description: 'Cupos <span class="text-brand-blue font-semibold">limitados por sesión</span> en Lince, Lima. Matrícula S/ 30.00.',
    faqs: [
      { icon: 'help', pregunta: '¿Sin experiencia previa?', respuesta: 'No se requieren conocimientos previos. Comenzamos desde las bases prácticas elementales.' },
      { icon: 'schedule', pregunta: '¿Cuál es el horario y sede?', respuesta: 'Domingos de 3:00 PM a 6:00 PM en Julio C Tello 438, Lince, Lima, Perú.' },
      { icon: 'verified', pregunta: '¿Qué certificación recibo?', respuesta: 'Constancia oficial emitida por INSTEIP respaldando tu formación.' },
      { icon: 'location_on', pregunta: '¿Cómo me inscribo?', respuesta: 'Puedes reservar por WhatsApp al +51 930 830 427.' }
    ],
    trustText: 'Reserva segura · Asesoría personalizada vía WhatsApp +51 930 830 427'
  };

  constructor(private readonly host: ElementRef<HTMLElement>) { }

  ngOnInit(): void {
    this.startAutoplay();
    this.updatePromoVisibleCount();
    this.startPromoAutoplay();
  }

  @HostListener('window:resize')
  updatePromoVisibleCount(): void {
    if (typeof window === 'undefined') return;
    const width = window.innerWidth;
    const nextVisible = width <= 640 ? 1 : width <= 960 ? 2 : 3;
    if (nextVisible !== this.promoVisibleCount) {
      this.promoVisibleCount = nextVisible;
      if (this.promoIndex > this.promoMaxIndex) {
        this.promoIndex = this.promoMaxIndex;
      }
    }
  }

  get promoMaxIndex(): number {
    return Math.max(0, this.promotionPhotos.length - this.promoVisibleCount);
  }

  get promoDots(): number[] {
    return Array.from({ length: this.promoMaxIndex + 1 }, (_, i) => i);
  }

  startPromoAutoplay(): void {
    this.stopPromoAutoplay();
    this.promoInterval = setInterval(() => {
      if (!this.promoPaused) {
        this.nextPromo(true);
      }
    }, 3500);
  }

  stopPromoAutoplay(): void {
    if (this.promoInterval) {
      clearInterval(this.promoInterval);
      this.promoInterval = undefined;
    }
  }

  pausePromo(): void {
    this.promoPaused = true;
  }

  resumePromo(): void {
    this.promoPaused = false;
  }

  prevPromo(): void {
    this.promoIndex = this.promoIndex <= 0 ? this.promoMaxIndex : this.promoIndex - 1;
    this.startPromoAutoplay();
  }

  nextPromo(isAuto = false): void {
    this.promoIndex = this.promoIndex >= this.promoMaxIndex ? 0 : this.promoIndex + 1;
    if (!isAuto) {
      this.startPromoAutoplay();
    }
  }

  goToPromo(index: number): void {
    this.promoIndex = Math.min(Math.max(0, index), this.promoMaxIndex);
    this.startPromoAutoplay();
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
    if (!isAuto) { this.resetAutoplay(); }
    this.activeBenefitIndex = this.activeBenefitIndex === 2 ? 0 : this.activeBenefitIndex + 1;
  }

  setBenefit(i: number): void {
    this.resetAutoplay();
    this.activeBenefitIndex = i;
  }

  setJourneyStep(index: number): void {
    this.activeJourneyStep = index;
  }

    openBenefitLightbox(): void {
    const images = [
      'assets/formacion_digitopresion_presencial_1.jpg',
      'assets/formacion_digitopresion_presencial_2.jpg',
      'assets/formacion_digitopresion_presencial_3.jpg'
    ];
    this.benefitLightboxImage = images[this.activeBenefitIndex];
    this.showBenefitLightbox = true;
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  openGalleryLightbox(image: string): void {
    this.benefitLightboxImage = image;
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
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    this.animationContext = gsap.context(() => {
      const hero = gsap.timeline({ defaults: { ease: 'power3.out' } });
      hero
        .from('.ac-kicker', { opacity: 0, y: -12, duration: 0.45 })
        .from('.ac-title', { opacity: 0, y: 28, duration: 0.8 }, '-=0.2')
        .from('.ac-description, .ac-actions, .ac-proof', { opacity: 0, y: 14, stagger: 0.08, duration: 0.45 }, '-=0.45')
        .from('.ac-hero__visual', { opacity: 0, scale: 0.95, duration: 0.8 }, '-=0.65')
        .from('.ac-fact', { opacity: 0, y: 12, stagger: 0.07, duration: 0.4 }, '-=0.4');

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
    ScrollTrigger.refresh();
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
    this.stopPromoAutoplay();
    this.animationContext?.revert();
  }
}
