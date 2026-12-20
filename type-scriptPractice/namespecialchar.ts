/* let name1 :string = '#$%^&@shabana$%^&*'
let alphabets : string = ''
let specialCahrs : string =''
for (let ch of name1){
    if(/[a-zA-Z]/.test(ch)){
        alphabets +=ch
    }
    else{
        specialCahrs +=ch
    }
}
let result:string = alphabets+specialCahrs
console.log(result) */

// or 
function name2(str: string){
    let alphabets = str.replace(/[^a-zA-Z0-9]/g,'')
    let special = str.replace(/[a-zA-Z0-9]/g,'')
    return alphabets+special
}
console.log(name2('@#%shaba$%^na%^&*'))