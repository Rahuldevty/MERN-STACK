async function fetchAlbum() {
  try {
    const album = await fetch("https://jsonplaceholder.typicode.com/albums");
    const albumres = await album.json();
    console.log(albumres);
  } catch (error) {
    console.log(error);
  }
}
fetchAlbum();
