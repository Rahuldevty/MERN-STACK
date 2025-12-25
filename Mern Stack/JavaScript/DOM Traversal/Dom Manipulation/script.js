const selectel = document.querySelector("[data-item=vegetable]");
const mainel = document.getElementsByClassName("nestedList");
selectel.innerHTML += "<br><h1>Potato</h1>";
selectel.style.background = "red";
selectel.style.color = "white";
console.log(selectel.innerText);
const para = document.createElement("p");
para.textContent = "Hello I am Rahul";
const app = document.querySelector("[data-item=intro]");
app.appendChild(para);
const el = document.createElement("li");
el.textContent = "hello rahul";
mainel[0].insertBefore(el, selectel);
mainel[0].replaceChild(para, el);
para.outerHTML = "<h1>RAHUL</h1>";
mainel[0].removeChild(selectel);
const box = document.getElementById("box");
const button = document.getElementById("change");

button.addEventListener("click", () => {
  // Toggle a class
  box.classList.toggle("red");

  // Add a class
  box.classList.add("border");

  // Remove a class
  box.classList.remove("blue");

  // Check if class exists
  if (box.classList.contains("square")) {
    console.log("It's still a square!");
  }
});
