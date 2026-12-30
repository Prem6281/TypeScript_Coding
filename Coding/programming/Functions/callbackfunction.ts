
// This function this take callback function as an parameter
function classDetails(section:string, roomno:number, studentdetails:(name:string,gender:string)=>void)
{
console.log(section,roomno)
studentdetails("premchand","male") //excecuting the Callback function
}



// call back function
function showDetails(name:string,gender:string)
{
    console.log(name,gender)
}


// calling the function by passing the call back function
classDetails("A-section",108,showDetails)