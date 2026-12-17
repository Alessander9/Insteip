import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SyllabusItem {
  number: string;
  title: string;
  badge1: string;
  badge2: string;
  description: string;
}

export interface SyllabusPhase {
  id: string;
  title: string;
  tabLabel: string;
  subtitle?: string;
  description: string;
  image: string;
  imageAlt: string;
  specimenLabel: string;
  items: SyllabusItem[];
}

@Component({
  selector: 'app-course-syllabus',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-syllabus.component.html'
})
export class CourseSyllabusComponent implements OnChanges {
  @Input() phases: SyllabusPhase[] = [];
  @Input() showImage = false;
  @Input() pdfUrl?: string;
  @Input() pdfFileName = 'Plan-de-Estudios-INSTEIP.pdf';
  @Input() whatsappLink = 'https://wa.me/51930830427?text=Hola%20INSTEIP%2C%20deseo%20informaci%C3%B3n%20sobre%20el%20plan%20de%20estudios.';

  activePhaseId = 'fase1';

  ngOnChanges(): void {
    if (this.phases.length && !this.phases.some(p => p.id === this.activePhaseId)) {
      this.activePhaseId = this.phases[0].id;
    }
  }

  get activePhase(): SyllabusPhase | undefined {
    return this.phases.find(p => p.id === this.activePhaseId) ?? this.phases[0];
  }

  get totalTopics(): number {
    return this.phases.reduce((acc, p) => acc + (p.items?.length || 0), 0);
  }

  get gridColsClass(): string {
    if (this.phases.length <= 2) return 'md:grid-cols-2';
    if (this.phases.length === 4) return 'md:grid-cols-2 lg:grid-cols-4';
    return 'md:grid-cols-3';
  }

  setPhase(phaseId: string): void {
    this.activePhaseId = phaseId;
  }
}
