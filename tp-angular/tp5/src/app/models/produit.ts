export class Produit {
  public id!: number;
  public libelle!: string;
  public prix!: number;
  public date_creation!: Date;

  constructor(libelle: string, prix: number, dc: Date) {
    this.libelle = libelle;
    this.prix    = prix;
    this.date_creation = dc;
  }
}
