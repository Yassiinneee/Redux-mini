import { INCREMENT, DECREMENT, ADD_BY } from "./actionType";

export const increment = () => {
  return {
    type: INCREMENT
  };
};

export const decrement = () => {
  return {
    type: DECREMENT
  };
};

export const addBy = (payload) => {
  return {
    type: ADD_BY,
    payload: payload
  };
};