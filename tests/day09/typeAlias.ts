
type paymentMethod= "UPI" | "Credit Card" | "Paypal";


function makeAPayment(method: paymentMethod){

    if(method === "UPI"){
        console.log("Payment method is UPI");
    }
    else if(method === "Credit Card"){
        console.log("Payment method is Credit Card");
    }
    else if(method === "Paypal"){
        console.log("Payment method is Paypal");
    }
    else{
        console.log("invalid payment method");
    }

}

    makeAPayment("UPI");
    makeAPayment("Credit Card");

