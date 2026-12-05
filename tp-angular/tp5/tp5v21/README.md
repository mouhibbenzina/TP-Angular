# TP5 – HttpClient : Interagir avec un Serveur  
## Version Angular 21 (Standalone Components)

---

## Différences Angular 21 vs Angular 14

| Ancienne syntaxe (≤ v14)         | Nouvelle syntaxe Angular 21          |
|----------------------------------|--------------------------------------|
| `NgModule` + `app.module.ts`     | **Standalone components** + `app.config.ts` |
| `HttpClientModule` dans imports  | `provideHttpClient()` dans `app.config.ts` |
| `FormsModule` dans `AppModule`   | `imports: [FormsModule]` dans chaque composant |
| `constructor(private s: Service)`| `inject(Service)` ou constructor     |
| `*ngIf` / `*ngFor`               | `@if` / `@for` (control flow)        |
| `bootstrapModule(AppModule)`     | `bootstrapApplication(AppComponent, appConfig)` |

---

## Structure du projet

```
src/
├── main.ts                          ← bootstrapApplication (plus main.module)
├── styles.css
└── app/
    ├── app.component.ts/.html/.css  ← Composant racine (standalone)
    ├── app.config.ts                ← provideRouter + provideHttpClient
    ├── app.routes.ts                ← Routes (remplace app-routing.module.ts)
    ├── models/
    │   └── produit.ts
    ├── services/
    │   └── produit.service.ts
    ├── afficher/   ← Exercice 5
    ├── ajouter/    ← Exercice 6
    ├── supprimer/  ← Exercice 7
    └── modifier/   ← Exercice 8
```

---

## Étapes pour lancer le projet

### 1. Créer le projet Angular 21
```bash
ng new tp5 --standalone
cd tp5
```
> Choisir : routing = Yes, stylesheet = CSS

### 2. Remplacer les fichiers src/ par ceux fournis

### 3. (Optionnel) Installer Bootstrap
```bash
npm install bootstrap --save
```

### 4. Lancer le backend TP4
```bash
node .
```
> Backend sur http://localhost:3000/api/Produits

### 5. Lancer l'application Angular
```bash
ng serve
```
> Accéder à http://localhost:4200

---

## Points clés Angular 21

### app.config.ts (remplace AppModule)
```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),   // ← remplace HttpClientModule
  ]
};
```

### Composant standalone
```ts
@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],  // ← ici, pas dans AppModule
  ...
})
```

### Nouveau control flow (@if / @for)
```html
@for (p of lesproduits; track p.id) {
  <tr>...</tr>
}
@if (id) {
  <div>...</div>
}
```

### inject() (alternative au constructeur)
```ts
private ps = inject(ProduitService);
private ar = inject(ActivatedRoute);
```
