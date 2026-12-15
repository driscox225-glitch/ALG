// ============================================================
// PROBLÈME 2 : Produit en points + test d'orthogonalité
// ============================================================

// ---------- VERSION 1 : PROCÉDURE (retour via objet) ----------
/**
 * Procédure qui calcule le produit scalaire et le stocke dans resultat.ps
 * @param {number[]} v1 - Vecteur 1
 * @param {number[]} v2 - Vecteur 2
 * @param {number} dim - Dimension des vecteurs
 * @param {object} resultat - Objet contenant la propriété ps
 */
function dot_product_procedure(v1, v2, dim, resultat) {
    resultat.ps = 0;
    for (let i = 0; i < dim; i++) {
        resultat.ps += v1[i] * v2[i];
    }
}

// ---------- VERSION 2 : FONCTION (retourne la valeur) ----------
/**
 * Fonction qui retourne le produit scalaire de deux vecteurs
 * @param {number[]} v1 - Vecteur 1
 * @param {number[]} v2 - Vecteur 2
 * @param {number} dim - Dimension des vecteurs
 * @returns {number} Le produit scalaire
 */
function dot_product(v1, v2, dim) {
    let ps = 0;
    for (let i = 0; i < dim; i++) {
        ps += v1[i] * v2[i];
    }
    return ps;
}

// ============================================================
// ALGORITHME PRINCIPAL : Tester n couples de vecteurs
// ============================================================
function testerOrthogonalite(couples) {
    console.log("=== TEST D'ORTHOGONALITÉ (avec FONCTION) ===\n");

    for (let k = 0; k < couples.length; k++) {
        const { v1, v2 } = couples[k];
        const dim = v1.length;
        const ps = dot_product(v1, v2, dim);

        console.log(`--- Couple n°${k + 1} ---`);
        console.log(`v1 = [${v1.join(", ")}]`);
        console.log(`v2 = [${v2.join(", ")}]`);
        console.log(`Produit scalaire = ${ps}`);

        if (ps === 0) {
            console.log("✅ Les vecteurs sont ORTHOGONAUX\n");
        } else {
            console.log("❌ Les vecteurs NE SONT PAS orthogonaux\n");
        }
    }
}

// ============================================================
// TESTS
// ============================================================
const couples = [
    { v1: [1, 0], v2: [0, 1] },      // orthogonaux → 0
    { v1: [1, 2], v2: [3, 4] },      // 3+8 = 11 → non
    { v1: [2, -3], v2: [3, 2] },     // 6-6 = 0 → orthogonaux
    { v1: [1, 1, 1], v2: [-1, 1, 0] } // -1+1+0 = 0 → orthogonaux
];

// Utilisation de la FONCTION
testerOrthogonalite(couples);

// ---------- Test de la PROCÉDURE ----------
console.log("=== TEST AVEC PROCÉDURE ===\n");
const resultat = { ps: 0 };  // objet passé "par référence"
dot_product_procedure([1, 2, 3], [4, 5, 6], 3, resultat);
console.log("Produit scalaire via procédure :", resultat.ps); // 32