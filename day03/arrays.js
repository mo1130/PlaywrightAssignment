function arrays(){

    //let arr= [10, 20, 30, 20, 40, 10, 50];
   //let arr= [5, 3, 8, 3, 5, 9];
    let arr=[1, 2, 3, 4];
    //let arr=[7, 7, 7, 2];
    let sortedArr= arr.sort((a, b) => a - b);
    let hasDuplicate = false;

    for(let i=0; i<sortedArr.length; i++){
        if(sortedArr[i] === sortedArr[i+1] && sortedArr[i] !== sortedArr[i-1]){
            hasDuplicate = true;
            console.log("duplicate element- "+sortedArr[i]);
        }
}
    if(!hasDuplicate){
        console.log("No duplicate element");
    }
}

arrays();