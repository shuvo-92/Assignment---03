function validOtp(otp) {
    console.log("Your OTP:", otp)
    if (typeof otp !== "string") {
        return "Invalid"
    }
    if (otp.length === 8 && otp.startsWith("ph-")) {
        return true
    }
    // অথবা index ব্যবহার করে 🫡
    // if (otp.length === 8 && otp[0] === "p" && otp[1] === "h" && otp[2] === "-") {
    //     return true;
    // }
    return false;
}
console.log("ypur OTP is:", validOtp("ph-1098445"));