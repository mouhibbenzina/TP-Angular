import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { LivreService } from '../services/livre.service';

@Component({
  selector: 'app-modifier-livre',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './modifier-livre.component.html',
})
export class ModifierLivreComponent implements OnInit {
  livre = { titre: '', auteur: '', prix: 0 };

  constructor(
    private route: ActivatedRoute,
    private livreService: LivreService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.livreService.getLivre(id).subscribe({
      next: (data) => (this.livre = data),
      error: (err) => console.error('Erreur chargement livre', err),
    });
  }

  onSubmit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.livreService.updateLivre(id, this.livre).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => console.error('Erreur modification', err),
    });
  }
}
