// reducer.js

import {
  INCREMENT,
  DECREMENT,
  ADD_BY,
  USERS_REQUESTED,
  USERS_RECEIVED,
  USERS_FAILED
} from './actionType';

const initialState = {
  count: 0,
  users: {
    loading: false,
    list: [],
    error: null,
  },
};

export default function reducer(state = initialState, action) {
  switch (action.type) {
    case INCREMENT:
      return { ...state, count: state.count + 1 };
    case DECREMENT:
      return { ...state, count: state.count - 1 };
    case ADD_BY:
      return { ...state, count: state.count + action.payload };
    case USERS_REQUESTED:
      return { ...state, users: { loading: true, list: [], error: null } };
    case USERS_RECEIVED:
      return { ...state, users: { loading: false, list: action.payload, error: null } };
    case USERS_FAILED:
      return { ...state, users: { loading: false, list: [], error: action.payload } };
    default:
      return state;
  }
}