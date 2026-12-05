import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Produit } from '../models/produit';
import { ProduitService } from '../services/produit.service';

@Component({
  selector: 'app-modifier',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modifier.component.html',
  styleUrls: ['./modifier.component.css']
})
export class ModifierComponent implements OnInit {

  p!: Produit;
  message = '';
  erreur  = false;

  private ps = inject(ProduitService);
  private ar = inject(ActivatedRoute);

  constructor() {
    let id: number;
    this.ar.params.subscribe(data => { id = data['id']; });
    this.ps.getProduit(id!).subscribe({
      next:  data => { this.p = data; },
      error: ()   => { this.erreur = true; this.message = 'Produit introuvable.'; }
    });
  }

  modifier(f: NgForm) {
    const l  = f.value['lib']  as string;
    const pr = Number(f.value['prix']);   // ← cast string → number
    const dc = new Date(f.value['dc']);   // ← cast string → Date

    if (!l || isNaN(pr) || pr <= 0 || !f.value['dc']) {
      this.erreur  = true;
      this.message = 'Veuillez saisir tous les champs correctement.';
      return;
    }

    this.p.libelle       = l;
    this.p.prix          = pr;
    this.p.date_creation = dc;

    this.ps.modifierProduit(this.p).subscribe({
      next:  () => { this.erreur = false; this.message = 'Modification avec succès !'; },
      error: () => { this.erreur = true;  this.message = 'Erreur de modification.'; }
    });
  }

  ngOnInit(): void { }
}
