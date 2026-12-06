import { CommonModule } from '@angular/common';
import { Component, AfterViewInit, ElementRef, HostListener } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faPhone, faEnvelope, faCalendar } from '@fortawesome/free-solid-svg-icons';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contatti',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule, ReactiveFormsModule],
  templateUrl: './contatti.component.html',
  styleUrls: ['./contatti.component.css']
})
export class ContattiComponent implements AfterViewInit {
  isContactsVisible = false;
  faWa = faWhatsapp;
  faPhone = faPhone;
  faEnvelope = faEnvelope;
  faCalendar = faCalendar;
  userForm: FormGroup;

  constructor(private el: ElementRef<HTMLElement>, private fb: FormBuilder) {
    this.userForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(2)]],
      cognome: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      tel: ['', [Validators.pattern(/^[+0-9\s().-]{6,20}$/)]], // facoltativo
      messaggio: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.onWindowScroll(), 0);
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (this.isContactsVisible) return;
    const section = this.el.nativeElement.querySelector('.first-section-3') as HTMLElement | null;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    if (window.scrollY >= top - window.innerHeight / 2) {
      this.isContactsVisible = true;
    }
  }

  /** true se il campo è non valido e l'utente lo ha toccato (o ha provato a inviare) */
  invalid(name: string): boolean {
    const c = this.userForm.get(name);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
    this.sendEmail(this.userForm.value);
  }

  sendEmail(formData: any): void {
    const subject = encodeURIComponent('Richiesta informazioni');
    const body = encodeURIComponent([
      `Nome paziente: ${formData.nome}`,
      `Cognome paziente: ${formData.cognome}`,
      `Email: ${formData.email}`,
      `Telefono: ${formData.tel || '-'}`,
      `Richiesta: ${formData.messaggio}`
    ].join('\n'));

    window.location.href = `mailto:chiara.rouibah98@gmail.com?subject=${subject}&body=${body}`;
  }
}