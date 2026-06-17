let grade = prompt("enter your grade ")

switch (grade) {
    case "A":
        console.log("excellent")
        break;
    case "B":
        console.log("very good")
        break;
    case "C":
        console.log("good")
        break;
    case "D":
        console.log("needs improvement")
        break;
    case "F":
        console.log("Failed")
        break;
    

    default:
        console.log("invaild input")
        break;
}