import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { take, tap } from 'rxjs';

import { Pump } from './pump.model';

@Injectable({
  providedIn: 'root'
})
export class PumpService {
  private http = inject(HttpClient);
  private pumps = signal<Pump[]>([]);
  private destroyRef = inject(DestroyRef);

  constructor() {
    this.http.get<Pump[]>('/api/pumps').pipe(
      takeUntilDestroyed(this.destroyRef),
      tap((res: Pump[]) => {
        this.pumps.set(res);
      })
    ).subscribe();
  }

  getPumps() {
    return this.pumps.asReadonly();
  }

  getGpio(pumpId: string) {
    return this.pumps().find(pump => pump.id === pumpId)?.gpio ?? 0;
  }

  updatePump(updatedPump: Pump) {
    this.http.patch<any>(`/api/pumps?pumpId=${updatedPump.id}`, updatedPump).pipe(
      take(1),
      tap((res: any) => {
        console.log(res);
        this.pumps.update(pumps =>
          pumps.map(pump => (pump.id === updatedPump.id ? updatedPump : pump))
        );
      })
    ).subscribe();
  }
}
