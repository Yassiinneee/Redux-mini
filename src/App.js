import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, addBy } from "./student/actions";

export default function App() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Redux Mini App</h1>

      <h2>Count: {count}</h2>

      <button onClick={() => dispatch(decrement())}>-</button>

      <button onClick={() => dispatch(increment())}>+</button>

      <button onClick={() => dispatch(addBy(5))}>+5</button>
    </div>
  );
}