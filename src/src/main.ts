import { catalogue } from "./catalogue";
import {
  estTri,
  panierVersTexte,
  texteVersPanier,
  trierProduits,
} from "./outils";
import {
  ajouterAuPanier,
  changerQuantite,
  codeValide,
  nombreArticles,
  quantiteDans,
  resumeCommande,
  retirerDuPanier,
} from "./panier";
import type { LignePanier, Produit, Tri } from "./types";

const CLE_STORAGE = "boutique-panier";

let panier: LignePanier[] = texteVersPanier(
  localStorage.getItem(CLE_STORAGE),
  catalogue
);
let triActuel: Tri = "aucun";
let codePromo = "";

const champRecherche = document.querySelector<HTMLInputElement>("#recherche");
const selectCategorie = document.querySelector<HTMLSelectElement>("#categorie");
const selectTri = document.querySelector<HTMLSelectElement>("#tri");
const listeProduits = document.querySelector<HTMLElement>("#catalogue");
const listePanier = document.querySelector<HTMLElement>("#panier");
const compteurPanier = document.querySelector<HTMLElement>("#compteur");
const messageVide = document.querySelector<HTMLElement>("#panier-vide");
const boutonVider = document.querySelector<HTMLButtonElement>("#vider-panier");
const formPromo = document.querySelector<HTMLFormElement>("#form-promo");
const champPromo = document.querySelector<HTMLInputElement>("#code-promo");
const messagePromo = document.querySelector<HTMLElement>("#message-promo");
const spanSousTotal = document.querySelector<HTMLElement>("#sous-total");
const spanRemise = document.querySelector<HTMLElement>("#remise");
const spanLivraison = document.querySelector<HTMLElement>("#livraison");
const spanTotal = document.querySelector<HTMLElement>("#total");

function texteStock(produit: Produit, reste: number): string {
  if (produit.stock === 0) {
    return "Rupture de stock";
  }
  if (reste === 0) {
    return "Tout le stock est dans votre panier";
  }
  if (reste <= 3) {
    return `Plus que ${reste} disponible(s)`;
  }
  return `En stock : ${reste}`;
}

function sauvegarder(): void {
  localStorage.setItem(CLE_STORAGE, panierVersTexte(panier));
}

function afficherCatalogue(): void {
  if (!listeProduits) {
    return;
  }
  const texte = champRecherche?.value.trim().toLowerCase() ?? "";
  const cat = selectCategorie?.value ?? "toutes";

  const filtres = catalogue.filter((produit) => {
    const okNom = produit.nom.toLowerCase().includes(texte);
    const okCat = cat === "toutes" || cat === "" || produit.categorie === cat;
    return okNom && okCat;
  });

  const tries = trierProduits(filtres, triActuel);
  listeProduits.innerHTML = "";

  for (const produit of tries) {
    const reste = produit.stock - quantiteDans(panier, produit.id);
    const carte = document.createElement("li");

    const infos = document.createElement("span");
    infos.textContent = `${produit.nom} — ${produit.prix} F CFA — ${texteStock(produit, reste)} `;

    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.disabled = produit.stock === 0 || reste === 0;
    bouton.textContent =
      produit.stock === 0
        ? "Épuisé"
        : reste === 0
          ? "Stock atteint"
          : "Ajouter au panier";

    bouton.addEventListener("click", () => {
      panier = ajouterAuPanier(panier, produit);
      mettreAJour();
    });

    carte.append(infos, bouton);
    listeProduits.append(carte);
  }
}

function afficherPanier(): void {
  const estVide = panier.length === 0;
  if (messageVide) {
    messageVide.hidden = !estVide;
  }
  if (boutonVider) {
    boutonVider.disabled = estVide;
  }
  if (compteurPanier) {
    compteurPanier.textContent = String(nombreArticles(panier));
  }

  if (listePanier) {
    listePanier.innerHTML = "";
    for (const ligne of panier) {
      const li = document.createElement("li");

      const boutonMoins = document.createElement("button");
      boutonMoins.type = "button";
      boutonMoins.textContent = "-";
      boutonMoins.addEventListener("click", () => {
        panier = changerQuantite(panier, ligne.produit.id, -1);
        mettreAJour();
      });

      const quantiteSpan = document.createElement("span");
      quantiteSpan.textContent = ` ${ligne.quantite} `;

      const boutonPlus = document.createElement("button");
      boutonPlus.type = "button";
      boutonPlus.textContent = "+";
      boutonPlus.disabled = ligne.quantite >= ligne.produit.stock;
      boutonPlus.addEventListener("click", () => {
        panier = changerQuantite(panier, ligne.produit.id, 1);
        mettreAJour();
      });

      const infos = document.createElement("span");
      infos.textContent = ` ${ligne.produit.nom} : ${ligne.produit.prix * ligne.quantite} F CFA `;

      const boutonRetirer = document.createElement("button");
      boutonRetirer.type = "button";
      boutonRetirer.textContent = "Retirer";
      boutonRetirer.addEventListener("click", () => {
        panier = retirerDuPanier(panier, ligne.produit.id);
        mettreAJour();
      });

      li.append(boutonMoins, quantiteSpan, boutonPlus, infos, boutonRetirer);
      listePanier.append(li);
    }
  }

  const resume = resumeCommande(panier, codePromo);
  if (spanSousTotal) {
    spanSousTotal.textContent = String(resume.sousTotal);
  }
  if (spanRemise) {
    spanRemise.textContent = String(resume.remise);
  }
  if (spanLivraison) {
    spanLivraison.textContent =
      resume.livraison === 0 ? "Offerte" : `${resume.livraison} F CFA`;
  }
  if (spanTotal) {
    spanTotal.textContent = String(resume.total);
  }
}

function mettreAJour(): void {
  sauvegarder();
  afficherCatalogue();
  afficherPanier();
}

champRecherche?.addEventListener("input", afficherCatalogue);
selectCategorie?.addEventListener("change", afficherCatalogue);

selectTri?.addEventListener("change", () => {
  if (estTri(selectTri.value)) {
    triActuel = selectTri.value;
    afficherCatalogue();
  }
});

boutonVider?.addEventListener("click", () => {
  if (confirm("Voulez-vous vraiment vider le panier ?")) {
    panier = [];
    mettreAJour();
  }
});

formPromo?.addEventListener("submit", (event) => {
  event.preventDefault();
  const saisie = champPromo?.value ?? "";
  codePromo = saisie;
  if (messagePromo) {
    messagePromo.textContent = codeValide(saisie)
      ? "Code TERANGA10 appliqué : 10 % de remise."
      : "Code inconnu.";
  }
  afficherPanier();
});

mettreAJour();
