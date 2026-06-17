let months = prompt("Enter any digit from 1 to 12")

months=Number(months)

switch (months) {
    case 1:
        console.log("it is junuary")
        break;
    case 2:
        console.log("it is febuary")
        break;
    case 3:
        console.log("it is march")
        break;
    case 4:
        console.log("it is april")
        break;
    case 5:
        console.log("it is may")
        break;
    case 6:
        console.log("it is june")
        break;
    case 7:
        console.log("it is july")
        break;
    case 8:
        console.log("it is august")
        break;
    case 9:
        console.log("it is septumber")
        break;
    case 10:
        console.log("it is octumber")
        break;
    case 11:
        console.log("it is november")
        break;
    case 12:
        console.log("it is december")
        break;


    default:
        console.log("invaild input")
        break;
}