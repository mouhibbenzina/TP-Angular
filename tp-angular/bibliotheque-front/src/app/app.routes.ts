import { Routes } from '@angular/router';
import { ListeLivresComponent } from './liste-livres/liste-livres.component';
import { AjouterLivreComponent } from './ajouter-livre/ajouter-livre.component';
import { ModifierLivreComponent } from './modifier-livre/modifier-livre.component';

export const routes: Routes = [
  { path: '', component: ListeLivresComponent },
  { path: 'ajouter', component: AjouterLivreComponent },
  { path: 'modifier/:id', component: ModifierLivreComponent },
];
