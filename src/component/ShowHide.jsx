import React, { useState } from "react";

const ShowHide = () => {
  const [show, setShow] = useState();
  return (
    <div>
      <input type={show ? "text" : "password"} placeholder="Enter Password" />
      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
    </div>
  );
};

export default ShowHide;
