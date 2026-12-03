function conditionalStatement(){
    let input= 15;

    if(input %2 ===0 && input > 0) {
        console.log("Input is a positive even number");
    } else if(input %2 !==0 && input > 0) {
        console.log("Input is a positive odd number");
    } else if(input %2 ===0 && input < 0) {
        console.log("Input is a negative even number");
    } else if(input %2 !==0 && input < 0) {
        console.log("Input is a negative odd number");
    }
    else {
        console.log("Input is not a valid number");
    }
}

conditionalStatement();

