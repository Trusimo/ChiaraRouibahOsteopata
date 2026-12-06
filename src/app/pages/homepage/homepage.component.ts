import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy, AfterViewInit, ElementRef, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './homepage.component.html',
  styleUrls: ['./homepage.component.css']
})
export class HomepageComponent implements OnInit, AfterViewInit, OnDestroy {
  // Animazione hero
  isBackgroundVisible = false;
  isH1Visible = false;
  isH2Visible = false;

  // Rivelazione allo scroll
  isAboutVisible = false;
  isImgVisible = false;
  isStudioVisible = false;
  isStudioText1Visible = false;
  isReviewVisible = false;

  private timers: ReturnType<typeof setTimeout>[] = [];

  specializzazioni = [
    { img: '../../../assets/images/foto_sito/immagine 2.webp', label: 'Donne in gravidanza' },
    { img: '../../../assets/images/foto_sito/immagine 3 .webp', label: 'Bambini e neonati' },
    { img: '../../../assets/images/foto_sito/immagine 5.webp', label: 'Adulti e ragazzi' }
  ];

  studioImages = [1, 2, 3, 4, 5, 6, 7, 8];

  reviews = [
    {
      nome: 'Irene A.',
      testo: 'Esperienza super positiva! La Dottoressa è molto competente, disponibile e attenta alle esigenze del paziente, consiglio assolutamente!',
      stelle: '⭐'.repeat(5)
    },
    {
      nome: 'Martina V.',
      testo: 'Ho conosciuto Chiara qualche mese fa ed ho iniziato con lei un percorso a causa di alcuni dolori alla schiena. Lei è super gentile e professionale, ho quasi del tutto risolto i miei problemi. I suoi consigli sono sempre molto utili e una cosa molto bella è la sensazione di accoglienza e calma che si percepisce entrando nel suo studio.',
      stelle: '⭐'.repeat(5)
    },
    {
      nome: 'Marta L.',
      testo: 'Mi sono recata presso il suo studio per un problema di sciatica che mi portavo dietro da anni. Già dal primo trattamento il dolore è notevolmente diminuito. Molto professionale, disponibile e precisa nelle spiegazioni. La consiglio vivamente!',
      stelle: '⭐'.repeat(5)
    },
    {
      nome: 'Ivan',
      testo: 'Una dottoressa molto scrupolosa, empatica, precisa e super disponibile, molto professionale ma soprattutto preparata. Ha valutato la mia situazione attraverso test e domande dettagliate. Mi ha spiegato in modo preciso ma semplice ogni sua "manovra". Direi trattamento super efficace. Consigliatissima.',
      stelle: '⭐'.repeat(5)
    },
    {
      nome: 'Rosanna C.',
      testo: 'Dopo anni di tentativi con vari professionisti, finalmente i risultati che aspettavo! Mi ha aiutato a risolvere diverse problematiche trascurate nel tempo. Ottima esperienza anche dal lato umano. Congratulazioni!',
      stelle: '⭐'.repeat(5)
    }
  ];

  constructor(private el: ElementRef<HTMLElement>) { }

  ngOnInit(): void {
    this.timers.push(setTimeout(() => { this.isBackgroundVisible = true; }, 500));
    this.timers.push(setTimeout(() => { this.isH1Visible = true; }, 1500));
    this.timers.push(setTimeout(() => { this.isH2Visible = true; }, 2000));
  }

  ngAfterViewInit(): void {
    // Controllo iniziale (es. ricarica a metà pagina o schermi molto alti)
    this.timers.push(setTimeout(() => this.onWindowScroll(), 0));
  }

  ngOnDestroy(): void {
    this.timers.forEach(t => clearTimeout(t));
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onWindowScroll(): void {
    if (!this.isAboutVisible && this.reached('#about')) {
      this.isAboutVisible = true;
      this.isImgVisible = true;
    }
    if (!this.isStudioVisible && this.reached('#studio')) {
      this.isStudioVisible = true;
      this.isStudioText1Visible = true;
    }
    if (!this.isReviewVisible && this.reached('#recensioni')) {
      this.isReviewVisible = true;
    }
  }

  /** true quando la sezione è arrivata nella metà bassa dello schermo */
  private reached(selector: string): boolean {
    const section = this.el.nativeElement.querySelector(selector) as HTMLElement | null;
    if (!section) return false;
    const top = section.getBoundingClientRect().top + window.scrollY;
    return window.scrollY + window.innerHeight * 0.6 >= top;
  }
}