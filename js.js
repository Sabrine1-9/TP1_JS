let s=0;
let books=[
    {id:1,titre:"Clean Code",auteur :"R.martin",prix:250,stock:12},
     {id:2,titre:"You Don't Know JS",auteur:"Kyle Simpson",prix:180,stock:5},
     {id:3,titre:"Eloquent javaScript",auteur:"Marjin Haverbeke",prix:150,stock:0}
];
   ////////////
function addBook(titre,auteur,prix,stock){
    max=0;
     for(let i =0 ; i < books.length ; i++){
       if(books[i].id>max) 
        max=books[i].id +1;
     }
     let obj={id:max, titre:titre,auteur:auteur,prix:prix,stock:stock}
      books.push(obj);
}
    ////////////
function getBooksByAuthor(auteur){
    let bookss=books.filter(obj=>obj.auteur==auteur);
   for(let i =0 ; i < bookss.length ; i++){
    console.log(bookss[i].titre);}
   }    
   ////////////
   function valeurStock(){
    for(let i=0;i<books.length ;i++){
        s+=(books[i].prix * books[i].stock);
    }
    console.log(s);
   }
   ////////////
   function updateStock(id,newStock){
    for(let i=0 ; i<books.length ; i++){
        if(books[i].id==id){
            books[i].stock=newStock;
        }
    }
   }
   //////////// trie decroissant (b.prix-a.prix)
   function sortByPrice(){
    books.sort((a,b)=>a.prix - b.prix);
   }