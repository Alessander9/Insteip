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
  selector: 'app-moxibustion-ventosas-presencial',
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
  templateUrl: './moxibustion-ventosas-presencial.component.html',
  styleUrls: ['./moxibustion-ventosas-presencial.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class MoxibustionVentosasPresencialComponent implements AfterViewInit, OnDestroy {
  private animationContext?: gsap.Context;

  readonly course = {
    kicker: 'INSTEIP · Taller Presencial · Sede Lince',
    titlePrefix: 'Taller clínico de',
    titleHighlight: 'Moxibustión y Ventosas.',
    fullName: 'Taller Presencial de Moxibustión y Ventosaterapia',
    route: '/cursos/moxibustion-ventosas-presencial',
    heroDescription: 'Domina la <strong>moxibustión (terapia térmica tradicional)</strong> y la <strong>ventosaterapia (descompresión miofascial al vacío)</strong> para aliviar dolor, contracturas e inflamación con práctica real en camilla.',
    heroImage: 'assets/moxibustion-ventosas-hero.webp',
    duration: '1 o 2 Días',
    durationSub: 'Taller / Seminario',
    schedule: '10:00 a. m. a 4:00 p. m.',
    scheduleSub: 'Práctica en camilla',
    price: 130,
    priceSub: 'Insumos incluidos',
    sede: 'Sede Lince, Lima',
    sedeAddress: 'Jr. Julio C. Tello 438 · Lince'
  };

  readonly keyPillars = [
    { icon: 'local_fire_department', label: 'Termoterapia' },
    { icon: 'blur_circular', label: 'Ventosas' },
    { icon: 'physical_therapy', label: 'Miofascial' },
    { icon: 'verified', label: 'Camilla Real' }
  ];

  readonly syllabusData: SyllabusPhase[] = [
      {
        id: 'bloque1',
        tabLabel: '01 · Moxibustión Clínica',
        title: '1. Fundamentos y Técnicas de Moxibustión',
        description: 'Uso terapéutico de la artemisa, control térmico y seguridad clínica.',
        image: 'assets/curso_moxi_index.jpg',
        imageAlt: '1. Fundamentos y Técnicas de Moxibustión',
        specimenLabel: 'BLOQUE 01 // TERMOTERAPIA',
        items: [
          { number: '01', title: 'Bases de la Moxibustión', badge1: 'MTC', badge2: 'Calor', description: 'Propiedades de la artemisa, indicaciones en síndromes de frío/estancamiento y bioseguridad.' },
          { number: '02', title: 'Moxa en Puro y Caja de Moxa', badge1: 'Técnica', badge2: 'Práctica', description: 'Aplicación indirecta, picoteo, círculos y calentamiento regional seguro.' },
          { number: '03', title: 'Puntos Maestros con Moxa', badge1: 'Protocolo', badge2: 'Clínica', description: 'Estimulación de puntos clave para dolor lumbar, articular y fatiga.' }
        ]
      },
      {
        id: 'bloque2',
        tabLabel: '02 · Ventosaterapia',
        title: '2. Ventosaterapia y Descompresión Miofascial',
        description: 'Aplicación de ventosas neumáticas y de fuego para liberación tisular.',
        image: 'assets/curso_moxi_index.jpg',
        imageAlt: '2. Ventosaterapia y Descompresión Miofascial',
        specimenLabel: 'BLOQUE 02 // TERAPIA AL VACÍO',
        items: [
          { number: '01', title: 'Tipos de Ventosas y Succión', badge1: 'Instrumental', badge2: 'Seguridad', description: 'Dosificación de presión negativa, tiempos de permanencia y lectura de marcas.' },
          { number: '02', title: 'Ventosa Fija y Deslizante', badge1: 'Miofascial', badge2: 'Práctica', description: 'Técnicas de deslizamiento paravertebral y descompresión de puntos gatillo.' },
          { number: '03', title: 'Contraindicaciones y Cuidados', badge1: 'Criterio', badge2: 'Clínica', description: 'Zonas prohibidas, manejo de piel sensible y recomendaciones post-sesión.' }
        ]
      },
      {
        id: 'bloque3',
        tabLabel: '03 · Protocolos Combinados',
        title: '3. Integración Clínica en Dolor Musculoesquelético',
        description: 'Combinación estratégica de calor y vacío en casos reales.',
        image: 'assets/curso_moxi_index.jpg',
        imageAlt: '3. Integración Clínica en Dolor Musculoesquelético',
        specimenLabel: 'BLOQUE 03 // PRÁCTICA SUPERVISADA',
        items: [
          { number: '01', title: 'Cervicalgia y Dorsalgia', badge1: 'Columna', badge2: 'Alivio', description: 'Secuencia combinada de ventosa deslizante + moxa en trapecio y romboides.' },
          { number: '02', title: 'Lumbalgia y Ciatalgia', badge1: 'Deportivo', badge2: 'Clínica', description: 'Protocolo de descarga lumbar, glútea y cadena posterior.' },
          { number: '03', title: 'Práctica Integral en Camilla', badge1: 'Evaluación', badge2: 'Camilla', description: 'Ejecución guiada en parejas con supervisión docente personalizada.' }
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
      cuotasInfo: 'Presencial en Sede Lince · Materiales en clase · Certificado incluido',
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
