// ===== Données de départ =====
const produits = [
    { id: 1, nom: 'Clavier', categorie: 'Accessoires', prix: 120, stock: 5 },
    { id: 2, nom: 'Souris', categorie: 'Accessoires', prix: 80, stock: 8 },
    { id: 3, nom: 'Écran', categorie: 'Informatique', prix: 900, stock: 0 },
    { id: 4, nom: 'Casque', categorie: 'Accessoires', prix: 240, stock: 3 }
  ];
  
  // ===== Fonctions =====
  function estValide(produit) {
    return Number.isFinite(produit.prix) && produit.prix >= 0 &&
           Number.isFinite(produit.stock) && produit.stock >= 0;
  }
  
  function produitsDisponibles(liste) {
    return liste.filter((p) => p.stock > 0);
  }
  
  function valeurStock(liste) {
    return liste.reduce((total, p) => total + p.prix * p.stock, 0);
  }
  
  function moinsCher(liste) {
    const dispo = produitsDisponibles(liste);
    if (dispo.length === 0) return null;
    return dispo.reduce((min, p) => (p.prix < min.prix ? p : min));
  }
  
  function resume(liste) {
    return liste.map((p) => `${p.nom} - ${p.prix} MAD - ${p.stock} unités`);
  }
  
  // ===== 1. Affichage du catalogue =====
  console.log('--- Catalogue ---');
  produits.forEach((p) => console.log(`${p.nom} : ${p.prix} MAD`));
  
  // ===== 2. Disponibilité =====
  const dispo = produitsDisponibles(produits);
  console.log('\n--- Disponibilité ---');
  console.log('Produits disponibles :', dispo.length);
  console.log(dispo.map((p) => p.nom).join(', '));
  
  // ===== 3. Valeur du stock =====
  console.log('\n--- Valeur du stock ---');
  console.log('Valeur du stock :', valeurStock(produits), 'MAD');
  
  // ===== 4. Prix minimal =====
  console.log('\n--- Moins cher disponible ---');
  const mc = moinsCher(produits);
  if (mc === null) {
    console.log('Aucun produit disponible.');
  } else {
    const { nom, prix } = mc; // déstructuration
    console.log(`${nom} (${prix} MAD)`);
  }
  
  // ===== 5. Résumé =====
  console.log('\n--- Résumé ---');
  resume(produits).forEach((ligne) => console.log(ligne));
  
  // ===== Tests imposés =====
  console.log('\n--- Tests ---');
  console.log('Écran dans disponibles ?', dispo.some((p) => p.nom === 'Écran'));
  const tousZero = produits.map((p) => ({ ...p, stock: 0 }));
  console.log('Stocks à zéro :', produitsDisponibles(tousZero).length, 'dispo ;', moinsCher(tousZero));
  console.log('Catalogue vide, valeur :', valeurStock([]));
  console.log('Données valides ?', produits.every(estValide));
  const plus10 = produits.map((p) => p.nom === 'Souris' ? { ...p, prix: p.prix + 10 } : p);
  console.log('Souris +10 MAD, valeur :', valeurStock(plus10), 'MAD');