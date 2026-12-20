function findDuplicate(arr:number[]):void{
    for(let i=0;i<arr.length;i++){
        for(let j=i+1;j<arr.length;j++){
            if(arr[i]===arr[j]){
                console.log(arr[i])
                break
            }
        }
    }
}
findDuplicate([2,3,4,3,2])