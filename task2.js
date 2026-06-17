let num1 = prompt("Enter number one")
let oprator = prompt("select a oprator (+, -, *, /)")
let num2 = prompt("Enter second number")

num1=Number(num1)
num2=Number(num2)


switch (oprator) {
    case "+":
       console.log("additoin is =",num1+num2)
        
        break;
        
    case "-":
       console.log("subtraction is =",num1-num2)
        
        break;
    case "*":
        console.log("multiplication is =",num1+num2)
        
        break;
    case "/":
        if(num2 !==0){
       console.log("division is =",num1+num2)
        }
    else{
        result="Eror! zero is not allowed"

    }
        break;

    default:
        console.log("invalid input")
        break;
    
    
}