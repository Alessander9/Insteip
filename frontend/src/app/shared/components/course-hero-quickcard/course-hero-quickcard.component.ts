import { Component, Input, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-hero-quickcard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-hero-quickcard.component.html'
})
export class CourseHeroQuickcardComponent implements OnDestroy {
  @Input() nivel = 'Clínico práctico';
  @Input() plataforma = 'Zoom + Aula virtual';
  @Input() requisitos = 'Sin experiencia previa';
  @Input() courseName = 'este programa en INSTEIP';
  @Input() shareLabel = '¿Llevas este curso con un colega?';
  @Input() showSpecs = true;
  @Input() showPaymentAndShare = true;
  @Input() showPayment = true;
  @Input() showShare = true;

  linkCopied = false;
  private copyTimeout?: ReturnType<typeof setTimeout>;

  get shareWhatsappLink(): string {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://insteip.com/cursos';
    const text = `Mira esta formación en INSTEIP / CETEIP: *${this.courseName}* 👉 ${shareUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  copyCourseLink(): void {
    const url = typeof window !== 'undefined' ? window.location.href : 'https://insteip.com/cursos';
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    this.linkCopied = true;
    if (this.copyTimeout) {
      clearTimeout(this.copyTimeout);
    }
    this.copyTimeout = setTimeout(() => {
      this.linkCopied = false;
    }, 2500);
  }

  ngOnDestroy(): void {
    if (this.copyTimeout) {
      clearTimeout(this.copyTimeout);
      this.copyTimeout = undefined;
    }
  }
}
