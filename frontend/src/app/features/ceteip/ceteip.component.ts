import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../core/components/navbar/navbar.component';
import { FooterComponent } from '../../core/components/footer/footer.component';

export interface Docente {
  nombre: string;
  especialidad: string;
  distintivo: string;
  cargoActual: string;
  colegiatura?: string;
  estado?: string;
  cita: string;
  imagen: string;
  formacion: string[];
  trayectoria: string[];
  certificaciones: string[];
  cursosDicta: string[];
  tags: string[];
}

export interface Capacitacion {
  titulo: string;
  icono: string;
  descripcion: string;
  modalidad: string;
}

export interface HeroSlide {
  badge: string;
  badgeIcon: string;
  tituloInicio: string;
  tituloDestacado: string;
  descripcion: string;
  imagen: string;
  alt: string;
  ctaText: string;
  whatsappCurso?: string;
  secondaryText: string;
  secondaryHref: string;
  secondaryIcon: string;
}

@Component({
  selector: 'app-ceteip',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent, FooterComponent],
  templateUrl: './ceteip.component.html',
  styleUrls: ['./ceteip.component.css']
})
export class CeteipComponent implements OnInit, OnDestroy {
  @ViewChild('modalBody') modalBody?: ElementRef<HTMLDivElement>;

  selectedDocente: Docente | null = null;
  selectedDocenteIndex = -1;

  currentSlide = 0;
  private isHeroHovered = false;
  private carouselTimer: ReturnType<typeof setInterval> | null = null;

  heroSlides: HeroSlide[] = [
    {
      badge: 'CETEIP • CAPACITACIONES EN FISIOTERAPIA',
      badgeIcon: 'school',
      tituloInicio: 'Tu nueva área de capacitación en ',
      tituloDestacado: 'fisioterapia',
      descripcion: 'Capacítate con cursos especializados, actualizados y orientados a la práctica clínica. Formación presencial y online de alto impacto con respaldo institucional y certificación profesional.',
      imagen: 'assets/insteip-ceteip_opt.webp',
      alt: 'CETEIP - Formación en Fisioterapia',
      ctaText: 'Consultar por WhatsApp',
      secondaryText: 'Conoce a nuestros Docentes',
      secondaryHref: '#docentes',
      secondaryIcon: 'groups'
    },
    {
      badge: 'TALLER ESPECIALIZADO • SÁBADO 12 DIC 2026',
      badgeIcon: 'event',
      tituloInicio: 'Abordaje de alteraciones del ',
      tituloDestacado: 'manguito rotador',
      descripcion: 'Fortalece tus conocimientos en evaluación, diagnóstico y tratamiento de las principales alteraciones del manguito rotador con enfoque teórico-práctico. Ponente: Lic. Lucila Torrejón Salazar.',
      imagen: 'assets/2ceteip.webp',
      alt: 'Taller de Fisioterapia: Abordaje de Alteraciones del Manguito Rotador',
      ctaText: 'Inscribirme por WhatsApp',
      whatsappCurso: 'Taller de Abordaje de Alteraciones del Manguito Rotador',
      secondaryText: 'Ver Áreas de Formación',
      secondaryHref: '#area-formacion',
      secondaryIcon: 'menu_book'
    },
    {
      badge: 'TALLER PRESENCIAL • INVERSIÓN S/ 90.00',
      badgeIcon: 'palette',
      tituloInicio: 'Taller de Anatomía Artística ',
      tituloDestacado: 'Body Paint',
      descripcion: 'Aprende la localización de las estructuras anatómicas y sus funciones de forma práctica, visual y sencilla. Horario: 3:00 p. m. a 6:00 p. m. con el Prof. Alexis Tuesta (Escuela de Bellas Artes).',
      imagen: 'assets/3ceteip.webp',
      alt: 'Taller de Anatomía Artística Body Paint',
      ctaText: 'Reservar Vacante',
      whatsappCurso: 'Taller de Anatomía Artística (Body Paint)',
      secondaryText: 'Ver Áreas de Formación',
      secondaryHref: '#area-formacion',
      secondaryIcon: 'menu_book'
    },
    {
      badge: 'TALLER DEPORTIVO • INVERSIÓN S/ 80.00',
      badgeIcon: 'sports_gymnastics',
      tituloInicio: 'Fisioterapia Deportiva en ',
      tituloDestacado: 'lesiones frecuentes',
      descripcion: 'Aprende a evaluar y abordar esguinces, desgarros musculares y estrategias de rehabilitación funcional basadas en evidencia científica. Dirigido a estudiantes de pregrado y egresados.',
      imagen: 'assets/4ceteip.webp',
      alt: 'Taller de Fisioterapia Deportiva: Evidencia y Práctica en Lesiones Más Frecuentes',
      ctaText: 'Inscribirme por WhatsApp',
      whatsappCurso: 'Taller de Fisioterapia Deportiva en Lesiones Más Frecuentes',
      secondaryText: 'Ver Áreas de Formación',
      secondaryHref: '#area-formacion',
      secondaryIcon: 'menu_book'
    }
  ];

