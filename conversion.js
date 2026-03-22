let textbox=document.getElementById("usdAmount");
let getMoney=()=>
{
    try{
        let s1=textbox.value;
        if(s1===""){
            throw new Error("empty value");
        }
        let n1=Number(s1);
        if(Number.isNaN(n1)){
            throw new Error("invalid input");
        }
        if(n1<=0){
            throw new Error("invalid input");
        }
        fetchRate(n1);
    }
    catch(err){
        alert(err);
        return;
    }
}
let fetchRate=(n1)=>{
    fetch(`https://api.exchangerate-api.com/v4/latest/USD`)
    .then((response)=> response.json())
    .then((data)=>showAmount(data,n1))
    .catch((err)=>alert(err));
   
}
let showAmount=(data,n1)=>{
 let amount =n1*data.rates.INR;
 amount=amount.toFixed(2);
 let amountbox=document.getElementById("result");
  amountbox.innerText="TotalAmount is Rs"+amount;
}