// 2. Color change — har submit pe output ka color random ho jaye:
// javascript// Hint: Math.random() use kar, output.style.color badlo
// 3. Counter — kitni baar submit hua woh dikhao:
// javascript// Hint: ek variable bahar rakho — let count = 0; phir har click pe count++
let a = document.getElementById("inputbox");
let b = document.getElementById("submitbutton");
let output = document.getElementById("outputpara");
let c = document.querySelector("#clearbutton");

let count=0
b.addEventListener("click", function () {
    let t = a.value;
    if (t=== "") {
        setTimeout(function () {
            alert("Input is empty");
        }, 2000);
        return
    }
    count++;
    output.innerHTML = `<b>Hello</b> <i>${t}</i> — Submit #${count}`;
    output.style.color = `rgb(${Math.floor(Math.random() * 255)},${Math.floor(Math.random() * 255)},${Math.floor(Math.random() * 255)})`;
});

c.addEventListener("click", function () {
    a.value = ""
    output.innerText = "";
});