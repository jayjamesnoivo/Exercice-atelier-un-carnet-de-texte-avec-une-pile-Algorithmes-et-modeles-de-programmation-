# Atelier — Un carnet de texte avec une pile

Nom : Jeremy-James Noivo
Cours : Algorithmes et modèles de programmation
Date : 13 décembre 2026

## 1. Trace des modifications

Le texte initial du carnet est "Bonjour".

La pile est représentée du sommet vers le fond.
La première valeur à gauche représente le sommet de la pile.

| Action | Texte courant | Contenu de la pile | Sommet |
|---|---|---|---|
| Création du carnet | Bonjour | [] | Aucun |
| Modification 1 | Salut | [Bonjour] | Bonjour |
| Modification 2 | Bonsoir | [Salut, Bonjour] | Salut |
| Modification 3 | Bonne nuit | [Bonsoir, Salut, Bonjour] | Bonsoir |
| Annulation 1 | Bonsoir | [Salut, Bonjour] | Salut |
| Annulation 2 | Salut | [Bonjour] | Bonjour |
| Nouvelle modification | Au revoir | [Salut, Bonjour] | Salut |

## 2. Résultats des tests obligatoires

| Test | Résultat attendu | Résultat obtenu |
|---|---|---|
| 1. Annuler dans un carnet neuf | Retourne false et conserve le texte initial. | Conforme — Réussi |
| 2. Modifier une fois, puis annuler | Retourne true et retrouve le texte initial. | Conforme — Réussi |
| 3. Modifier plusieurs fois | Les annulations permettent de revenir au texte initial. | Conforme — Réussi |
| 4. Annuler avec un historique épuisé | Retourne false et conserve le texte courant. | Conforme — Réussi |
| 5. Modifier vers une chaîne vide | La chaîne vide est acceptée et la modification peut être annulée. | Conforme — Réussi |
| 6. Fournir deux fois le même texte | Retourne false sans modifier l'historique. | Conforme — Réussi |
| 7. Modifier après une annulation | La nouvelle modification peut être annulée correctement. | Conforme — Réussi |
| 8. Fournir un mauvais type de texte | Une TypeError est déclenchée et l'état du carnet est conservé. | Conforme — Réussi |
| 9. Utiliser deux carnets indépendants | Chaque carnet conserve son propre texte et son propre historique. | Conforme — Réussi |

Les 9 tests obligatoires ont été exécutés avec la commande
node demo.mjs et ont tous réussi.

## 3. Questions d'analyse

### Pourquoi utiliser une pile ?

Une pile permet de retrouver les modifications dans l'ordre
inverse de leur réalisation.

Elle fonctionne selon le principe LIFO (Last In, First Out),
ce qui signifie que le dernier élément ajouté est le premier
élément retiré.

Ce fonctionnement est adapté à l'annulation des modifications
dans un carnet de texte.

### Que représente chaque valeur de l'historique ?

Chaque valeur de l'historique représente une ancienne version
complète du texte.

Avant chaque modification effective, le texte courant est
enregistré dans la pile avec la méthode push().

Lors d'une annulation, la méthode pop() permet de récupérer
et de retirer la dernière version enregistrée.

### Quels sont les coûts des fonctions ?

- creerEditeur() : O(1), car elle crée un objet et une pile vide.
- lireTexte() : O(1), car elle retourne le texte courant.
- modifierTexte() : O(n) dans le pire cas, car la comparaison
  des deux chaînes peut nécessiter de parcourir leurs caractères.
  L'ajout dans la pile avec push() est en O(1).
- annuler() : O(1), car isEmpty() et pop() sont des opérations
  à coût constant avec la liste chaînée utilisée.

La variable n représente la longueur des textes comparés.

Les chaînes de caractères sont immuables en JavaScript.
Leur affectation ne nécessite pas de copier chaque caractère.

Concernant la mémoire, chaque modification effective ajoute
une ancienne version du texte dans l'historique.

Le coût mémoire dépend donc du nombre de versions conservées
et de la longueur de ces textes.

## 4. Conclusion

Le carnet de texte permet de modifier un texte, d'annuler
une ou plusieurs modifications et de gérer les cas particuliers
demandés dans l'énoncé.

L'utilisation d'une pile permet de conserver les anciennes
versions du texte et de les récupérer dans le bon ordre.

Les 9 tests obligatoires ont réussi.