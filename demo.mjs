import {
  creerEditeur,
  lireTexte,
  modifierTexte,
  annuler,
} from "./editeur.mjs";

import assert from "node:assert/strict";

// Test 1 : Annuler dans un carnet neuf.
console.log("Test 1 : Annuler dans un carnet neuf");

const carnet1 = creerEditeur("Bonjour");

assert.equal(annuler(carnet1), false);
assert.equal(lireTexte(carnet1), "Bonjour");
assert.equal(carnet1.historique.getSize(), 0);

console.log("Test 1 réussi\n");


// Test 2 : Modifier une fois, puis annuler.
console.log("Test 2 : Modifier une fois, puis annuler");

const carnet2 = creerEditeur("Bonjour");

assert.equal(modifierTexte(carnet2, "Salut"), true);
assert.equal(lireTexte(carnet2), "Salut");
assert.equal(annuler(carnet2), true);
assert.equal(lireTexte(carnet2), "Bonjour");

console.log("Test 2 réussi\n");


// Test 3 : Modifier plusieurs fois et revenir au texte initial.
console.log("Test 3 : Plusieurs modifications");

const carnet3 = creerEditeur("A");

modifierTexte(carnet3, "B");
modifierTexte(carnet3, "C");
modifierTexte(carnet3, "D");

assert.equal(annuler(carnet3), true);
assert.equal(lireTexte(carnet3), "C");

assert.equal(annuler(carnet3), true);
assert.equal(lireTexte(carnet3), "B");

assert.equal(annuler(carnet3), true);
assert.equal(lireTexte(carnet3), "A");

console.log("Test 3 réussi\n");


// Test 4 : Annuler lorsque l'historique est épuisé.
console.log("Test 4 : Historique épuisé");

assert.equal(annuler(carnet3), false);
assert.equal(lireTexte(carnet3), "A");
assert.equal(carnet3.historique.getSize(), 0);

console.log("Test 4 réussi\n");


// Test 5 : Modifier vers une chaîne vide, puis annuler.
console.log("Test 5 : Chaîne vide");

const carnet5 = creerEditeur("Bonjour");

assert.equal(modifierTexte(carnet5, ""), true);
assert.equal(lireTexte(carnet5), "");
assert.equal(annuler(carnet5), true);
assert.equal(lireTexte(carnet5), "Bonjour");

// Vérifier aussi qu'une chaîne vide peut être restaurée.
modifierTexte(carnet5, "");
modifierTexte(carnet5, "Salut");

assert.equal(annuler(carnet5), true);
assert.equal(lireTexte(carnet5), "");

console.log("Test 5 réussi\n");


// Test 6 : Fournir deux fois le même texte.
console.log("Test 6 : Texte identique");

const carnet6 = creerEditeur("Bonjour");

assert.equal(modifierTexte(carnet6, "Salut"), true);
assert.equal(modifierTexte(carnet6, "Salut"), false);
assert.equal(carnet6.historique.getSize(), 1);
assert.equal(lireTexte(carnet6), "Salut");
assert.equal(annuler(carnet6), true);
assert.equal(lireTexte(carnet6), "Bonjour");

console.log("Test 6 réussi\n");


// Test 7 : Modifier après une annulation.
console.log("Test 7 : Modifier après une annulation");

const carnet7 = creerEditeur("A");

modifierTexte(carnet7, "B");
modifierTexte(carnet7, "C");

assert.equal(annuler(carnet7), true);
assert.equal(lireTexte(carnet7), "B");

assert.equal(modifierTexte(carnet7, "D"), true);
assert.equal(lireTexte(carnet7), "D");

assert.equal(annuler(carnet7), true);
assert.equal(lireTexte(carnet7), "B");

console.log("Test 7 réussi\n");


// Test 8 : Fournir un mauvais type de texte.
console.log("Test 8 : Mauvais type de texte");

const carnet8 = creerEditeur("Bonjour");

modifierTexte(carnet8, "Salut");

const tailleAvant = carnet8.historique.getSize();
const sommetAvant = carnet8.historique.peek();

assert.throws(() => {
  modifierTexte(carnet8, 123);
}, TypeError);

assert.equal(lireTexte(carnet8), "Salut");
assert.equal(carnet8.historique.getSize(), tailleAvant);
assert.equal(carnet8.historique.peek(), sommetAvant);

assert.equal(annuler(carnet8), true);
assert.equal(lireTexte(carnet8), "Bonjour");

console.log("Test 8 réussi\n");


// Test 9 : Utiliser deux carnets indépendants.
console.log("Test 9 : Deux carnets indépendants");

const carnetA = creerEditeur("Texte A");
const carnetB = creerEditeur("Texte B");

modifierTexte(carnetA, "Nouveau texte A");
modifierTexte(carnetB, "Nouveau texte B");

assert.notEqual(carnetA.historique, carnetB.historique);

assert.equal(annuler(carnetA), true);
assert.equal(lireTexte(carnetA), "Texte A");
assert.equal(lireTexte(carnetB), "Nouveau texte B");
assert.equal(carnetB.historique.getSize(), 1);

assert.equal(annuler(carnetB), true);
assert.equal(lireTexte(carnetB), "Texte B");

console.log("Test 9 réussi\n");


// Résultat final.
console.log("Les 9 tests obligatoires sont réussis !");