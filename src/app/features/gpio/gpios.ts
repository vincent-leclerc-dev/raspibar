import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { GpioService } from './gpio.service';
import { Gpio } from './gpio.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gpios',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './gpios.html'
})
export class GpiosComponent {
  private gpioService = inject(GpioService);

  protected gpios = this.gpioService.getGpios();

  protected gpiosAvailables = this.gpioService.getGpiosAvailable();
}
