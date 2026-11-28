import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  inject,
  signal,
} from '@angular/core';

interface ExpertiseArea {
  readonly number: string;
  readonly category: string;
  readonly iconClass: string;
  readonly icon: string;
  readonly titleLines: readonly [string, string];
  readonly description: string;
  readonly skills: readonly string[];
}

interface ExperienceEntry {
  readonly date: string;
  readonly title: string;
  readonly label: string;
  readonly organization: string;
  readonly location?: string;
  readonly description: string;
  readonly skills: readonly string[];
}

interface Project {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly details: readonly string[];
  readonly skills: readonly string[];
}

interface ArchitectureLayer {
  readonly id: string;
  readonly label: string;
  readonly technologies: string;
  readonly description: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.--scroll-progress]': 'scrollProgress() + "%"',
  },
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private revealObserver?: IntersectionObserver;

  readonly menuOpen = signal(false);
  readonly scrollProgress = signal(0);
  readonly currentYear = new Date().getFullYear();

  readonly expertiseAreas: readonly ExpertiseArea[] = [
    {
      number: '01',
      category: 'FRONTEND',
      iconClass: 'icon-front',
      icon: '◩',
      titleLines: ['Interfaces people', 'enjoy using.'],
      description: 'Responsive, accessible interfaces built with care—from clear layouts to thoughtful interactions.',
      skills: ['AngularJS', 'Angular', 'JavaScript'],
    },
    {
      number: '02',
      category: 'BACKEND',
      iconClass: 'icon-back',
      icon: '{ }',
      titleLines: ['Reliable systems', 'behind the scenes.'],
      description: 'APIs and server-side applications designed to connect services and handle data reliably.',
      skills: ['Node.js', 'REST APIs', 'Java'],
    },
    {
      number: '03',
      category: 'CLOUD & DATA',
      iconClass: 'icon-cloud',
      icon: '☁',
      titleLines: ['Cloud-native', 'from the start.'],
      description: 'Serverless AWS services, cloud data platforms, and workflow orchestration for modern applications.',
      skills: ['Lambda', 'API Gateway', 'DynamoDB', 'S3 · SQS', 'CloudWatch', 'BigQuery', 'Cloud Composer · Airflow'],
    },
  ];

  readonly otherSkills = ['Git', 'Postman', 'Azure DevOps', 'C++', 'Java', 'Agile'];

  readonly experience: readonly ExperienceEntry[] = [
    {
      date: 'SEP 2021 — PRESENT',
      title: 'Software Engineer',
      label: 'FULL-TIME',
      organization: 'Accenture',
      location: 'Cebu City, Philippines',
      description: 'Full-stack web development across frontend interfaces, backend services, and cloud technologies. Collaborating with cross-functional teams through Agile delivery.',
      skills: ['Angular', 'Node.js', 'AWS', 'Agile'],
    },
    {
      date: 'FEB 2025 — FEB 2028',
      title: 'AWS Certified Cloud Practitioner',
      label: 'AWS CERTIFICATION',
      organization: 'Amazon Web Services',
      description: 'Foundational knowledge of AWS services, cloud concepts, security, and architecture.',
      skills: [],
    },
    {
      date: 'SEP 2025 — PRESENT',
      title: 'Agile Professional Certification',
      label: 'PROFESSIONAL DEVELOPMENT',
      organization: 'Agile',
      description: 'Practical grounding in Agile principles, sprint planning, and collaborative delivery.',
      skills: [],
    },
    {
      date: 'AUG 2026 — AUG 2028',
      title: 'GitHub Copilot AI Certification',
      label: 'AI & DEVELOPER TOOLS',
      organization: 'GitHub',
      description: 'Exploring practical, responsible ways to use AI tools in software development workflows.',
      skills: [],
    },
  ];

  readonly projects: readonly Project[] = [
    {
      id: 'security-portal',
      title: 'Security Web Portal & Admin Dashboard',
      summary: 'An internal portal for managing user permissions and access workflows.',
      details: [
        'Built dashboard features for user permissions and administrative workflows.',
        'Implemented role-based access control and REST API endpoints.',
      ],
      skills: ['Angular', 'Node.js', 'REST APIs', 'AWS'],
    },
    {
      id: 'cybersecurity-events',
      title: 'Cybersecurity & Technology Event Portal',
      summary: 'An internal event portal for sharing information with company employees.',
      details: [
        'Developed front-end and back-end features for a company-wide event platform.',
        'Built responsive pages for event schedules and registration.',
      ],
      skills: ['AngularJS', 'Angular', 'Node.js', 'PostgreSQL'],
    },
  ];

  readonly architectureLayers: readonly ArchitectureLayer[] = [
    {
      id: 'frontend',
      label: '01 / FRONTEND',
      technologies: 'Angular · AngularJS',
      description: 'Build responsive interfaces and connect user actions to application features.',
    },
    {
      id: 'api',
      label: '02 / API',
      technologies: 'Node.js · REST APIs',
      description: 'Create backend services and API endpoints that connect the frontend with cloud services.',
    },
    {
      id: 'serverless',
      label: '03 / SERVERLESS',
      technologies: 'API Gateway · AWS Lambda',
      description: 'Route requests through API Gateway and run serverless application logic with Lambda.',
    },
    {
      id: 'data',
      label: '04 / DATA',
      technologies: 'DynamoDB · S3 · BigQuery',
      description: 'Work with AWS data services and GCP tools including BigQuery and Cloud Composer.',
    },
  ];

  readonly selectedArchitectureLayer = signal<ArchitectureLayer | null>(null);

  ngAfterViewInit(): void {
    const revealElements = this.host.nativeElement.querySelectorAll<HTMLElement>('.reveal');

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    this.revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    revealElements.forEach((element) => this.revealObserver?.observe(element));
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }

  toggleMenu(): void {
    this.menuOpen.update((isOpen) => !isOpen);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('window:scroll')
  updateScrollProgress(): void {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    this.scrollProgress.set(Math.min(100, Math.max(0, progress)));
  }

  readonly expandedProjectId = signal<string | null>(null);

  toggleProject(id: string): void {
    this.expandedProjectId.update((current) => current === id ? null : id);
  }

  selectArchitectureLayer(layer: ArchitectureLayer): void {
    this.selectedArchitectureLayer.set(layer);
  }
}
