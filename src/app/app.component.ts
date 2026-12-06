import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { Router, NavigationEnd, RouterModule } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, FontAwesomeModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  isNavbarVisible = false;
  applyTransition = false;
  visible = false;          // menu mobile aperto/chiuso
  showLogo = true;          // logo nella navbar mobile (nascosto in homepage)
  showBackToTop = false;
  showChiusuraModal = false;

  faIg = faInstagram;
  faWa = faWhatsapp;

  // --- Chiusura estiva: aggiorna queste date (e il testo nel template) ogni anno ---
  private readonly mostraDal = new Date(2026, 6, 20);            // 20 luglio 2026
  private readonly mostraAl = new Date(2026, 8, 7, 23, 59, 59); // 7 settembre 2026
  private readonly modalKey = 'chiusura-estiva-2026';

  private sub?: Subscription;
  private timer?: ReturnType<typeof setTimeout>;

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.checkUrl();

    this.sub = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.checkUrl();
        this.visible = false;
        window.scrollTo(0, 0);
      });

    const path = window.location.pathname;
    if (path === '/' || path === '/homepage') {
      // In homepage la navbar compare dopo l'animazione iniziale
      this.timer = setTimeout(() => {
        this.isNavbarVisible = true;
        this.applyTransition = true;
      }, 2000);
    } else {
      this.isNavbarVisible = true;
    }

    this.checkChiusuraModal();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    if (this.timer) clearTimeout(this.timer);
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showBackToTop = (window.scrollY || 0) > 500;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.showChiusuraModal) this.chiudiModalChiusura();
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleMenu(): void {
    this.visible = !this.visible;
  }

  closeMenu(): void {
    this.visible = false;
  }

  private checkUrl(): void {
    const url = this.router.url;
    const isHome = url === '/' || url.startsWith('/homepage');
    this.showLogo = !isHome;
  }

  private checkChiusuraModal(): void {
    const oggi = new Date();
    if (oggi < this.mostraDal || oggi > this.mostraAl) return;
    try {
      if (sessionStorage.getItem(this.modalKey)) return;
    } catch { /* storage non disponibile */ }
    this.showChiusuraModal = true;
  }

  chiudiModalChiusura(): void {
    this.showChiusuraModal = false;
    try {
      sessionStorage.setItem(this.modalKey, '1');
    } catch { /* storage non disponibile */ }
  }
}