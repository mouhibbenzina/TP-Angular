import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LivreService } from '../services/livre.service';

@Component({
  selector: 'app-ajouter-livre',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ajouter-livre.component.html',
})
export class AjouterLivreComponent {
  livre = { titre: '', auteur: '', prix: 0 };

  constructor(
    private livreService: LivreService,
    private router: Router,
  ) {}

  onSubmit(): void {
    this.livreService.createLivre(this.livre).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => console.error('Erreur ajout', err),
    });
  }
}
