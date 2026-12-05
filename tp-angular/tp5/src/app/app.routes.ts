import { Routes } from '@angular/router';
import { AfficherComponent }  from './afficher/afficher.component';
import { AjouterComponent }   from './ajouter/ajouter.component';
import { ModifierComponent }  from './modifier/modifier.component';
import { SupprimerComponent } from './supprimer/supprimer.component';

export const routes: Routes = [
  { path: 'afficher',      component: AfficherComponent  },
  { path: 'ajouter',       component: AjouterComponent   },
  { path: 'modifier/:id',  component: ModifierComponent  },
  { path: 'supprimer/:id', component: SupprimerComponent },
  { path: '',              component: AfficherComponent  },
];
