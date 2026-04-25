import {
  INCREMENT,
  DECREMENT,
  ADD_BY,
  USERS_REQUESTED,
  USERS_RECEIVED,
  USERS_FAILED
} from './actionType';

// Counter actions
export const increment = () => ({ type: INCREMENT });
export const decrement = () => ({ type: DECREMENT });
export const addBy = (n) => ({ type: ADD_BY, payload: n });

// Users actions
const usersRequested = () => ({ type: USERS_REQUESTED });
const usersReceived = (users) => ({ type: USERS_RECEIVED, payload: users });
const usersFailed = (error) => ({ type: USERS_FAILED, payload: error });

// Thunk action to fetch users
export const fetchUsers = () => {
  return async (dispatch) => {
    dispatch(usersRequested());
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) throw new Error('Failed to fetch users');
      const users = await response.json();
      dispatch(usersReceived(users));
    } catch (error) {
      dispatch(usersFailed(error.message));
    }
  };
};