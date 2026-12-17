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
  selector: 'app-paralisis-facial-presencial',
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
  templateUrl: './paralisis-facial-presencial.component.html',
  styleUrls: ['./paralisis-facial-presencial.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class ParalisisFacialPresencialComponent implements AfterViewInit, OnDestroy {
  private animationContext?: gsap.Context;

  readonly course = {
    kicker: 'INSTEIP · Taller Especializado · Sede Lince',
    titlePrefix: 'Abordaje clínico de la',
    titleHighlight: 'Parálisis Facial.',
    fullName: 'Taller Presencial de Parálisis Facial con Acupuntura y Fisioterapia',
    route: '/cursos/paralisis-facial-presencial',
    heroDescription: 'Integra <strong>acupuntura facial, auriculoterapia y fisioterapia neuromuscular</strong> en el abordaje práctico de la parálisis facial periférica, con evaluación por fases y protocolos seguros.',
    heroImage: 'assets/paralisis_facial_img_curso.jpg',
    duration: '1 Día Completo',
    durationSub: 'Taller Full Day',
    schedule: '10:00 a. m. a 4:00 p. m.',
    scheduleSub: 'Teoría + Práctica',
    price: 150,
    priceSub: 'Materiales incluidos',
    sede: 'Sede Lince, Lima',
    sedeAddress: 'Jr. Julio C. Tello 438 · Lince'
  };

  readonly keyPillars = [
    { icon: 'neurology', label: 'Nervio Facial' },
    { icon: 'medical_services', label: 'Acupuntura' },
    { icon: 'physical_therapy', label: 'Reeducación' },
    { icon: 'verified', label: 'Casos Reales' }
  ];

  readonly syllabusData: SyllabusPhase[] = [
      {
        id: 'bloque1',
        tabLabel: '01 · Evaluación Facial',
        title: '1. Anatomía del VII Par y Evaluación Clínica',
        description: 'Diferenciación entre parálisis central y periférica y escalas de valoración.',
        image: 'assets/paralisis_facial_img_curso.jpg',
        imageAlt: '1. Anatomía del VII Par y Evaluación Clínica',
        specimenLabel: 'BLOQUE 01 // DIAGNÓSTICO CLÍNICO',
        items: [
          { number: '01', title: 'Recorrido del Nervio Facial', badge1: 'Anatomía', badge2: 'Base', description: 'Ramas motoras, musculatura mímica y fisiopatología de la parálisis de Bell.' },
          { number: '02', title: 'Escala House-Brackmann', badge1: 'Evaluación', badge2: 'Clínica', description: 'Clasificación por grados, pronóstico y detección de banderas rojas.' },
          { number: '03', title: 'Fases Evolutivas', badge1: 'Criterio', badge2: 'Seguridad', description: 'Cómo adaptar el tratamiento en fase aguda, subaguda y secuelas/sincinesias.' }
        ]
      },
      {
        id: 'bloque2',
        tabLabel: '02 · Acupuntura y Auriculo',
        title: '2. Protocolo de Acupuntura y Auriculoterapia',
        description: 'Selección de puntos locales, distales y soporte emocional.',
        image: 'assets/paralisis_facial_img_curso.jpg',
        imageAlt: '2. Protocolo de Acupuntura y Auriculoterapia',
        specimenLabel: 'BLOQUE 02 // MEDICINA INTEGRATIVA',
        items: [
          { number: '01', title: 'Puntos Faciales Específicos', badge1: 'Acupuntura', badge2: 'Práctica', description: 'Localización segura, profundidad y dirección de punción en musculatura facial.' },
          { number: '02', title: 'Auriculoterapia Complementaria', badge1: 'Reflejo', badge2: 'Equilibrio', description: 'Puntos auriculares para modulación del dolor, estrés y tono muscular.' },
          { number: '03', title: 'Prevención de Sincinesias', badge1: 'Seguridad', badge2: 'Clínica', description: 'Errores comunes de sobreestimulación y criterios de dosificación.' }
        ]
      },
      {
        id: 'bloque3',
        tabLabel: '03 · Fisioterapia Facial',
        title: '3. Reeducación Neuromuscular y Masaje Facial',
        description: 'Ejercicios activos asistidos y terapia manual facial en camilla.',
        image: 'assets/paralisis_facial_img_curso.jpg',
        imageAlt: '3. Reeducación Neuromuscular y Masaje Facial',
        specimenLabel: 'BLOQUE 03 // REHABILITACIÓN',
        items: [
          { number: '01', title: 'Masaje Neuromuscular Facial', badge1: 'Manual', badge2: 'Práctica', description: 'Maniobras suaves para mejorar trofismo, simetría y drenaje.' },
          { number: '02', title: 'Reeducación Frente al Espejo', badge1: 'Control Motor', badge2: 'Ejercicios', description: 'Progresión analítica por grupos musculares sin generar compensaciones.' },
          { number: '03', title: 'Plan Domiciliario y Casos', badge1: 'Seguimiento', badge2: 'Clínica', description: 'Guía de ejercicios para el paciente y análisis de casos clínicos reales.' }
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
      cuotasInfo: 'Presencial Sede Lince · Enfoque integrativo · Certificado incluido',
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
