//fetch("https://jsonplaceholder.typicode.com/posts").then((response) => {
//return response.json().then((posts) => {
//console.log(posts);
//});
//});'
function fetchdata() {
  fetch("https://jsonplaceholder.typicode.com/posts?userId=2").then(
    (response) => {
      return response.json().then((posts) => {
        console.log(posts[0].id);
      });
    }
  );
}
fetchdata();
