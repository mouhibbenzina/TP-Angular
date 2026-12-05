import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-client',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './client.html'
})
export class ClientComponent implements OnInit {

  @Input() nom: string = 'Ali';
  @Input() age: number = 30;

  lesadresses: string[] = ['Tunis', 'Béja', 'Sousse'];
  pathImage: string = 'client.PNG';
  couleur: string = 'red';
  prixAchats: number[] = [123.5, 33, 200.50, 100];
  active: boolean = true;
  solde: number = -50;

  ngOnInit() {}

  affiche(): void {
    alert('Je suis ' + this.nom + '\n et mon age est ' + this.age + ' ans');
  }

  changerCouleur(c: HTMLSelectElement): void {
    this.couleur = c.value;
  }

  changerAge(age: HTMLInputElement): void {
    let a: number = parseInt(age.value, 10);
    if (a > 0) {
      this.age = a;
    } else {
      alert('Valeur age erronée');
    }
  }
}