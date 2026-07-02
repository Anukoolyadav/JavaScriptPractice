let input = document.querySelector("#inputtask");
let add = document.querySelector("#addtask");
let output = document.querySelector("#list");

add.addEventListener("click", function () {
  let a = input.value;
  if (a === "") {
    alert("Write something");
    return;
  }

  let x = document.createElement("li");
  x.innerText = a;

  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "❌";
  deleteBtn.addEventListener("click", function () {
    x.remove();
  });

  let completeBtn = document.createElement("button");
  completeBtn.innerText = "✅";
  completeBtn.addEventListener("click", function () {
      x.classList.toggle("done");
  });

  x.appendChild(deleteBtn);
  x.appendChild(completeBtn); // ✅ typo fix
  output.appendChild(x);
  input.value = "";
});
