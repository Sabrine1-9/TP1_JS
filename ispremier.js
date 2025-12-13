function ispremier(n){
    if(n<2){
        return false
    }
 for(let i=n-1 ; i>1 ; i--){
  if(n % i === 0){
    return false
  }
 }
 return true 
}
console.log('0',ispremier(0))
console.log('3',ispremier(3))
