import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { Gpio } from './gpio.model';
import { HttpClient } from '@angular/common/http';
import { Observable, take, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root'
})
export class GpioService {
  private http = inject(HttpClient);
  private destroyRef = inject(DestroyRef);

  protected gpios = signal<Gpio[]>([]);
  protected gpiosAvailable = signal<Gpio[]>([]);

  constructor() {
    this.http.get<Gpio[]>('/api/gpios').pipe(
      takeUntilDestroyed(this.destroyRef),
      tap((gpios: Gpio[]) => {
        this.gpios.set(gpios);
      })
    ).subscribe();

    this.http.get<Gpio[]>('/api/gpios-available').pipe(
      takeUntilDestroyed(this.destroyRef),
      tap((gpiosAvailable: Gpio[]) => {
        this.gpiosAvailable.set(gpiosAvailable);
      })
    ).subscribe();
  }

  getGpios() {
    return this.gpios.asReadonly();
  }

  getGpiosAvailable() {
    return this.gpiosAvailable.asReadonly();
  }

  activateGpio(gpioId: number, during: number): Observable<unknown> {
    return this.http.get<unknown>(`/api/gpio-activate?id=${gpioId}&during=${during}`).pipe(
      take(1),
      tap((res: unknown) => {
        console.log(res);
      })
    )

  }

}
