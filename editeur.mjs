import { StackLL } from "./stack_linked_list.mjs";

export function creerEditeur(texteInitial = "") {
  if (typeof texteInitial !== "string") {
    throw new TypeError("Le texte initial doit être une chaîne.");
  }

  return {
    texte: texteInitial,
    historique: new StackLL(),
  };
}

export function lireTexte(editeur) {
  return editeur.texte;
}

export function modifierTexte(editeur, nouveauTexte) {
  // Vérifier que le nouveau texte est une chaîne.
  if (typeof nouveauTexte !== "string") {
    throw new TypeError("Le nouveau texte doit être une chaîne.");
  }

  // Ne rien modifier si le texte est identique.
  if (nouveauTexte === editeur.texte) {
    return false;
  }

  // Sauvegarder le texte actuel dans la pile.
  editeur.historique.push(editeur.texte);

  // Remplacer le texte actuel.
  editeur.texte = nouveauTexte;

  return true;
}

export function annuler(editeur) {
  // Vérifier si l'historique est vide.
  if (editeur.historique.isEmpty()) {
    return false;
  }

  // Récupérer la version précédente du texte.
  editeur.texte = editeur.historique.pop();

  return true;
}