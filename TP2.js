//Exercice 1
const prenom =["ali","sara","mohamed","yassine"];

function capitalize(name) {
    
    return name[0].toUpperCase() + name.slice(1)
}

const ann =function(prenom){
 
   return  prenom.map( prenom=>capitalize(prenom));  
}

const afficher=()=>console.log(ann(prenom));

afficher(prenom);

// Exercice 2

const produits =[{nom:"Pomme",prix:3},
{nom:"Banane",prix:2},
{nom:"Kiwi",prix:5},
{nom:"Mangue",prix:8}];
console.log(produits);
function filtrerProduits(tableau,callback){
    return tableau.filter(callback);
}

const x=filtrerProduits(produits,function(tab){
    return tab.prix<5;
});

  const affiche=()=>console.log(x);
  affiche();

//Exercice 3

const notes=[12,8,15,17,9,14,19];
function moyenne(notes){
 somme=notes.reduce(function(acc,val){
    return acc+val ;},0);
    return somme/notes.length;
 }
 //console.log(moyenne(notes));

const filtr =notes.filter(function(a){
    return a>=10;
});
const aficher=()=>{
    console.log("Notes valides:",filtr);
    console.log("moyenne :",moyenne(notes));

};
aficher();
