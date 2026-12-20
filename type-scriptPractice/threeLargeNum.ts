function largest(a:number,b:number,c:number):void{
    if(a>b && a>c){
        console.log('a is largest number')
    } else if(b>a && b>c){
        console.log('b is largest')
    } else{
        console.log('c is largest')
    }
}
largest(43,45,67)
