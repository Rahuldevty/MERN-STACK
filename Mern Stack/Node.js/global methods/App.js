let count = 0;
const interval = setInterval(() => {
  console.log("Hello");
  count++;
  if (count == 5) {
    clearInterval(interval);
  }
}, 1000);
setTimeout(() => {
  console.log("This msg will be delayed");
}, 5000);
