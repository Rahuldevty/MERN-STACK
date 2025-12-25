let str1=prompt("Enter the String to be formatted")
console.log("1.Length\n2.Uppercase\n3.Lowercase\n4.Slice\n5.Replace\n6.Count of charcater\n7.Index\n8.Concatenation\n9.EXIT")
function length(word){
    return word.length
}
const Upper=(word)=>{
    return word.toUpperCase()
}
function Lower(word){
    return word.toLowerCase()
}
const Trim=(word)=>{
    let start=parseInt(prompt("Enter the starting Index"))
    let end=parseInt(prompt("Enter the end index"))
    if (start==end){
        console.log("Invalid Index")
    }else{
        return word.slice(start,end)
    }    
}
function Replac(word){
    let char_to_be_replace=prompt("Enter the character to be replaced")
    let char_to_replace=prompt("Enter the character to replace")
    return word.replace(char_to_be_replace,char_to_replace)
}
const indx=(word)=>{
    let chr=prompt("Enter the character to find the index")
    return word.indexOf(chr)
}
function concat(word){
    let word2=prompt("Enterr the string to be concatenated")
    return (word+word2)
}
const occ=(word)=>{
    let ch=prompt("Enter the character:")
    count=0
    for(let i=0;i<word.length;i++){
        if (word[i]==ch){
            count++
        }
    }
    return count
}
let a=0
while(a==0){
    let choice=parseInt(prompt("Enter your choice"))
    switch(choice){
        case 1:
            console.log(length(str1))
            break
        case 2:
            console.log(Upper(str1))
            break
        case 3:
            console.log(Lower(str1))
            break
        case 4:
            console.log(Trim(str1))
            break
        case 5:
            console.log(Replac(str1))
            break
        case 6:
            console.log(indx(str1))   
        case 7:
            console.log(concat(str1))     
        case 9:
            console.log(occ(str1))
            break
        case 10:
            a=1                        

    }
}