const myPromise = new Promise((resolve, reject) => {
  let result = true;
  if (result) {
    resolve("SUCCESS");
  } else {
    reject("FAILED");
  }
});
myPromise
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("OPERATION COMPLETED");
  });
