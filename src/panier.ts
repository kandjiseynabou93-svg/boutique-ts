import type { LignePanier, Produit } from "./types";

export function ajouterAuPanier(
  panier: LignePanier[],
  produit: Produit
): LignePanier[] {
  const existante = panier.find((ligne) => ligne.produit.id === produit.id);

  if (existante) {
    return panier.map((ligne) =>
      ligne.produit.id === produit.id
        ? { ...ligne, quantite: ligne.quantite + 1 }
        : ligne
    );
  }

  return [...panier, { produit, quantite: 1 }];
}

export function retirerDuPanier(
  panier: LignePanier[],
  id: number
): LignePanier[] {
  return panier.filter((ligne) => ligne.produit.id !== id);
}

export function nombreArticles(panier: LignePanier[]): number {
  return panier.reduce((somme, ligne) => somme + ligne.quantite, 0);
}

export function totalPanier(panier: LignePanier[]): number {
  return panier.reduce(
    (somme, ligne) => somme + ligne.produit.prix * ligne.quantite,
    0
  );
}
