function analyzeText(str) {
    console.log("Your given Input:", str);
    if (typeof str !== "string" || str.trim().length === 0) { // (১) স্ট্রিং টাইপ না হলে বা যদি খালি স্পেস দেয় তাহলে ইনভ্যালিড। trim() learn from internet.
        // trim সমস্ত স্পেস কেটে দেয় ।
        return "Invalid"
    }
    let textArray = str.split(" ");  // (২) স্ট্রিং কে অ্যারে বানালাম
    // console.log(textArray);

    let totalLetter = 0;  // (৪) variavle মোট অক্ষর ০। এখানে যোগ হবে এক এক করে।
    // লুপের আগে কারণ এটা লুপ কন্টিনিউ হতে দিবে না।

    let longWards = "";  // (৭) এখানে বড় শব্দের জন্য ফাঁকা রাখা।

    for (let text of textArray) {  // (৩) for of দিয়ে অ্যারে কে ভাঙা। স্পেস চলে গেলো।
        // console.log(text.length);
        totalLetter = totalLetter + text.length;  // (৫) মোট যত অক্ষর আছে এগুলোর লেন্থ যোগ

        if (longWards.length < text.length) {  // (৬)যতক্ষণ লুপ চলবে ততক্ষণ বড়শব্দ মানে প্রথমটাই এটাকে আবার চেক করা
            longWards = text;
        }
    }
    // console.log("Biggest letter in sentence:", longWards);
    // console.log("Total letter in sentence:", totalLetter);
    return {
        longwords: longWards, token: totalLetter
    };
}

// console.log(analyzeText("I am a little honest person"));
// console.log(analyzeText(5454955));
// console.log(analyzeText("             "));