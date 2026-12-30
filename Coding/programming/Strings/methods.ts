let str:string="prem chand!";

//1. Finding the length 
console.log(`length of the String:  ${str.length}`)

//2. Uppercase and Lowercase
console.log(`Convert to UpperCase: ${str.toUpperCase()}`)
console.log(`Convert to LowerCase: ${str.toLowerCase()}`)

//3. CharAt(index) and indexof(string)
console.log(`charAt: ${str.charAt(4)}`)
console.log(`indexofmethod  ${str.indexOf("chand")}`)

//4. Substring
console.log(`Substring  ${str.substring(0,9)}`)

//includes()
console.log(`include in string:  ${str.includes("surya")}`)
console.log(`include in string:  ${str.includes("CHAND")}`)

//6. startswith() and endswith()
console.log(`Strats with:  ${str.startsWith("p")}`)
console.log(`Ends  with:  ${str.endsWith("!")}`)


//7. replace()
console.log(`replace with:  ${str.replace("prem","Surynaryana prem")}`)

//8. Split()- Break the string into the mutiple parts based on the delimeter, returns an array
console.log("Original String: " +str)

let words: string[] = str.split(" ");
console.log("Split:", words);


//9. trim(), trimstart(), trimEnd()

let mystring="   leaning TyprScript  "
console.log(`OrginalSTring:    ${mystring.length}`)
console.log(`trim:    ${mystring.trim().length}`)
console.log(`trimstart:    ${mystring.trimStart().length}`)
console.log(`trimEnd:    ${mystring.trimEnd().length}`)


//10. Concat()

let str1="welocome"
let str2="Hyderabad"
console.log(`After Concatination:  ${str1.concat(str2)}`)
console.log(`After Concatination:  ${"prem".concat(str2)}`)