  docentes: Docente[] = [
    {
      nombre: 'Lic. Lucila Torrejón Salazar',
      especialidad: 'Especialista en Terapias Manuales y Abordaje Musculoesquelético',
      distintivo: 'CEO DE CETEIP',
      cargoActual: 'CEO de CETEIP – Centro Especializado en Terapias Integrales Perú',
      cita: '«La articulación temporomandibular y el raquis cervical no pueden tratarse de forma aislada. La verdadera maestría clínica une la osteopatía con la evidencia científica.»',
      imagen: 'assets/docentes/lucila-torrejon.webp',
      formacion: [
        'Universidad Nacional Federico Villarreal (UNFV)',
        'Especialización en Maxilofacial – Universidad de Chile',
        'Especialización en Cabeza, Cuello y Columna – Universidad Andrés Bello, Chile',
        'Formación en Osteopatía – Escuela Osteopática de Lima',
        'Formación en Punción Seca'
      ],
      trayectoria: [
        'CEO de CETEIP – Centro Especializado en Terapias Integrales Perú',
        'Invitada especial por la Universidad Nacional Mayor de San Marcos (UNMSM) para capacitaciones a odontólogos de último año'
      ],
      certificaciones: [
        'Especialización en Maxilofacial – Universidad de Chile',
        'Especialización en Cabeza, Cuello y Columna – Universidad Andrés Bello, Chile',
        'Formación en Osteopatía – Escuela Osteopática de Lima',
        'Formación en Punción Seca'
      ],
      cursosDicta: [
        'Terapia Manual en Disfunción Maxilofacial y ATM',
        'Abordaje Integral de Cabeza, Cuello y Columna Vertebral',
        'Punción Seca y Razonamiento Clínico Musculoesquelético'
      ],
      tags: ['Terapia Manual ATM', 'Osteopatía', 'Punción Seca']
    },
    {
      nombre: 'Mg. Lic. Leticia Vásquez',
      especialidad: 'Fisioterapeuta en Neurorehabilitación Pediátrica, Terapia Física en Pediatría, Intervención Temprana, Niño Prematuro y de Alto Riesgo, Método NDT (NDTA), PediaSuit® y Taping Neurodinámico',
      distintivo: 'DOCENTE UNIVERSITARIA',
      cargoActual: 'Gerente General de Intensive Brain Therapy, centro de rehabilitación integral (desde 2020 hasta la actualidad)',
      estado: 'Colegiada y Habilitada',
      cita: '«La neuroplasticidad en la primera infancia es la ventana de mayor impacto terapéutico. Intervenir con rigor y sensibilidad transforma el futuro motor de cada niño.»',
      imagen: 'assets/docentes/leticia-vasquez.webp',
      formacion: [
        'Maestría en Docencia Universitaria y Gestión en Salud – Universidad Alas Peruanas',
        'Diplomado en madurez, evaluación e intervención terapéutica en el neonato prematuro y de alto riesgo – EDUK (Colombia, 2023–2024)',
        'Actualización en Neurorehabilitación Pediátrica (72 h) – Sociedad Española de Fisioterapia en Pediatría (2023)'
      ],
      trayectoria: [
        'Gerente General de Intensive Brain Therapy – Centro de rehabilitación integral (desde 2020 a la fecha)',
        'Docente universitaria desde 2013 (UAP, UPSJB, UPN, U. Norbert Wiener)',
        'Ponente en capacitación de Weefim y seminario de pie plano – Clínica San Juan de Dios',
        'Organizadora del seminario «Terapia Física en Pediatría» – Clínica San Juan de Dios'
      ],
      certificaciones: [
        'Curso certificado NDTA de Práctica Contemporánea del NDT (205 h, 20.5 CEUs) – Neuro-Developmental Treatment Association (2025–2026)',
        'Certificación Internacional en PediaSuit®, nivel básico y avanzado – Clínica San Juan de Dios (2018–2019)',
        'Certificación Internacional en Taping Neurodinámico (24 h) – Kinematic Taping / Total Therapy (2017)'
      ],
      cursosDicta: [
        'Neurorehabilitación Pediátrica e Intervención en el Neonato de Alto Riesgo',
        'Método NDT / Bobath Contemporáneo en Pediatría',
        'Taping Neurodinámico y Protocolo PediaSuit® en Pediatría'
      ],
      tags: ['Neurorehabilitación Pediátrica', 'Método NDT', 'PediaSuit®']
    },
    {
      nombre: 'Lic. César Tito Quispe',
      especialidad: 'Licenciado en Terapia Física y Rehabilitación · Fisioterapia Deportiva y Columna Vertebral',
      distintivo: '+12 AÑOS DE EXPERIENCIA',
      cargoActual: 'Fisioterapeuta y Subgerente del Centro de Fisioterapia Stabilizer, San Borja (2019–actualidad)',
      colegiatura: 'Colegiado y Habilitado – Colegio de Tecnólogos Médicos del Perú (Código CTMP 12100)',
      cita: '«En la alta competencia no hay espacio para la improvisación. La evaluación funcional rápida y la dosificación de carga son las claves para devolver al atleta al campo.»',
      imagen: 'assets/docentes/cesar-tito.webp',
      formacion: [
        'Licenciado en Terapia Física y Rehabilitación – Universidad Nacional Federico Villarreal (Egresado 2014)',
        'Colegiado y habilitado – Colegio de Tecnólogos Médicos del Perú (Código 12100)'
      ],
      trayectoria: [
        'Fisioterapeuta y subgerente del Centro de Fisioterapia Stabilizer, San Borja (2019–actualidad)',
        'Fisioterapeuta del primer equipo del Club Lito Vóley – Liga Superior Nacional masculina (2025)',
        'Fisioterapeuta del primer equipo del Club de Vóley Latino Amisa – Liga Superior Nacional femenina (2021–2022)',
        'Fisioterapeuta en el Instituto de Neurología, Neurocirugía y Rehabilitación – Columna y postcirugía (2016–2019)',
        'Fisioterapeuta de la división de menores del Club Alianza Lima – 7 a 18 años (2014–2017)'
      ],
      certificaciones: [
        'Experiencia de campo con deportistas de alto rendimiento: Fútbol de menores y Vóley de liga superior',
        'Liderazgo y gestión de equipos en alto rendimiento deportivo y rehabilitación musculoesquelética'
      ],
      cursosDicta: [
        'Fisioterapia y Readaptación en el Deportista de Alto Rendimiento',
        'Abordaje Terapéutico de Columna Vertebral y Paciente Postquirúrgico',
        'Criterios Clínicos para el Retorno Deportivo Seguro (Return-To-Play)'
      ],
      tags: ['Fisioterapia Deportiva', 'Columna Vertebral', 'Return-to-Play']
    },
    {
      nombre: 'Lic. Jonathan Jesús Francia Cuya',
      especialidad: 'Terapia Física y Rehabilitación · Kinesiología Musculoesquelética, Terapia Manual y Fisioterapia Deportiva',
      distintivo: 'HOSPITAL CENTRAL FAP',
      cargoActual: 'Profesional del Hospital Central de la Fuerza Aérea del Perú (FAP) y Director de KINEZIZ (desde 2016)',
      cita: '«La docencia universitaria y la práctica asistencial hospitalaria deben nutrirse mutuamente. Entender la kinesiología es entender cómo se sana el cuerpo a través del movimiento.»',
      imagen: 'assets/docentes/jonathan.webp',
      formacion: [
        'Licenciado en Tecnología Médica, Terapia Física y Rehabilitación – UNMSM',
        'Maestría culminada en Docencia Universitaria – UNMSM',
        'Diplomados internacionales en Kinesiología Musculoesquelética y Terapia Manual Ortopédica',
        'Especialización en neurorehabilitación, biomecánica, terapia manual y lesiones deportivas (Argentina y Chile)'
      ],
      trayectoria: [
        'Profesional del Hospital Central de la Fuerza Aérea del Perú (FAP) – Desde 2016',
        'Director de KINEZIZ, consultorio especializado en fisioterapia deportiva – Desde 2016',
        'Docente universitario y tutor de internos de Terapia Física y Rehabilitación',
        'Evaluación y rehabilitación de deportistas de alto rendimiento'
      ],
      certificaciones: [
        'Instructor certificado en SpiderTech Kinesiology Taping',
        'Diplomados internacionales en Kinesiología Musculoesquelética y Terapia Manual Ortopédica'
      ],
      cursosDicta: [
        'Kinesiología Musculoesquelética y Biomecánica del Movimiento',
        'Certificación en Vendaje Neuromuscular (SpiderTech Taping)',
        'Evaluación y Tratamiento Manual en Lesiones Deportivas Complejas'
      ],
      tags: ['Kinesiología Musculoesquelética', 'SpiderTech Taping', 'Biomecánica']
    },
    {
      nombre: 'T.F.R. Emanuel Cabanillas Bardales',
      especialidad: 'Acupuntura Clínica, Auriculoterapia China, Reflexología y Biomagnetismo Médico',
      distintivo: 'CEO ITIP & AUTOR',
      cargoActual: 'CEO del Instituto de Terapias Integrales del Perú (2018) & CEO de Medical Pre-Import (2017)',
      cita: '«Las terapias complementarias e integrativas abren caminos extraordinarios para aliviar el dolor cuando se fusionan con la anatomía y las herramientas digitales del siglo XXI.»',
      imagen: 'assets/docentes/emanuel-cabanillas.webp',
      formacion: [
        '2009: Carrera técnica de Terapia Física y Rehabilitación – Instituto San Pablo',
        '2012: Formación en Acupuntura (1 año) – Instituto Peruano del Deporte (IPD)',
        '2013: Formación en Auriculoterapia China (3 meses) – IPD',
        '2013: Formación en Reflexología (6 meses) – IPD',
        '2014: Formación en Biomagnetismo Médico – IPD',
        '2016: Incubadora de Negocios – Pontificia Universidad Católica del Perú (PUCP)',
        '2019: Negocios Internacionales (1 año) – Instituto Cámara de Comercio de Lima',
        '2022 – actualidad: Licenciatura en Terapia Física y Rehabilitación – UTP, en curso'
      ],
      trayectoria: [
        '2025: Autor del primer libro digital interactivo de acupuntura, «Las rutas del qi»',
        '2018: CEO del Instituto de Terapias Integrales del Perú (ITIP)',
        '2017: CEO de Medical Pre-Import'
      ],
      certificaciones: [
        'Formación en Acupuntura (1 año) y Auriculoterapia China (3 meses) – IPD',
        'Formación en Reflexología (6 meses) y Biomagnetismo Médico – IPD',
        'Autor de «Las rutas del qi» – Primer libro digital interactivo de acupuntura (2025)'
      ],
      cursosDicta: [
        'Acupuntura Clínica y Auriculoterapia Aplicada a la Terapia Física',
        'Biomagnetismo Médico y Reflexología en Rehabilitación',
        'Gestión y Emprendimiento en Centros de Terapia Física'
      ],
      tags: ['Acupuntura Clínica', 'Auriculoterapia', 'Biomagnetismo']
    }
  ];

