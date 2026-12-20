function reverseArray (arr:number[]):number[]{
    let result:number[] =[]
    for(let i = arr.length-1;i>=0;i-- ){
        result.push(arr[i]);
    }
    return result;
}
console.log(reverseArray([10,20,40,30]))