import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Produit } from '../models/produit';
import { ProduitService } from '../services/produit.service';

@Component({
  selector: 'app-afficher',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './afficher.component.html',
  styleUrls: ['./afficher.component.css']
})
export class AfficherComponent implements OnInit {

  lesproduits: Produit[] = [];
  message = '';
  erreur  = false;

  private ps = inject(ProduitService);

  constructor() {
    this.ps.getTousProduits().subscribe({
      next:  data => { this.lesproduits = data; },
      error: ()   => { this.erreur = true; this.message = 'Erreur lors du chargement des produits.'; }
    });
  }

  ngOnInit(): void { }
}