  capacitaciones: Capacitacion[] = [
    {
      titulo: '1. Anatomía Palpatoria',
      icono: 'accessibility_new',
      descripcion: 'Reconocimiento y exploración de estructuras óseas, musculares, tendinosas y nerviosas aplicadas a la práctica clínica.',
      modalidad: 'Presencial / Práctico'
    },
    {
      titulo: '2. Fisioterapia en Dolor',
      icono: 'bolt',
      descripcion: 'Evaluación y abordaje del dolor mediante estrategias de modulación neuromuscular y agentes físicos.',
      modalidad: 'Presencial y Online'
    },
    {
      titulo: '3. Fisioterapia en Lesiones Deportivas',
      icono: 'directions_run',
      descripcion: 'Prevención, evaluación y tratamiento de lesiones deportivas, con estrategias de readaptación funcional.',
      modalidad: 'Presencial y Online'
    },
    {
      titulo: '4. Fisioterapia en Suelo Pélvico',
      icono: 'health_and_safety',
      descripcion: 'Evaluación funcional, biofeedback y técnicas de rehabilitación y reeducación del suelo pélvico.',
      modalidad: 'Presencial y Online'
    },
    {
      titulo: '5. Fisioterapia Oncológica',
      icono: 'medical_services',
      descripcion: 'Abordaje fisioterapéutico y recuperación funcional del paciente oncológico.',
      modalidad: 'Presencial y Online'
    },
    {
      titulo: '6. Fisioterapia Traumatológica',
      icono: 'personal_injury',
      descripcion: 'Evaluación y tratamiento de fracturas, luxaciones, lesiones articulares y alteraciones musculoesqueléticas.',
      modalidad: 'Presencial y Online'
    },
    {
      titulo: '7. Fisioterapia Neurológica',
      icono: 'psychology',
      descripcion: 'Neurorehabilitación, estrategias de neuroplasticidad, entrenamiento del equilibrio y recuperación motora.',
      modalidad: 'Presencial y Online'
    }
  ];

