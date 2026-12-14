# ÉNONCÉ Atelier — Un carnet de texte avec une pile

**Travail individuel · Séance de 3 heures**

**Remise sur Teams : dimanche 13 décembre 2026 à 23 h 59, heure de Montréal.**

## 1. À réaliser

Créez un carnet de texte en JavaScript, exécuté dans la console.

- Modifier le texte courant.
- Annuler la dernière modification.
- Annuler plusieurs modifications successives.
- Gérer les cas particuliers.

Chaque modification remplace le texte entier.

Utilisez la classe `StackLL` de `stack_linked_list.mjs`, déjà utilisée dans `reverse_string.mjs`. Réutilisez la pile du cours.

## 2. Fonctions demandées

| Fonction | Rôle | Retour |
| --- | --- | --- |
| `creerEditeur(texteInitial = "")` | Créer un carnet et son historique vide. Fonction fournie. | L’objet carnet. |
| `lireTexte(editeur)` | Lire le texte courant. Fonction fournie. | Le texte. |
| `modifierTexte(editeur, nouveauTexte)` | Modifier le texte et permettre son annulation. | `true` si le texte change, `false` sinon. |
| `annuler(editeur)` | Revenir à la version précédente. | `true` si une annulation a lieu, `false` sinon. |

Règles à respecter :

- Le texte initial n’est pas une modification à annuler.
- La chaîne vide `""` est autorisée.
- Un texte identique au texte courant ne change pas l’historique.
- Sans historique, `annuler` laisse le carnet inchangé.
- Un nouveau texte qui n’est pas une chaîne déclenche `TypeError`. Le carnet et l’historique restent inchangés.
- Chaque carnet possède son propre historique.
- Utilisez les méthodes publiques de la pile. Les changements de texte passent par les fonctions demandées.

## 3. Point de départ

Placez ces cinq fichiers dans le même dossier.

| Fichier | Contenu |
| --- | --- |
| `linked_list.mjs` | La liste chaînée du cours, à copier. |
| `stack_linked_list.mjs` | La pile `StackLL` du cours, à copier. |
| `editeur.mjs` | Les fonctions du carnet. |
| `demo.mjs` | Les appels, les affichages et les tests. |
| `analyse.md` | Votre trace et vos réponses courtes. |

Dans `stack_linked_list.mjs`, remplacez le chemin de l’import par :

```javascript
import { LinkedList } from "./linked_list.mjs";
```

La classe `StackLL` est déjà exportée. Ses méthodes sont :

| Méthode | Rôle |
| --- | --- |
| `push(valeur)` | Ajouter une valeur au sommet. |
| `pop()` | Retirer et retourner la valeur au sommet. |
| `peek()` | Lire la valeur au sommet sans la retirer. |
| `getSize()` | Obtenir le nombre de valeurs. |
| `isEmpty()` | Vérifier si la pile est vide. |
| `clear()` | Vider la pile. |
| `print()` | Afficher la pile dans la console, du sommet vers le fond. |

Dans cette pile, `pop()` et `peek()` retournent `null` si elle est vide.

Copiez ce squelette dans `editeur.mjs`.

```javascript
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
  // À compléter.
  throw new Error("modifierTexte reste à compléter.");
}

export function annuler(editeur) {
  // À compléter.
  throw new Error("annuler reste à compléter.");
}
```

Remplacez les deux exceptions « reste à compléter » par votre traitement.

Importez les fonctions dans `demo.mjs` :

```javascript
import {
  creerEditeur,
  lireTexte,
  modifierTexte,
  annuler,
} from "./editeur.mjs";

// Ajoutez vos appels et vos vérifications ici.
```

Lancez vos vérifications dans le terminal :

```bash
node demo.mjs
```

## 4. Indices de réflexion

Avant de coder, posez-vous ces questions :

1. Après une modification, quel texte doit pouvoir être retrouvé ?
2. À quel moment faut-il conserver cette information ?
3. Quelle opération de pile retrouve l’information la plus récente ?
4. Comment distinguer une pile vide d’un historique contenant `""` ?
5. Dans `reverse_string.mjs`, qu’est-ce qui contrôle l’arrêt des retraits ?

Préparez une trace sur papier : trois modifications, deux annulations, puis une nouvelle modification.

Indiquez le texte courant et le contenu de la pile après chaque action. Précisez le sommet.

## 5. Vérifications obligatoires

Testez au moins ces situations :

1. Annuler dans un carnet neuf.
2. Modifier une fois, puis annuler.
3. Modifier plusieurs fois, puis revenir au texte initial.
4. Annuler alors que l’historique est épuisé.
5. Modifier vers `""`, puis annuler.
6. Fournir deux fois le même texte.
7. Modifier après une annulation, puis annuler cette nouvelle modification.
8. Fournir un mauvais type de texte et vérifier que l’état est conservé.
9. Utiliser deux carnets indépendants.

Dans `analyse.md`, indiquez le résultat attendu et le résultat obtenu pour chaque test.

Répondez aussi brièvement :

- Pourquoi utiliser une pile ?
- Que représente chaque valeur de l’historique ?
- Quels sont les coûts de vos fonctions ? Tenez compte des opérations de pile et des textes manipulés.

## 6. Facultatif — Rétablir

- Ajoutez une seconde pile `StackLL`, propre à chaque carnet.
- Créez `retablir(editeur)` pour réappliquer une modification annulée.
- Retournez `true` si le rétablissement a lieu, `false` sinon.
- Une nouvelle modification effective rend les anciens rétablissements indisponibles.
- Une demande identique ou de mauvais type conserve les historiques.
- Ajoutez des tests alternant annulation, rétablissement et modification.

Terminez et vérifiez la partie obligatoire avant ce prolongement.

## 7. Remise

Déposez **une archive ZIP** dans le devoir Teams.

- Nom : `NOM_Prenom_AtelierPiles.zip`.
- Incluez les cinq fichiers indiqués en section 3.
- Inscrivez votre nom et votre prénom dans `analyse.md`.
- Vérifiez que `node demo.mjs` fonctionne avec les fichiers de l’archive.

**Date limite : dimanche 13 décembre 2026 à 23 h 59, heure de Montréal.**
