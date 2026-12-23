import "./style.css";
import { catalogue } from "./catalogue";

const zoneCatalogue = document.querySelector<HTMLElement>("#catalogue");
const listePanier = document.querySelector<HTMLUListElement>("#lignes-panier");
const texteTotal = document.querySelector<HTMLElement>("#total");

let total = 0;

if (zoneCatalogue) {
  zoneCatalogue.innerHTML = "";

  for (const produit of catalogue) {
    const carte = document.createElement("article");
 zoneCatalogue.innerHTML = "";

  for (const produit of catalogue) {
    const carte = document.createElement("article");

    const titre = document.createElement("h2");
    titre.textContent = produit.nom;

    const prix = document.createElement("p");
    prix.textContent = `${produit.prix} F CFA`;

    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.textContent = "Ajouter au panier";

    bouton.addEventListener("click", () => {
      if (listePanier) {
        const ligne = document.createElement("li");
        ligne.textContent = `${produit.nom} - ${produit.prix} F CFA`;
          listePanier.append(ligne);
      }

      total += produit.prix;
      if (texteTotal) {
        texteTotal.textContent = `${total} F CFA`;
      }
    });

    carte.append(titre, prix, bouton);
    zoneCatalogue.append(carte);
  }
}