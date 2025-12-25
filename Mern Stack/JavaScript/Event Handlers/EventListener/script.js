const myBtn = document.getElementById("btn1");
const removeBtn = document.getElementById("removebtn");
const outer = document.getElementById("outer");
const btn = document.getElementById("btn");

outer.addEventListener("click", () => {
  alert("Outer div clicked!");
});

btn.addEventListener("click", (event) => {
  event.stopPropagation(); // 💥 Stops the event from reaching the outer div
  alert("Button clicked!");
});

// Create the named function (you must reuse this for removal)
function handleClick() {
  alert("Button clicked!");
}

// Add the listener
myBtn.addEventListener("click", handleClick);

// Remove the listener when the removeBtn is clicked
removeBtn.addEventListener("click", () => {
  myBtn.removeEventListener("click", handleClick);
  alert("Click event removed from button.");
});
