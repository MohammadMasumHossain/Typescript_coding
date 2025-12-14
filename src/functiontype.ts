const myfun =(a:number,b:number , c:string="true"):number=>{
   return a*b
}
myfun(3,4);

// this is function type and here "c value is defalut , we can also use optional type by use ? "



let add :(a:number, b:number , c:string)=>number;


add =(a:number, b:number, c:string)=>{
    if(c==="added"){
        return a+b;
    }
    else {
        return a-b;
    }
    
}

add(4,2,"added")