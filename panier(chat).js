let panier = [];

// 1. Ajouter un article au panier
function addItem(nom, prix) {
    panier.push({ nom: nom, prix: prix });
    console.log(`✔ ${nom} ajouté au panier.`);
}

// 2. Supprimer un article par son nom
function removeItem(nom) {
    let index = panier.findIndex(item => item.nom === nom);

    if (index !== -1) {
        panier.splice(index, 1);
        console.log(`❌ ${nom} supprimé du panier.`);
    } else {
        console.log(`⚠ L'article "${nom}" n'existe pas dans le panier.`);
    }
}

// 3. Calculer le total des prix
function total() {
    let somme = panier.reduce((acc, item) => acc + item.prix, 0);
    console.log(`💰 Total du panier : ${somme} MAD`);
    return somme;
}

// 4. Afficher la liste des articles
function list() {
    console.log("🛒 Contenu du panier :");
    if (panier.length === 0) {
        console.log("Le panier est vide.");
        return;
    }

    panier.forEach(item => {
        console.log(`- ${item.nom} : ${item.prix} MAD`);
    });
}

addItem("pomme",5);
addItem("lait",10);
addItem("frommage",20);

list();
total();
removeItem("lait");
list();
total();