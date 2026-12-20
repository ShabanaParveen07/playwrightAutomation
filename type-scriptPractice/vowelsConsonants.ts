let word : string = 'Shabana Parveen'
let vowels =0
let consonants =0
word = word.toLowerCase()
for(let i =0; i<word.length;i++){
    let ch= word.charAt(i)
    if(ch=='a'|| ch=='e' || ch=='i'|| ch=='o'||ch=='u'){
        vowels++
    }
    else if(ch>='a'&&ch<='z'){
    consonants++
    }
}
console.log(vowels)
console.log(consonants)