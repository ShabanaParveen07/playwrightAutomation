function swap(a:number,b:number): void{
    let temp: number
    temp =a;
    a=b;
    b=temp;
    console.log('after swapping',a,b)
}
swap(12,20)