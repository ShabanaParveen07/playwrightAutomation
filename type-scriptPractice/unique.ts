let value: number[] = [2,3,4,2]


for (let i=0; i<value.length;i++){
    for(let j=i+1; j<value.length;j++){
        if(value[i]===value[j]){
            console.log(value[i])
            break;

        }
    }
}
