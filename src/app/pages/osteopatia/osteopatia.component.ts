import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-osteopatia',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './osteopatia.component.html',
  styleUrls: ['./osteopatia.component.css']
})
export class OsteopatiaComponent implements OnInit, AfterViewInit, OnDestroy {
  isH1OsteoVisible = false;

  techniques = [
    {
      title: 'Tecniche strutturali',
      text: 'Sono volte al <b>ripristino</b> della corretta <b>mobilità articolare</b> e del corretto <b>tono muscolare</b>.',
      img: '../../../assets/images/new/mattiamapelli_fotografie-31.jpg',
      alt: 'Trattamento osteopatico con tecniche strutturali'
    },
    {
      title: 'Tecniche fasciali',
      text: 'Vengono eseguite a livello della <b>fascia</b>, ovvero lo strato di tessuto connettivo che ricopre alcune strutture del nostro corpo (come i muscoli) collegandole tra di loro.',
      img: '../../../assets/images/new/mattiamapelli_fotografie-39.jpg',
      alt: 'Trattamento osteopatico con tecniche fasciali'
    },
    {
      title: 'Tecniche viscerali',
      text: 'Sono tecniche <b>dolci e non invasive</b> che vengono utilizzate quando la <b>motilità</b> degli <b>organi addominali</b> non è ottimale e si trovano quindi in disfunzione.',
      img: '../../../assets/images/new/mattiamapelli_fotografie-26.jpg',
      alt: 'Trattamento osteopatico con tecniche viscerali'
    },
    {
      title: 'Tecniche cranio-sacrali',
      text: 'Sfruttano i <b>micro-movimenti</b> per <b>eliminare le tensioni</b> a livello del cranio e del bacino. Infatti, cranio e sacro sono collegati meccanicamente dalla colonna vertebrale.',
      img: '../../../assets/images/new/mattiamapelli_fotografie-44.jpg',
      alt: 'Trattamento osteopatico con tecniche cranio-sacrali'
    }
  ];

  private observer?: IntersectionObserver;
  private timer?: ReturnType<typeof setTimeout>;

  constructor(private el: ElementRef<HTMLElement>) { }

  ngOnInit(): void {
    this.timer = setTimeout(() => { this.isH1OsteoVisible = true; }, 300);
  }

  ngAfterViewInit(): void {
    const items = this.el.nativeElement.querySelectorAll('.reveal');

    // Fallback per browser molto vecchi: mostra tutto subito
    if (typeof IntersectionObserver === 'undefined') {
      items.forEach(i => i.classList.add('show'));
      return;
    }

    this.observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          this.observer?.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    items.forEach(i => this.observer!.observe(i));
  }

  ngOnDestroy(): void {
    if (this.timer) clearTimeout(this.timer);
    this.observer?.disconnect();
  }
}