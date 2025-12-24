import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { PumpService } from './pump.service';
import { Pump } from './pump.model';
import { CommonModule } from '@angular/common';
import { GpioService } from '../gpio/gpio.service';

@Component({
  selector: 'app-pumps',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './pumps.html'
})
export class PumpsComponent {
  private pumpService = inject(PumpService);
  private gpioService = inject(GpioService);
  private fb = inject(FormBuilder);

  pumps = this.pumpService.getPumps();

  during = 10;

  pumpForm = this.fb.group({
    id: [null as string | null],
    name: ['', Validators.required],
    gpio: [null as number | null, Validators.required]
  });

  editMode = signal(false);

  savePump() {
    console.log(this.pumpForm.value);
    console.log(this.pumpForm.valid);

    if (this.pumpForm.valid) {
      const formValue = this.pumpForm.value;
      const pump = {
        id: formValue.id ?? '0',
        name: formValue.name ?? '',
        gpio: formValue.gpio ?? 0
      };

      if (pump.id) {
        this.pumpService.updatePump(pump);
      }
      this.pumpForm.reset();
    }
  }

  editPump(pump: Pump) {
    this.editMode.set(true);
    this.pumpForm.setValue(pump);
  }

  initiatePump(pumpId: string, during = 1) {
    const gpioId = this.pumps().find(pump => pump.id === pumpId)?.gpio ?? 0;
    this.gpioService.activateGpio(gpioId, during).subscribe(res => {
      console.log(res);
    });
  }

}
