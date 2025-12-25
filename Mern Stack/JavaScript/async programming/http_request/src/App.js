const App = () => {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response) => {
      return response.then((posts) => {
        console.log("Posted Successfully", posts);
      });
    })
    .catch((error) => {
      console.log("Error in loading", error);
    });
};

export default App;
