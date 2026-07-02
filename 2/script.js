let input=document.querySelector("#inputtask")
let add=document.querySelector("#addtask")
let output=document.querySelector("#list")

add.addEventListener("click", function () {
    let a = input.value;
    if (a === "") {
        alert("Write something");
    }
    let x = document.createElement("ol");
    x.innerText=a
    output.appendChild(x);
    input.value = "";


 });
