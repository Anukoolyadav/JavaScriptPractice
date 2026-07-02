let input=document.querySelector("#inputtask")
let add=document.querySelector("#addtask")
let output=document.querySelector("#list")

add.addEventListener("click", function () {
    let a = input.value;
    if (a === "") {
        alert("Write something");
        return;
    }
    let x = document.createElement("li");
    x.innerText=a
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "❌";
    deleteBtn.addEventListener("click", function () {
      x.remove(); // ← poora li hata do
    });
    

    x.appendChild(deleteBtn); // button ko li ke andar daalo
    output.appendChild(x);
    input.value = "";
 });
