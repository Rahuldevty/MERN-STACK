function fetchData(callback) {
  console.log("Fetching weather data...");
  setTimeout(() => {
    console.log("WEATHER FETCHED");
    callback();
  }, 2000);
}
function processData() {
  console.log("Process data");
}
fetchData(processData());
