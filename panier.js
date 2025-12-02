let panier=[];
let  s=0;
function additem(nom,prix){
    let obj={name:nom , price:prix}
    panier.unshift(obj);
}

 function removeitem(nom){
    //classique
     for(let i =0 ; i < panier.length ; i++){
         if (panier[i].name==nom)
             panier.splice(i);
     }
  //using filter  (creation dun nouveau tableau) 
  panier=panier.filter(obj=>panier.nom!==nom);
    }
 
 function total(){
   
    for(let i=0 ; i<panier.length ; i++){
        s+=panier[i].price;
      } 
      console.log(s);
}


function list(){
   for(let i=0 ; i<panier.length ; i++){
      console.log(panier[i].nom+","+panier[i].prix);
   
} 
}