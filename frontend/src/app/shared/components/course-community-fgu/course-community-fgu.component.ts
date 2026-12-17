import { Component, ElementRef, Input, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface PromoCourseItem {
  title: string;
  duration: string;
  price: string;
  description: string;
  image: string;
  link: string;
}

@Component({
  selector: 'app-course-community-fgu',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './course-community-fgu.component.html'
})
export class CourseCommunityFguComponent implements OnDestroy {
  @ViewChild('coursesTrack') coursesTrack?: ElementRef<HTMLDivElement>;

  @Input() modality: 'online' | 'presencial' = 'online';
  @Input() currentRoute = '';
  @Input() whatsappLink = 'https://wa.me/51930830427?text=Hola%20INSTEIP%2C%20deseo%20informaci%C3%B3n%20sobre%20la%20certificaci%C3%B3n%20internacional%20con%20Florida%20Global%20University.';

  showLightbox = false;
  lightboxImage = '';

  readonly socialLinks = [
    {
      id: 'facebook',
      name: 'Facebook',
      handle: '/insteip',
      url: 'https://www.facebook.com/insteip',
      colorClass: 'bg-[#1877F2]'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@institutodeterapias',
      url: 'https://www.instagram.com/institutodeterapias/?hl=es%20insteip',
      colorClass: 'bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af]'
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      handle: '@terapias.integrales',
      url: 'https://www.tiktok.com/@terapias.integrales',
      colorClass: 'bg-slate-900'
    },
    {
      id: 'youtube',
      name: 'YouTube',
      handle: 'INSTEIP Perú',
      url: 'https://www.youtube.com/@insteipperucursosterapiasc4318',
      colorClass: 'bg-[#FF0000]'
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      handle: '+51 930 830 427',
      url: 'https://wa.me/51930830427?text=Hola%20INSTEIP%2C%20deseo%20informaci%C3%B3n%20sobre%20sus%20cursos%20y%20talleres.',
      colorClass: 'bg-[#25D366]'
    }
  ];

  private readonly onlineCourses: PromoCourseItem[] = [
    {
      title: 'Taller de Rehabilitación Deportiva en el Fútbol',
      duration: '3 módulos · Online',
      price: 'Consultar',
      description: 'Prevención, evaluación funcional, protocolos PEACE & LOVE, Askling y retorno seguro al juego.',
      image: 'assets/rehabilitacion-deportiva-futbol-card.webp',
      link: '/cursos/rehabilitacion-deportiva-futbol'
    },
    {
      title: 'Taller de Alteraciones en el Manguito Rotador',
      duration: 'Sáb 12 Dic · 3:00 p. m.',
      price: 'S/ 90',
      description: 'Evaluación, diagnóstico diferencial y tratamiento del hombro con la Lic. Lucila Torrejón.',
      image: 'assets/manguito-rotador-card.webp',
      link: '/cursos/alteraciones-manguito-rotador'
    },
    {
      title: 'Jornada Especial en Técnicas de Abordaje en Fisioterapia',
      duration: '12 h · 4 módulos',
      price: '$ 100 USD',
      description: 'Terapia deportiva, anatomía palpatoria, terapia manual y ejercicios terapéuticos.',
      image: 'assets/Jornada1.webp',
      link: '/cursos/jornada-especial-tecnicas-abordaje-fisioterapia'
    },
    {
      title: 'Técnicas Integrativas de Medicina Tradicional China',
      duration: '1 mes · 15 h',
      price: '$ 100 USD',
      description: 'Acupuntura, moxibustión, ventosaterapia y reflexología con temario PDF descargable.',
      image: 'assets/Tecnica1.webp',
      link: '/cursos/tecnicas-integrativas-medicina-tradicional-china'
    },
    {
      title: 'Acupuntura China (Online)',
      duration: 'Acceso virtual',
      price: 'S/ 180/mes',
      description: 'Formación profesional en medicina tradicional china con acceso virtual y certificación.',
      image: 'assets/acupuntura_china_virtual.jpg',
      link: '/cursos/acupuntura-china'
    },
    {
      title: 'Auriculoterapia (Online)',
      duration: 'Acceso virtual',
      price: 'S/ 150/mes',
      description: 'Diagnóstico, mapeo y estímulo terapéutico del pabellón auricular desde cero.',
      image: 'assets/auriculoterapia_online.jpg',
      link: '/cursos/auriculoterapia'
    },
    {
      title: 'Masaje Terapéutico (Online)',
      duration: 'Acceso virtual',
      price: 'S/ 160/mes',
      description: 'Técnicas manuales y protocolos clínicos orientados al bienestar físico.',
      image: 'assets/masaje_terapeutico_virtual.jpg',
      link: '/cursos/masaje-terapeutico'
    },
    {
      title: 'Electroacupuntura Clínica (Online)',
      duration: '8 horas · Grabado',
      price: 'S/ 180',
      description: 'Teoría aplicada a la práctica con casos reales junto al Lic. Lázaro Regalado.',
      image: 'assets/electroAcupuntura_IMG/foto_electro.jpg',
      link: '/cursos/electroacupuntura'
    }
  ];

  private readonly presencialCourses: PromoCourseItem[] = [
    {
      title: 'Digitopresión Mecánica Presencial',
      duration: '2 meses · Sede Lince',
      price: 'S/ 260/mes',
      description: 'Técnicas de presión digital terapéutica para contracturas, puntos gatillo y dolor musculoesquelético.',
      image: 'assets/digitopresion_presencial.jpg',
      link: '/cursos/digitopresion-presencial'
    },
    {
      title: 'Auriculoterapia Presencial',
      duration: '2 meses · Sede Lince',
      price: 'S/ 260/mes',
      description: 'Diagnóstico y estimulación del pabellón auricular con técnicas orientales y occidentales.',
      image: 'assets/curso_auriculoterapia_presencial.jpg',
      link: '/cursos/auriculoterapia-presencial'
    },
    {
      title: 'Acupuntura China (12 meses)',
      duration: '12 meses · Sede Lince',
      price: 'S/ 270/mes',
      description: 'Formación presencial completa en medicina tradicional china, moxibustión y microsistemas.',
      image: 'assets/acupuntura_china_presencial.jpg',
      link: '/cursos/acupuntura-presencial'
    },
    {
      title: 'Moxibustión y Ventosas',
      duration: 'Presencial · Práctica real',
      price: 'S/ 130',
      description: 'Terapias térmicas y miofasciales tradicionales aplicadas en camilla supervisada.',
      image: 'assets/moxibustion-ventosas-card.webp',
      link: '/cursos/moxibustion-ventosas-presencial'
    },
    {
      title: 'Reflexología Podal Presencial',
      duration: 'Presencial · Sede Lince',
      price: 'S/ 130',
      description: 'Mapas reflejos podales y protocolos clínicos de estimulación manual integral.',
      image: 'assets/reflexologia-card.webp',
      link: '/cursos/reflexologia-podal-presencial'
    },
    {
      title: 'Acupuntura Estética Presencial',
      duration: 'Full Day · Sede Lince',
      price: 'S/ 130',
      description: 'Rejuvenecimiento facial no invasivo, microagujas estéticas y protocolos de colágeno.',
      image: 'assets/acupuntura_estetica_virtual.jpg',
      link: '/cursos/acupuntura-estetica-presencial'
    },
    {
      title: 'Parálisis Facial Presencial',
      duration: 'Presencial · Sede Lince',
      price: 'S/ 150',
      description: 'Abordaje integral de parálisis facial con acupuntura y terapia manual clínica.',
      image: 'assets/paralisis_virtual.jpg',
      link: '/cursos/paralisis-facial-presencial'
    },
    {
      title: 'Stretching Terapéutico Presencial',
      duration: 'Presencial · Sede Lince',
      price: 'S/ 130',
      description: 'Movilidad articular, cadenas musculares y elongación asistida en camilla.',
      image: 'assets/stretching_online.jpg',
      link: '/cursos/stretching-terapeutico-presencial'
    }
  ];

  get promoCourses(): PromoCourseItem[] {
    const list = this.modality === 'presencial' ? this.presencialCourses : this.onlineCourses;
    if (!this.currentRoute) return list;
    return list.filter(c => c.link !== this.currentRoute);
  }

  get catalogLink(): string {
    return this.modality === 'presencial' ? '/cursos-presenciales' : '/cursos-online';
  }

  get sliderHeading(): string {
    return this.modality === 'presencial' ? 'Explora más cursos presenciales' : 'Explora más cursos online';
  }

  get sliderSubheading(): string {
    return this.modality === 'presencial'
      ? 'Potencia tu práctica clínica en nuestra Sede Lince con talleres presenciales y diplomados supervisados.'
      : 'Potencia tu perfil clínico con nuestras formaciones, diplomados y talleres especializados 100% online.';
  }

  scrollCourses(direction: -1 | 1): void {
    const el = this.coursesTrack?.nativeElement;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.85, 300);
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

  openLightbox(imageUrl: string): void {
    this.lightboxImage = imageUrl;
    this.showLightbox = true;
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeLightbox(): void {
    this.showLightbox = false;
    this.lightboxImage = '';
    if (typeof window !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      document.body.style.overflow = '';
    }
  }
}
