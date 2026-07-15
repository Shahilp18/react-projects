import React from "react";
import { useState } from "react";

const Count = () => {
  const [count, setCount] = useState(0);

  const incCount = () => {
    if(count < 20){

        setCount(count + 1);
    }
  };

  const decCount = () => {
    if(count > 0){

        setCount(count - 1);
    }
  };
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Hello React!</h1>
      <h2>Count : {count}</h2>
      <button onClick={incCount}>Add</button>
      <br /> <br />
      <button onClick={decCount}>Subtract</button>
    </div>
  );
};

export default Count;
