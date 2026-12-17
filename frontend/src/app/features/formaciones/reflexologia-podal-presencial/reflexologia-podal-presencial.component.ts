import { AfterViewInit, Component, ElementRef, OnDestroy, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../../core/components/navbar/navbar.component';
import { FooterComponent } from '../../../core/components/footer/footer.component';
import { CourseSyllabusComponent, SyllabusPhase } from '../../../shared/components/course-syllabus/course-syllabus.component';
import { DocenteSectionComponent, DocenteData } from '../../../shared/components/docente-section/docente-section.component';
import { CourseCtaComponent, CourseCtaData } from '../../../shared/components/course-cta/course-cta.component';
import { CourseHeroQuickcardComponent } from '../../../shared/components/course-hero-quickcard/course-hero-quickcard.component';
import { CourseCommunityFguComponent } from '../../../shared/components/course-community-fgu/course-community-fgu.component';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-reflexologia-podal-presencial',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    FooterComponent,
    CourseSyllabusComponent,
    DocenteSectionComponent,
    CourseCtaComponent,
    CourseHeroQuickcardComponent,
    CourseCommunityFguComponent
  ],
  templateUrl: './reflexologia-podal-presencial.component.html',
  styleUrls: ['./reflexologia-podal-presencial.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class ReflexologiaPodalPresencialComponent implements AfterViewInit, OnDestroy {
  private animationContext?: gsap.Context;

  readonly course = {
    kicker: 'INSTEIP · Taller Presencial · Sede Lince',
    titlePrefix: 'Taller práctico de',
    titleHighlight: 'Reflexología Podal.',
    fullName: 'Taller Presencial de Reflexología Podal',
    route: '/cursos/reflexologia-podal-presencial',
    heroDescription: 'Aprende a ubicar <strong>puntos reflejos en los pies</strong>, aplicar técnicas de masaje terapéutico y estructurar protocolos para estrés, digestión y dolor con práctica 100% vivencial en Sede Lince.',
    heroImage: 'assets/reflexologia_img_curso.jpg',
    duration: '1 Día Completo',
    durationSub: 'Taller Full Day',
    schedule: '10:00 a. m. a 4:00 p. m.',
    scheduleSub: 'Práctica guiada',
    price: 130,
    priceSub: 'Reserva con S/ 30',
    sede: 'Sede Lince, Lima',
    sedeAddress: 'Jr. Julio C. Tello 438 · Lince'
  };

  readonly keyPillars = [
    { icon: 'spa', label: 'Mapas Reflejos' },
    { icon: 'touch_app', label: 'Presión Manual' },
    { icon: 'healing', label: 'Protocolos' },
    { icon: 'verified', label: 'Práctica Real' }
  ];

  readonly syllabusData: SyllabusPhase[] = [
      {
        id: 'bloque1',
        tabLabel: '01 · Cartografía Podal',
        title: '1. Fundamentos y Cartografía Podal',
        description: 'Anatomía refleja del pie, correspondencia orgánica y preparación del paciente.',
        image: 'assets/reflexologia_img_curso.jpg',
        imageAlt: '1. Fundamentos y Cartografía Podal',
        specimenLabel: 'BLOQUE 01 // MAPAS REFLEJOS',
        items: [
          { number: '01', title: 'Principios de Reflexología Podal', badge1: 'Base', badge2: 'Anatomía', description: 'Historia, mecanismos neuroreflejos, indicaciones y contraindicaciones clínicas.' },
          { number: '02', title: 'Zonas Reflejas y Sistemas', badge1: 'Cartografía', badge2: 'Práctica', description: 'Ubicación exacta de columna, sistema digestivo, respiratorio, urinario y nervioso.' },
          { number: '03', title: 'Evaluación Visual y Palpatoria', badge1: 'Diagnóstico', badge2: 'Clínica', description: 'Detección de áreas sensibles, tensión tisular y lectura previa a la sesión.' }
        ]
      },
      {
        id: 'bloque2',
        tabLabel: '02 · Técnicas Manuales',
        title: '2. Técnicas de Estimulación y Maniobras',
        description: 'Secuencias manuales de apertura, presión dirigida y regulación del tono.',
        image: 'assets/reflexologia_img_curso.jpg',
        imageAlt: '2. Técnicas de Estimulación y Maniobras',
        specimenLabel: 'BLOQUE 02 // TÉCNICAS EN CAMILLA',
        items: [
          { number: '01', title: 'Maniobras de Apertura y Relajación', badge1: 'Técnica', badge2: 'Manual', description: 'Preparación articular del tobillo y pie para optimizar la respuesta refleja.' },
          { number: '02', title: 'Caminata del Pulgar y Presión', badge1: 'Precisión', badge2: 'Práctica', description: 'Control de profundidad, ritmo y ergonomía del terapeuta durante la sesión.' },
          { number: '03', title: 'Estimulación de Puntos Clave', badge1: 'Regulación', badge2: 'Clínica', description: 'Abordaje de plexo solar, eje hipotálamo-hipófisis y cadena vertebral.' }
        ]
      },
      {
        id: 'bloque3',
        tabLabel: '03 · Protocolos Clínicos',
        title: '3. Protocolos Aplicados en Consulta',
        description: 'Integración de secuencias completas para motivos de consulta frecuentes.',
        image: 'assets/reflexologia_img_curso.jpg',
        imageAlt: '3. Protocolos Aplicados en Consulta',
        specimenLabel: 'BLOQUE 03 // PROTOCOLOS PRÁCTICOS',
        items: [
          { number: '01', title: 'Protocolo Anti-Estrés y Sueño', badge1: 'Bienestar', badge2: 'Sistema Nervioso', description: 'Secuencia reguladora para ansiedad, insomnio y fatiga crónica.' },
          { number: '02', title: 'Protocolo Digestivo y Dolor', badge1: 'Clínica', badge2: 'Alivio', description: 'Abordaje reflejo para malestares digestivos, cefaleas y sobrecarga muscular.' },
          { number: '03', title: 'Práctica Supervisada y Cierre', badge1: 'Camilla', badge2: 'Evaluación', description: 'Ejecución completa en parejas con retroalimentación docente directa.' }
        ]
      }
  ];

  readonly docenteData: DocenteData = {
    nombre: 'Plana Docente Especializada INSTEIP',
    cargo: 'Especialistas en Terapias Integrales y Práctica Clínica · Sede Lince',
    biografia: 'Equipo docente liderado por <strong>Emanuel Cabanillas Bardales</strong> y especialistas con amplia experiencia clínica en Medicina Tradicional China, terapias manuales y rehabilitación integral. Clases presenciales en grupos reducidos con supervisión personalizada en camilla.',
    fotoUrl: 'assets/docentes/emanuel-cabanillas.webp',
    kicker: 'PLANA DOCENTE DEL TALLER',
    especialidades: [
      { icon: 'school', label: 'Docentes Clínicos' },
      { icon: 'location_on', label: 'Sede Lince · Lima' },
      { icon: 'verified', label: 'Práctica Supervisada' }
    ]
  };

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  get whatsappLink(): string {
    return `https://wa.me/51930830427?text=${encodeURIComponent(`Hola INSTEIP, deseo información e inscripción para el ${this.course.fullName}.`)}`;
  }

  get ctaData(): CourseCtaData {
    return {
      precio: this.course.price,
      tipoPago: 'Pago Único',
      cuotasInfo: 'Taller Presencial Full Day · Sede Lince · Certificado incluido',
      plazasDisponibles: 12,
      whatsappLink: this.whatsappLink,
      email: 'ecabanillasbardales@gmail.com',
      beneficios: [
        this.course.fullName,
        'Modalidad 100% Presencial con práctica real en camilla',
        'Sede Lince, Lima (Jr. Julio C. Tello 438)',
        'Guía de estudio y materiales de práctica en clase',
        'Grupos reducidos con seguimiento docente personalizado',
        'Certificado oficial INSTEIP al finalizar el taller'
      ],
      headlineHtml: `¡Reserva tu vacante en el ${this.course.fullName}!`,
      description: 'Aprende con metodología 100% práctica en grupos reducidos en nuestra Sede Lince y potencia tu desempeño profesional.',
      faqs: [
        { icon: 'location_on', pregunta: '¿Dónde se dictan las clases?', respuesta: 'En nuestra sede presencial de Lince, Lima (Jr. Julio C. Tello 438).' },
        { icon: 'school', pregunta: '¿Necesito experiencia previa?', respuesta: 'No es obligatoria; te guiamos paso a paso desde los fundamentos hasta la práctica en camilla.' },
        { icon: 'verified', pregunta: '¿Incluye certificado?', respuesta: 'Sí, al completar el taller recibes tu certificado oficial emitido por INSTEIP.' },
        { icon: 'payments', pregunta: '¿Cómo separo mi cupo?', respuesta: 'Puedes reservar por WhatsApp al 930 830 427 mediante Yape o transferencia BCP.' }
      ],
      trustText: 'Pago seguro · Sede Presencial Lince · Respaldo Institucional INSTEIP · Certificado incluido'
    };
  }

  ngAfterViewInit(): void {
    gsap.registerPlugin(ScrollTrigger);
    this.animationContext = gsap.context(() => {
      gsap.from('.ac-kicker', { opacity: 0, y: 14, duration: 0.45, ease: 'power3.out' });
      gsap.from('.ac-title', { opacity: 0, y: 28, duration: 0.65, delay: 0.08, ease: 'power3.out' });
      gsap.from('.ac-description, .ac-actions, .ac-proof', { opacity: 0, y: 18, duration: 0.55, delay: 0.18, stagger: 0.08, ease: 'power3.out' });
      gsap.from('.ac-hero__visual', { opacity: 0, scale: 0.94, duration: 0.75, delay: 0.2, ease: 'power3.out' });
      gsap.from('.ac-fact', { opacity: 0, y: 20, duration: 0.48, delay: 0.4, stagger: 0.06, ease: 'power3.out' });
      window.setTimeout(() => {
        gsap.set('[data-reveal]', { autoAlpha: 1, y: 0, clearProps: 'visibility,opacity,transform' });
      }, 800);
    }, this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }
}
