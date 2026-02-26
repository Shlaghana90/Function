const messages = {
    arrow: "Arrow Function uses => syntax. Example: const add = (a,b) => a+b;",
    parameter: "Parameter is variable in function. Argument is the value passed.",
    return: "Return keyword sends value back from a function.",
    anonymous: "Anonymous function is a function without a name.",
    callback: "Callback function is passed as argument to another function."
};

function showMessage(type) {
    document.getElementById("homePage").style.display = "none";
    document.getElementById("messagePage").style.display = "block";

    document.getElementById("output").innerText = messages[type];
}

function goBack() {
    document.getElementById("messagePage").style.display = "none";
    document.getElementById("homePage").style.display = "block";
}