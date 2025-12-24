import { Component, signal } from '@angular/core';
import { PumpsComponent } from "../pump/pumps";
import { GpiosComponent } from '../gpio/gpios';
import { NgClass } from '@angular/common';
import { PumpsAsIngredientsComponent } from '../pumps-as-ingredients/pumps-as-ingredients';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.html',
  imports: [PumpsComponent, GpiosComponent, PumpsAsIngredientsComponent, NgClass]
})
export class SettingsComponent {
  selectedTab = signal<'pumps' | 'gpios' | 'pumps-as-ingredients'>('pumps-as-ingredients');
}
