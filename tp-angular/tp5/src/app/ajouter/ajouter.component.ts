import { Component, OnInit, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Produit } from '../models/produit';
import { ProduitService } from '../services/produit.service';

@Component({
  selector: 'app-ajouter',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './ajouter.component.html',
  styleUrls: ['./ajouter.component.css']
})
export class AjouterComponent implements OnInit {

  message = '';
  erreur  = false;

  private ps = inject(ProduitService);

  ngOnInit(): void { }

  ajouter(f: NgForm) {
    const l    = f.value['lib']   as string;
    const prix = Number(f.value['prix']);   // ← cast string → number
    const dc   = new Date(f.value['dc']);   // ← cast string → Date

    if (!l || isNaN(prix) || prix <= 0 || !f.value['dc']) {
      this.erreur  = true;
      this.message = 'Veuillez remplir tous les champs correctement.';
      return;
    }

    const p = new Produit(l, prix, dc);

    this.ps.ajoutProduit(p).subscribe({
      next:  () => { this.erreur = false; this.message = 'Ajout produit avec succès !'; f.reset(); },
      error: () => { this.erreur = true;  this.message = 'Echec ajout produit.'; }
    });
  }
}
