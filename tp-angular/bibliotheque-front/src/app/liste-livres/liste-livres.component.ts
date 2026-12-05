import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Livre } from '../models/livre';
import { LivreService } from '../services/livre.service';

@Component({
  selector: 'app-liste-livres',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './liste-livres.component.html',
})
export class ListeLivresComponent implements OnInit {
  livres: Livre[] = [];

  constructor(private livreService: LivreService) {}

  ngOnInit(): void {
    this.loadLivres();
  }

  loadLivres(): void {
    this.livreService.getLivres().subscribe({
      next: (data) => (this.livres = data),
      error: (err) => console.error('Erreur chargement livres', err),
    });
  }

  supprimer(id: number): void {
    if (confirm('Supprimer ce livre ?')) {
      this.livreService.deleteLivre(id).subscribe({
        next: () => this.loadLivres(),
        error: (err) => console.error('Erreur suppression', err),
      });
    }
  }
}
