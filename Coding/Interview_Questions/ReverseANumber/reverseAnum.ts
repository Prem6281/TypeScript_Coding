function reverseAnum1(num:number):number

{
let reverse:number=0;
while(num>0){
let digit:number=num%10;
reverse=reverse*10+digit;
num=Math.floor(num/10);
}
return reverse;
}

console.log(reverseAnum1(567891));