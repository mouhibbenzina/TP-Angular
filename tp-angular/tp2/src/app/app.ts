import { Component } from '@angular/core';
import { ClientComponent } from './client/client';
import { CommonModule} from '@angular/common';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ClientComponent,],
  template: `
    <app-client [nom]="nomClientUn"    [age]="ageClientUn"></app-client>
    <app-client [nom]="nomClientDeux"  [age]="ageClientDeux"></app-client>
    <app-client [nom]="nomClientTrois" [age]="ageClientTrois"></app-client>
  `
})
export class App {
  nomClientUn = 'Toto';
  ageClientUn = 35;
  nomClientDeux = 'Titi';
  ageClientDeux = 42;
  nomClientTrois = 'Tata';
  ageClientTrois = 25;
}