import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../../core/components/navbar/navbar.component';
import { FooterComponent } from '../../../core/components/footer/footer.component';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CourseHeroQuickcardComponent } from '../../../shared/components/course-hero-quickcard/course-hero-quickcard.component';

@Component({
  selector: 'app-auriculoterapia-presencial',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    FooterComponent,
    CourseHeroQuickcardComponent
  ],
  templateUrl: './auriculoterapia-presencial.component.html',
  styleUrls: ['./auriculoterapia-presencial.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class AuriculoterapiaPresencialComponent implements OnInit, AfterViewInit, OnDestroy {
  private animationContext?: gsap.Context;
  showBenefitLightbox = false;
  benefitLightboxImage = '';

  promoIndex = 0;
  promoVisibleCount = 3;
  private promoPaused = false;
  private promoInterval?: ReturnType<typeof setInterval>;

  readonly learningAxes = [
    {
      number: '01',
      title: 'Topografía auricular',
      icon: 'hearing',
      description: 'Interpretación del cartograma auricular y proyección de los sistemas orgánicos en el pabellón de la oreja.',
      image: 'assets/eje-auriculo-topografia.jpg',
      youtubeUrl: 'https://youtube.com/shorts/LXYmcsUiLyA?si=Is9Q-erpG3D8l6S3'
    },
    {
      number: '02',
      title: 'Estímulos auriculares',
      icon: 'medical_services',
      description: 'Manipulación clínica de semillas de vaccaria, imanes, balines de plata y agujas de acupuntura.',
      image: 'assets/eje-auriculo-estimulos.jpg',
      youtubeUrl: 'https://youtube.com/shorts/8xEUIQvEF_o?si=AuSVFVWgkMKAdMt_'
    },
    {
      number: '03',
      title: 'Combinación de puntos',
      icon: 'hub',
      description: 'Interrelación entre puntos auriculares y protocolos combinados para ansiedad, sobrepeso y dolor.',
      image: 'assets/eje-auriculo-combinacion.jpg',
      youtubeUrl: 'https://youtube.com/shorts/ZkMvwo1fwa4?si=lKrwGMj94-VfC2tq'
    },
    {
      number: '04',
      title: 'Puntos auriculares',
      icon: 'adjust',
      description: 'Localización precisa, evaluación y práctica guiada de los puntos clave en diversas patologías.',
      image: 'assets/eje-auriculo-puntos.jpg',
      youtubeUrl: 'https://youtube.com/shorts/jbS2q75fgsg?si=J04ouCX7EpWP2Ntd'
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
      name: 'Estudiantes INSTEIP',
      role: 'Testimonios · Auriculoterapia',
      image: 'assets/testimonio-auriculo-1.jpg',
      youtubeUrl: 'https://youtube.com/shorts/SDfDsH4EtTo?si=ZokbPWKyXyt_Kd2_'
    },
    {
      name: 'Egresados INSTEIP',
      role: 'Formación en Auriculoterapia',
      image: 'assets/testimonio-auriculo-2.jpg',
      youtubeUrl: 'https://youtube.com/shorts/iQ7Gi-kF9ps?si=ssGGJYf7toPOLyUj'
    },
    {
      name: 'Resultados clínicos',
      role: 'Auriculoterapia · Control de peso',
      image: 'assets/testimonio-auriculo-3.jpg',
      youtubeUrl: 'https://youtube.com/shorts/Sz0v-EK52uM?si=qpYHEonSi1aKmVtj'
    },
    {
      name: 'Casos reales',
      role: 'Ansiedad y bienestar integral',
      image: 'assets/testimonio-auriculo-4.jpg',
      youtubeUrl: 'https://youtube.com/shorts/jXculsrMBbw?si=YM8MqXO-Yi9W5h7k'
    },
    {
      name: 'Lic. Anita Costa',
      role: 'Fisioterapia y Nutrición',
      image: 'assets/testimonio-auriculo-5.jpg',
      youtubeUrl: 'https://youtube.com/shorts/jxkNKi6Ky24?si=K4i7d7dANnElvQIq'
    }
  ];

  readonly kitItems = [
    { icon: 'inventory_2', label: 'Caja original de Auriculoterapia' },
    { icon: 'menu_book', label: 'Manual de Auriculoterapia en físico' },
    { icon: 'vaccines', label: '15 agujas de acupuntura' },
    { icon: 'circle', label: '10 balines de plata' },
    { icon: 'stars', label: '10 balines de oro' },
    { icon: 'eco', label: '60 semillas de vaccaria' }
  ];

  constructor(private readonly host: ElementRef<HTMLElement>) { }

  ngOnInit(): void {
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
    this.stopPromoAutoplay();
    this.animationContext?.revert();
  }
}
