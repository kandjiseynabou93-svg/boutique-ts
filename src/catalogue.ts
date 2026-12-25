import type { Produit } from "./types";

export const catalogue: Produit[] = [
  { id: 1, nom: "Chemise en lin", prix: 15000, categorie: "vetements", stock: 5 },
  { id: 2, nom: "Pantalon wax", prix: 18000, categorie: "vetements", stock: 4 },
  { id: 3, nom: "Sac en cuir", prix: 25000, categorie: "accessoires", stock: 3 },
  { id: 4, nom: "Lunettes de soleil", prix: 12000, categorie: "accessoires", stock: 6 },
  { id: 5, nom: "Sandales artisanales", prix: 14000, categorie: "chaussures", stock: 4 },
  { id: 6, nom: "Baskets blanches", prix: 28000, categorie: "chaussures", stock: 2 },
];
function produitsAffiches(): Produit[] {
  const categorie = filtreCategorie ? filtreCategorie.value : "toutes";
  const texte = champRecherche
    ? champRecherche.value.trim().toLowerCase()
    : "";

  return catalogue.filter((produit) => {
    const correspondCategorie =
      categorie === "toutes" || produit.categorie === categorie;
    const correspondNom = produit.nom.toLowerCase().includes(texte);
    return correspondCategorie && correspondNom;
  });
}
