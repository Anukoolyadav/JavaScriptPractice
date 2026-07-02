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

input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        add.click();
    }
});

// input.addEventListener('mouseover', function () {
//     input.style.border=2;
// })
input.addEventListener('focus', function () {
    input.style.border = "12px solid red";
})

input.addEventListener('blur', function () {
    input.style.border = "";
})

output.addEventListener("mouseover", function (e) {
    if (e.target.tagName === "LI" || e.target.tagName==="BUTTON") {
        e.target.closest("li").style.backgroundColor = "lightyellow";
    }
});
output.addEventListener("mouseout", function (e) {
  if (e.target.tagName === "LI" || e.target.tagName==="BUTTON") {
    e.target.closest("li").style.backgroundColor = "";
  }
});
