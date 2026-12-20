//import { reverse } from "node:dns";

function reverseString(s:string):string{
    let reverse = ''
    for (let i=s.length-1;i>=0;i--){
        reverse =reverse+s[i]
    }
    return reverse;
}
console.log(reverseString('shabana'))