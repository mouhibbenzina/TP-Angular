import { Routes } from '@angular/router';
import { Connexion } from './connexion/connexion';
import { Affiche } from './affiche/affiche';
import { Modifier } from './modifier/modifier';
import { Acceuil } from './acceuil/acceuil';

export const routes: Routes = [
    {path: 'afficher' ,component: Affiche },
    {path: 'modifier' ,component: Modifier },
    {path: 'connexion' ,component: Connexion },
    {path: 'acceuil' ,component: Acceuil },
    {path: '' ,component: Acceuil},
];