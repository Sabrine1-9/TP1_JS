// on cree un nombre aleatoir entre 0 et 10 
//3 essaie pour deviner
//isright(n)
//guess()
//math.random gerer un nombre
 function getrandomint(max){
    return Math.floor(Math.random()*(max+1))

 }
 const solution =getrandomint(10)
 console.log(solution)
function isright(n){
    return solution===n
}
function guess(){
    const number=prompt('entrez un chiffre')*1
    return isright(number)
}
for(i=0;i<3;i++){
    if(guess()){
        console.log('bravo')
        break;
    }else if(i===2){
        console.log('vous avez perdu')
    }
}