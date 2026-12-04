import { Component, ElementRef, HostListener, effect, signal, viewChild } from '@angular/core';

const STORAGE_AVISO = 'personalwallet_aviso_aceptado';
const DURACION_SALIDA_AVISO = 320; // ms, debe coincidir con la animación CSS de salida

/**
 * Ventana de información legal que se muestra al entrar en la web.
 * Una vez aceptada no vuelve a salir durante esa sesión del navegador.
 */
@Component({
  selector: 'app-aviso-legal',
  templateUrl: './aviso-legal.html',
  styleUrl: './aviso-legal.css',
})
export class AvisoLegal {
  readonly abierto = signal(!this.yaAceptado());
  readonly saliendo = signal(false);
  private readonly boton = viewChild<ElementRef<HTMLButtonElement>>('botonAviso');

  constructor() {
    // Mientras el aviso está abierto se bloquea el scroll de la página de fondo
    effect(() => {
      document.body.style.overflow = this.abierto() ? 'hidden' : '';
    });
    // Al aparecer, el foco va al botón (accesibilidad con teclado)
    effect(() => {
      this.boton()?.nativeElement.focus({ preventScroll: true });
    });
  }

  @HostListener('document:keydown.escape')
  aceptar(): void {
    if (!this.abierto() || this.saliendo()) return;

    try {
      sessionStorage.setItem(STORAGE_AVISO, '1');
    } catch {
      // Sin almacenamiento: el aviso volverá a salir en la próxima visita
    }

    // Se lanza la animación de salida y se retira del DOM cuando termina
    this.saliendo.set(true);
    setTimeout(() => {
      this.abierto.set(false);
      this.saliendo.set(false);
    }, DURACION_SALIDA_AVISO);
  }

  private yaAceptado(): boolean {
    try {
      return sessionStorage.getItem(STORAGE_AVISO) === '1';
    } catch {
      return false;
    }
  }
}
