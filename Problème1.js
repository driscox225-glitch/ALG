const prompt = require('prompt-sync')();
// ============================================================
// PROBLÈME 1 : Somme des éléments distincts de deux ensembles
// ============================================================

/**
 * Calcule la somme des éléments présents dans l'un OU l'autre
 * des deux ensembles (différence symétrique).
 * @param {number[]} ens1 - Premier ensemble
 * @param {number[]} ens2 - Deuxième ensemble
 * @returns {number} La somme des éléments distincts
 */
function sommeElementsDistincts(ens1, ens2) {
    let somme = 0;

    // Éléments présents uniquement dans ens1
    for (let i = 0; i < ens1.length; i++) {
        if (!ens2.includes(ens1[i])) {
            somme += ens1[i];
        }
    }

    // Éléments présents uniquement dans ens2
    for (let i = 0; i < ens2.length; i++) {
        if (!ens1.includes(ens2[i])) {
            somme += ens2[i];
        }
    }

    return somme;
}

// ===================== TESTS =====================
const ensemble1 = [3, 1, 7, 9];
const ensemble2 = [2, 4, 1, 9, 3];

const resultat = sommeElementsDistincts(ensemble1, ensemble2);
console.log("Ensemble 1 :", ensemble1);
console.log("Ensemble 2 :", ensemble2);
console.log("Somme des éléments distincts :", resultat);
// → 13 (éléments 7, 2, 4)

// Autres tests
console.log(sommeElementsDistincts([1, 2, 3], [3, 4, 5]));     // 1+2+4+5 = 12
console.log(sommeElementsDistincts([], []));                    // 0
console.log(sommeElementsDistincts([1, 1, 2], [1, 2]));         // 0 (doublons ignorés)