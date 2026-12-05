import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProduitService } from '../services/produit.service';

@Component({
  selector: 'app-supprimer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './supprimer.component.html',
  styleUrls: ['./supprimer.component.css']
})
export class SupprimerComponent implements OnInit {

  id!: number;
  message = '';
  erreur  = false;

  private ps = inject(ProduitService);
  private ar = inject(ActivatedRoute);

  constructor() {
    this.ar.params.subscribe(data => {
      this.id = data['id'];
    });
  }

  valider() {
    this.ps.supprimerProduit(this.id).subscribe({
      next:  () => { this.erreur = false; this.message = 'Suppression avec succès !'; this.id = 0; },
      error: () => { this.erreur = true;  this.message = 'Suppression erronée.'; }
    });
  }

  annuler() {
    this.message = 'Opération de suppression annulée.';
    this.erreur  = false;
  }

  ngOnInit(): void { }
}
