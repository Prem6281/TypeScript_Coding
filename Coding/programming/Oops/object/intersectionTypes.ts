type personal={
name:string;
age:number
}

type contact={
email:string,
phNumber:number
}


type Candidate= personal & contact &
{
    getContactInfo:()=>string;
}

let cand:Candidate ={

name:"prem",
age:21,
email:"prem@123",
phNumber:62814,
getContactInfo:function(){
    return `${this.name} can be can be contacted to ${this.email}`
}
}

console.log(cand.getContactInfo())