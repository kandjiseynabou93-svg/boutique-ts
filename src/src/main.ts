import { catalogue } from "../catalogue";
import {
  ajouterAuPanier,
  nombreArticles,
  retirerDuPanier,
  totalPanier,
} from "../panier";
import type { LignePanier, Produit } from "../types";

const zoneCatalogue = document.querySelector<HTMLElement>("#catalogue");
const listePanier = document.querySelector<HTMLElement>("#liste-panier");
const compteur = document.querySelector<HTMLElement>("#compteur");
const zoneTotal = document.querySelector<HTMLElement>("#total");
const champRecherche = document.querySelector<HTMLInputElement>("#recherche");
const filtreCategorie = document.querySelector<HTMLSelectElement>("#categorie");

let panier: LignePanier[] = [];

function formaterPrix(montant: number): string {
  return `${montant.toLocaleString("fr-FR").replace(/\u202f/g, " ")} F CFA`;
}

function creerLignePanier(ligne: LignePanier): HTMLLIElement {
  const li = document.createElement("li");
  const texte = document.createTextNode(
    `${ligne.quantite} × ${ligne.produit.nom} : ${formaterPrix(ligne.produit.prix * ligne.quantite)} `
  );
  const boutonRetirer = document.createElement("button");

  boutonRetirer.type = "button";
  boutonRetirer.textContent = "Retirer";
  boutonRetirer.addEventListener("click", () => {
    panier = retirerDuPanier(panier, ligne.produit.id);
    afficherPanier();
  });

  li.append(texte, boutonRetirer);
  return li;
}

function afficherPanier(): void {
  if (compteur) {
    compteur.textContent = String(nombreArticles(panier));
  }
  if (zoneTotal) {
    zoneTotal.textContent = formaterPrix(totalPanier(panier));
  }
  if (!listePanier) return;

  listePanier.replaceChildren(...panier.map(creerLignePanier));
}

function creerCarte(produit: Produit): HTMLElement {
  const carte = document.createElement("article");
  const titre = document.createElement("h2");
  const prix = document.createElement("p");
  const bouton = document.createElement("button");

  titre.textContent = produit.nom;
  prix.textContent = formaterPrix(produit.prix);
  bouton.type = "button";

  if (produit.stock === 0) {
    bouton.textContent = "Épuisé";
    bouton.disabled = true;
  } else {
    bouton.textContent = "Ajouter au panier";
    bouton.addEventListener("click", () => {
      panier = ajouterAuPanier(panier, produit);
      afficherPanier();
    });
  }

  carte.append(titre, prix, bouton);
  return carte;
}

function afficherCatalogue(): void {
  if (!zoneCatalogue) return;

  const texte = champRecherche ? champRecherche.value.trim().toLowerCase() : "";
  const categorie = filtreCategorie ? filtreCategorie.value : "";

  const filtres = catalogue.filter((produit) => {
    const correspondNom = produit.nom.toLowerCase().includes(texte);
    const correspondCategorie =
      categorie === "" || categorie === "toutes" || produit.categorie === categorie;
    return correspondNom && correspondCategorie;
  });

  zoneCatalogue.replaceChildren(...filtres.map(creerCarte));
}

if (champRecherche) {
  champRecherche.addEventListener("input", afficherCatalogue);
}
if (filtreCategorie) {
  filtreCategorie.addEventListener("change", afficherCatalogue);
}

afficherCatalogue();
afficherPanier();
function afficherCatalogue(): void {
  if (!zoneCatalogue) return;

  const filtres = produitsAffiches();

  if (filtres.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Aucun produit ne correspond à votre recherche.";
    zoneCatalogue.replaceChildren(message);
    return;
  }

  zoneCatalogue.replaceChildren(...filtres.map(creerCarte));
}
function afficherCatalogue(): void {
  if (!zoneCatalogue) return;

  const filtres = produitsAffiches();

  if (filtres.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Aucun produit ne correspond à votre recherche.";
    zoneCatalogue.replaceChildren(message);
    return;
  }

  zoneCatalogue.replaceChildren(...filtres.map(creerCarte));
}
