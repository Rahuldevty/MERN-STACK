import React from "react";

const UserProfile = (props) => {
  console.log(props);
  return (
    <div style={{ border: "1px solid #ccc", padding: "20px" }}>
      <h2>{props.locn} profile</h2>
      <p>Hello I am {props.name}</p>
    </div>
  );
};

export default UserProfile;
