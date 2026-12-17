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
  selector: 'app-stretching-terapeutico-presencial',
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
  templateUrl: './stretching-terapeutico-presencial.component.html',
  styleUrls: ['./stretching-terapeutico-presencial.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class StretchingTerapeticoPresencialComponent implements AfterViewInit, OnDestroy {
  private animationContext?: gsap.Context;

  readonly course = {
    kicker: 'INSTEIP · Taller Presencial · Sede Lince',
    titlePrefix: 'Taller práctico de',
    titleHighlight: 'Stretching Terapéutico.',
    fullName: 'Taller Presencial de Stretching Terapéutico',
    route: '/cursos/stretching-terapeutico-presencial',
    heroDescription: 'Domina técnicas de <strong>estiramiento terapéutico asistido, movilidad articular y cadenas musculares</strong> para descargar tensión, prevenir lesiones y optimizar el rendimiento físico de tus pacientes.',
    heroImage: 'assets/img_curso_stretching_online.jpg',
    duration: '1 Día Completo',
    durationSub: 'Taller Full Day',
    schedule: '10:00 a. m. a 4:00 p. m.',
    scheduleSub: '100% práctico',
    price: 130,
    priceSub: 'Reserva con S/ 30',
    sede: 'Sede Lince, Lima',
    sedeAddress: 'Jr. Julio C. Tello 438 · Lince'
  };

  readonly keyPillars = [
    { icon: 'accessibility_new', label: 'Movilidad' },
    { icon: 'fitness_center', label: 'Cadenas' },
    { icon: 'physical_therapy', label: 'FNP / Asistido' },
    { icon: 'verified', label: 'Práctica Real' }
  ];

  readonly syllabusData: SyllabusPhase[] = [
      {
        id: 'bloque1',
        tabLabel: '01 · Biomecánica',
        title: '1. Fisiología del Estiramiento y Evaluación',
        description: 'Bases neurofisiológicas del reflejo miotático, flexibilidad y movilidad.',
        image: 'assets/img_curso_stretching_online.jpg',
        imageAlt: '1. Fisiología del Estiramiento y Evaluación',
        specimenLabel: 'BLOQUE 01 // FUNDAMENTOS',
        items: [
          { number: '01', title: 'Neurofisiología del Músculo', badge1: 'Base', badge2: 'Biomecánica', description: 'Huso neuromuscular, órgano tendinoso de Golgi e inhibición autogénica.' },
          { number: '02', title: 'Test de Acortamientos', badge1: 'Evaluación', badge2: 'Práctica', description: 'Pruebas funcionales para isquiotibiales, psoas, piramidal, pectoral y cadena posterior.' },
          { number: '03', title: 'Dosificación y Seguridad', badge1: 'Criterio', badge2: 'Clínica', description: 'Tiempos, intensidad, respiración y contraindicaciones en dolor agudo.' }
        ]
      },
      {
        id: 'bloque2',
        tabLabel: '02 · Técnicas Asistidas',
        title: '2. Stretching Pasivo, Activo y FNP',
        description: 'Aplicación práctica en camilla de técnicas manuales de elongación.',
        image: 'assets/img_curso_stretching_online.jpg',
        imageAlt: '2. Stretching Pasivo, Activo y FNP',
        specimenLabel: 'BLOQUE 02 // TÉCNICAS EN CAMILLA',
        items: [
          { number: '01', title: 'Stretching Pasivo Analítico', badge1: 'Manual', badge2: 'Práctica', description: 'Tomas ergonómicas y palancas seguras para miembro superior e inferior.' },
          { number: '02', title: 'Técnicas FNP (Contracción-Relajación)', badge1: 'Avanzado', badge2: 'Fisioterapia', description: 'Uso de contracciones isométricas submáximas para ganar rango articular.' },
          { number: '03', title: 'Estiramiento Global de Cadenas', badge1: 'Postural', badge2: 'Movilidad', description: 'Integración de cadena posterior, anterior y cruzadas en descarga.' }
        ]
      },
      {
        id: 'bloque3',
        tabLabel: '03 · Protocolos Aplicados',
        title: '3. Rutinas Clínicas y Deportivas',
        description: 'Diseño de sesiones según perfil del paciente: oficina, dolor lumbar o deporte.',
        image: 'assets/img_curso_stretching_online.jpg',
        imageAlt: '3. Rutinas Clínicas y Deportivas',
        specimenLabel: 'BLOQUE 03 // APLICACIÓN CLÍNICA',
        items: [
          { number: '01', title: 'Descarga Cervical y Hombros', badge1: 'Postura', badge2: 'Alivio', description: 'Secuencia terapéutica para rigidez escapular y síndrome cruzado superior.' },
          { number: '02', title: 'Movilidad de Cadera y Lumbar', badge1: 'Columna', badge2: 'Deporte', description: 'Protocolo de liberación de flexores de cadera, glúteos e isquios.' },
          { number: '03', title: 'Práctica Supervisada Completa', badge1: 'Camilla', badge2: 'Evaluación', description: 'Ejecución en parejas con corrección de postura y palancas del terapeuta.' }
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
      cuotasInfo: 'Presencial Sede Lince · Guías de práctica · Certificado incluido',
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
