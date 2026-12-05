import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { Produit } from '../models/produit';

@Injectable({ providedIn: 'root' })
export class ProduitService {

  // ─── Données mock (simule la base de données du TP4) ───────────────────────
  private produits: Produit[] = [
    Object.assign(new Produit('armoire',  1230, new Date('2020-12-15')), { id: 1 }),
    Object.assign(new Produit('porte',     300, new Date('2020-12-01')), { id: 2 }),
    Object.assign(new Produit('lit',       500, new Date('2020-12-03')), { id: 3 }),
    Object.assign(new Produit('fenêtre',   250, new Date('2020-12-13')), { id: 4 }),
  ];
  private nextId = 5;

  // ─── Retourner tous les produits ───────────────────────────────────────────
  getTousProduits(): Observable<Produit[]> {
    return of([...this.produits]);
  }

  // ─── Retourner le produit ayant l'id correspondant ─────────────────────────
  getProduit(id: number): Observable<Produit> {
    const p = this.produits.find(x => x.id === +id);
    return p ? of({ ...p }) : throwError(() => new Error('Produit introuvable'));
  }

  // ─── Supprimer le produit ayant l'id correspondant ─────────────────────────
  supprimerProduit(id: number): Observable<any> {
    const idx = this.produits.findIndex(x => x.id === +id);
    if (idx === -1) return throwError(() => new Error('Produit introuvable'));
    this.produits.splice(idx, 1);
    return of({ message: 'supprimé' });
  }

  // ─── Modifier le produit en paramètre ──────────────────────────────────────
  modifierProduit(p: Produit): Observable<any> {
    const idx = this.produits.findIndex(x => x.id === +p.id);
    if (idx === -1) return throwError(() => new Error('Produit introuvable'));
    this.produits[idx] = { ...p };
    return of({ message: 'modifié' });
  }

  // ─── Ajouter un nouveau produit ────────────────────────────────────────────
  ajoutProduit(p: Produit): Observable<any> {
    const nouveau = Object.assign(new Produit(p.libelle, p.prix, p.date_creation), { id: this.nextId++ });
    this.produits.push(nouveau);
    return of(nouveau);
  }
}
