import styles from "./userprof.module.css";
const App = () => {
  const containerStyle = {
    textAlign: "center",
    margin: "20px",
  };
  return (
    <div style={containerStyle}>
      <img
        src="https://cdn.pixabay.com/photo/2025/06/18/12/25/castle-9667123_1280.jpg"
        alt="image1"
        style={{
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          objectFit: "cover",
        }}
      ></img>
      <h2 className="name">RAHUL DEV T Y</h2>
      <p className={styles.hobbies}>Mern stack developer</p>
    </div>
  );
};
export default App;
