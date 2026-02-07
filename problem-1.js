function newPrice(currentPrice, discount) {
    console.log("Your given Price:", currentPrice);
    console.log("Your discount percentage:", discount);
    if (typeof currentPrice !== "number" || typeof discount !== "number" || discount < 0 || discount > 100) {

        return "Invalid"
    }
    const discountPrice = (currentPrice * discount / 100);
    const newPrice = currentPrice - discountPrice;
    return newPrice.toFixed(3);

    // if এর মাঝে && আর || এর একটু ঝামেলা ছিলো। দাম আর ডিস্কাউন্ট এর মাঝে যেকোনো একটা নাম্বার ছাড়া হলেই ইনভ্যালিড। 
    // এখন ডিস্কাউন্টের মাঝে হয় সংখ্যা এটা হবে,    ০ থেকে বড় নাইলে ১০০ থেকে ছোট। এখানে && দিয়ে ঝামেলা পাকাই দিছিলাম। 🥲 কোনো সংখ্যা যদি ০ থেকে ছোট হয় , তাইলে একইসাথে ১০০ থেকে বড় হইববো কেম্নে? 🫡.
    // দুইটাই পূরণ করলো। এখন দুইটার মাঝে দিয়ে দিছি &&। অথচ দুইটার মাঝে একটা না হইলেই তো বাদ। 🥶
}