  openDocenteModal(docente: Docente): void {
    this.selectedDocenteIndex = this.docentes.indexOf(docente);
    this.selectedDocente = docente;
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeDocenteModal(): void {
    this.selectedDocente = null;
    this.selectedDocenteIndex = -1;
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  prevDocente(): void {
    if (!this.docentes.length) return;
    this.selectedDocenteIndex = (this.selectedDocenteIndex - 1 + this.docentes.length) % this.docentes.length;
    this.selectedDocente = this.docentes[this.selectedDocenteIndex];
    this.resetModalScroll();
  }

  nextDocente(): void {
    if (!this.docentes.length) return;
    this.selectedDocenteIndex = (this.selectedDocenteIndex + 1) % this.docentes.length;
    this.selectedDocente = this.docentes[this.selectedDocenteIndex];
    this.resetModalScroll();
  }

  private resetModalScroll(): void {
    if (this.modalBody?.nativeElement) {
      this.modalBody.nativeElement.scrollTop = 0;
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (!this.selectedDocente) return;
    if (event.key === 'Escape') {
      this.closeDocenteModal();
    } else if (event.key === 'ArrowRight') {
      this.nextDocente();
    } else if (event.key === 'ArrowLeft') {
      this.prevDocente();
    }
  }

  ngOnInit(): void {
    this.startCarousel();
  }

  onHeroMouseEnter(): void {
    this.isHeroHovered = true;
    this.stopCarousel();
  }

  onHeroMouseLeave(): void {
    this.isHeroHovered = false;
    this.startCarousel();
  }

  startCarousel(): void {
    this.stopCarousel();
    if (this.isHeroHovered) return;
    this.carouselTimer = setInterval(() => {
      if (!this.selectedDocente) {
        this.nextSlide();
      }
    }, 5500);
  }

  stopCarousel(): void {
    if (this.carouselTimer) {
      clearInterval(this.carouselTimer);
      this.carouselTimer = null;
    }
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.heroSlides.length;
  }

  prevSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + this.heroSlides.length) % this.heroSlides.length;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
    if (!this.isHeroHovered) {
      this.startCarousel();
    }
  }

  ngOnDestroy(): void {
    this.stopCarousel();
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  scrollToAreas(): void {
    this.closeDocenteModal();
    if (typeof document !== 'undefined') {
      const el = document.getElementById('area-formacion');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  getWhatsAppUrl(curso?: string): string {
    const base = 'https://wa.me/51930830427';
    if (curso) {
      const text = encodeURIComponent(`Hola, deseo más información sobre la capacitación de ${curso} en CETEIP.`);
      return `${base}?text=${text}`;
    }
    const text = encodeURIComponent('Hola, deseo más información sobre las capacitaciones de CETEIP');
    return `${base}?text=${text}`;
  }

  getCapacitacionWhatsAppUrl(cap: Capacitacion): string {
    const base = 'https://wa.me/51930830427';
    const nombreCurso = cap.titulo.replace(/^\d+\.\s*/, '');
    const text = encodeURIComponent(
      `Hola CETEIP 👋, estoy interesado(a) en la capacitación de *${nombreCurso}* (Modalidad: ${cap.modalidad}).\n\n¿Podrían brindarme información sobre próximas fechas, horarios, temario e inversión? ¡Gracias!`
    );
    return `${base}?text=${text}`;
  }

  getDocenteWhatsAppUrl(docente: Docente): string {
    const base = 'https://wa.me/51930830427';
    const text = encodeURIComponent(`Hola, deseo información sobre los cursos y capacitaciones dictados por ${docente.nombre} en CETEIP.`);
    return `${base}?text=${text}`;
  }
}
