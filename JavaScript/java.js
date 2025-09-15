function Alert() {
    alert('Button clicked!');
}

function Text() {
    document.getElementById('text').innerText = 'Text has changed!';
}

function Name() {
    let name = prompt("What is your name?");
    if(name){
        document.getElementById("greeting").innerText = "Hello, " + name + "!";
     }
    else {
        document.getElementById("greeting").innerText = "You didn't enter a name.";
     }
}

function Numbers() {
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);

    if (!isNaN(a) && !isNaN(b)){
        document.getElementById("result").innerText = "Result:" + (a+b);
    }
    else {
        document.getElementById("result").innerText = "Please enter valid number.";
    }
    
}

function showDateTime() {
    document.getElementById("datetime").innerText = new Date().toString();
}