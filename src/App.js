import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, addBy, fetchUsers } from './student/actions';

const App = () => {
  const count = useSelector((state) => state.count);
  const { loading, list: users, error } = useSelector((state) => state.users);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div>
      <h1>Redux Mini App</h1>
      <h2>Counter</h2>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(addBy(5))}>Add 5</button>

      <h2>Users</h2>
      <button onClick={() => dispatch(fetchUsers())}>Refetch Users</button>
      {loading && <p>Loading users...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default App;