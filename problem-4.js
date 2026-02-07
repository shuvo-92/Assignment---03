function gonoVote(array) {
    // console.log(array);
    if (!Array.isArray(array)) { //অ্যারে না হলে Invalid
        return "Invalid"
    }
    let haVote = 0;
    let naVote = 0;
    for (let arr of array) {  // array কে ভাঙা for of দিয়ে
        // console.log(arr);
        if (arr === "ha") {
            haVote = haVote + 1;
        }
        if (arr === "na") {   // একইভাবে 
            naVote = naVote + 1;
        }
    }
    
    // লুপ এখানে শেষ।

    console.log("Ha vote total:", haVote);  // দেখালাম কয়টা হ্যাঁ
    console.log("Ha vote total:", naVote);

    if (haVote > naVote) {
        return true;
    }
    else if (haVote === naVote) {
        return "equal";
    }
    else {
        return false;
    }

}
console.log(gonoVote(["ha", "na", , "ha", "na", "ha", "ha", "na", "ha", "na", "ha", "na", "ha", "ha", "na", "ha"]));
console.log(gonoVote(["ha", "ha", "ha", "na"]));

