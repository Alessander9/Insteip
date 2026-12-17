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
  selector: 'app-acupuntura-estetica-presencial',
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
  templateUrl: './acupuntura-estetica-presencial.component.html',
  styleUrls: ['./acupuntura-estetica-presencial.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class AcupunturaEsteticaPresencialComponent implements AfterViewInit, OnDestroy {
  private animationContext?: gsap.Context;

  readonly course = {
    kicker: 'INSTEIP · Taller Presencial · Sede Lince',
    titlePrefix: 'Taller práctico de',
    titleHighlight: 'Acupuntura Estética.',
    fullName: 'Taller Presencial de Acupuntura Estética Facial',
    route: '/cursos/acupuntura-estetica-presencial',
    heroDescription: 'Rejuvenece de forma natural armonizando <strong>belleza, bioenergética y técnicas orientales faciales</strong>. Aprende a estimular colágeno, mejorar luminosidad y tonificar el rostro de manera no invasiva.',
    heroImage: 'assets/acupuntura_estetica_virtual.jpg',
    duration: '1 Día Completo',
    durationSub: 'Taller Full Day',
    schedule: '10:00 a. m. a 4:00 p. m.',
    scheduleSub: 'Insumos incluidos',
    price: 130,
    priceSub: 'Reserva con S/ 30',
    sede: 'Sede Lince, Lima',
    sedeAddress: 'Jr. Julio C. Tello 438 · Lince'
  };

  readonly keyPillars = [
    { icon: 'face_retouching_natural', label: 'Lifting Natural' },
    { icon: 'medical_services', label: 'Microagujas' },
    { icon: 'spa', label: 'Gua Sha' },
    { icon: 'verified', label: 'Camilla Real' }
  ];

  readonly syllabusData: SyllabusPhase[] = [
      {
        id: 'bloque1',
        tabLabel: '01 · Anatomía Facial',
        title: '1. Anatomía Estética y Bioseguridad Facial',
        description: 'Estructura cutánea, musculatura facial y normas estrictas de asepsia.',
        image: 'assets/acupuntura_estetica_virtual.jpg',
        imageAlt: '1. Anatomía Estética y Bioseguridad Facial',
        specimenLabel: 'BLOQUE 01 // FUNDAMENTOS FACIALES',
        items: [
          { number: '01', title: 'Anatomía Muscular y Vascular', badge1: 'Anatomía', badge2: 'Seguridad', description: 'Reconocimiento de zonas de riesgo, líneas de expresión y puntos de anclaje.' },
          { number: '02', title: 'Bioseguridad y Material Estético', badge1: 'Protocolo', badge2: 'Higiene', description: 'Selección de agujas intradérmicas finas, asepsia y prevención de hematomas.' },
          { number: '03', title: 'Diagnóstico Facial Energético', badge1: 'MTC', badge2: 'Evaluación', description: 'Evaluación de tono, flacidez, hidratación y necesidades por biotipo.' }
        ]
      },
      {
        id: 'bloque2',
        tabLabel: '02 · Técnicas de Lifting',
        title: '2. Punción Estética, Mini Ventosas y Gua Sha',
        description: 'Estímulo natural de colágeno, elastina y microcirculación facial.',
        image: 'assets/acupuntura_estetica_virtual.jpg',
        imageAlt: '2. Punción Estética, Mini Ventosas y Gua Sha',
        specimenLabel: 'BLOQUE 02 // TÉCNICAS EN CAMILLA',
        items: [
          { number: '01', title: 'Técnica de Microagujas Faciales', badge1: 'Colágeno', badge2: 'Práctica', description: 'Inserción superficial indolora para líneas de expresión y óvalo facial.' },
          { number: '02', title: 'Mini Ventosas Faciales y Gua Sha', badge1: 'Drenaje', badge2: 'Lifting', description: 'Descompresión suave, drenaje linfático y modelado del contorno.' },
          { number: '03', title: 'Masaje Tensor Bioenergético', badge1: 'Manual', badge2: 'Luminosidad', description: 'Maniobras ascendentes para tonificar pómulos, frente y cuello.' }
        ]
      },
      {
        id: 'bloque3',
        tabLabel: '03 · Protocolos Completos',
        title: '3. Sesiones Integrales y Práctica Supervisada',
        description: 'Estructuración de tratamientos por sesiones y recomendaciones al paciente.',
        image: 'assets/acupuntura_estetica_virtual.jpg',
        imageAlt: '3. Sesiones Integrales y Práctica Supervisada',
        specimenLabel: 'BLOQUE 03 // PRÁCTICA REAL',
        items: [
          { number: '01', title: 'Protocolo Rejuvenecimiento Global', badge1: 'Anti-Age', badge2: 'Clínica', description: 'Secuencia completa paso a paso de 60 minutos en consulta estética.' },
          { number: '02', title: 'Bolsas, Ojeras y Surco Nasogeniano', badge1: 'Localizado', badge2: 'Estética', description: 'Abordaje específico de zonas de mayor demanda en cabina.' },
          { number: '03', title: 'Práctica Guiada en Camilla', badge1: 'Evaluación', badge2: 'Supervisada', description: 'Aplicación supervisada con insumos incluidos y feedback personalizado.' }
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
      cuotasInfo: 'Presencial Sede Lince · Agujas y ventosas incluidas · Certificado incluido',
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
