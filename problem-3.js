function finalScore(omr) {
    console.log("Your Input:", omr);
    if (typeof omr !== "object" || Array.isArray(omr)) { // input যদি object না হয় তাইলে বাদ। আবার object হলো অ্যারে, তাই অ্যারে হলেও বাদ। 
        return "Invalid"
    }
    for (let num in omr) {  //object কে ভাঙতে হয় for in আর arry কে for of দিয়ে।
        // আর বক্স ব্র্যাকেট বা . দিয়ে object value পাওয়া যায় (video:9, module:16) 
        console.log("Given answer:");
        console.log("Right =", omr.right);
        console.log("Wrong =", omr.wrong);
        console.log("Skip =", omr.skip);

        const value = omr.right + omr.skip + omr.wrong;

        if (value != 100) {  //মোট প্রশ্ন সংখ্যা ১০০ এর ব্যাতিক্রম হলে Invalid
            return "Invalid"
        }

        let rightScore = omr.right * 1;
        let wrongScore = omr.wrong * 0.5;
        // let skipScore = omr.skip * 0;  // 0 উত্তর লাগবে না, তাই প্র্যয়োজন হবে না
        let finalScore = (rightScore - wrongScore);


        return Math.round(finalScore);
    }

}
console.log(finalScore({ "right": 67, "wrong": 23, "skip": 10 }));