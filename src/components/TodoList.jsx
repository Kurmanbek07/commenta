import { useSelector, useDispatch } from 'react-redux';
import { removeTodo } from '../features/todoSlice';

export default function TodoList() {
  const dispatch = useDispatch();

  // Получаем список задач из Redux
  const todos = useSelector((state) => state.todo.items);

  return (
    <div>
      <h2>Todo List</h2>
      {todos.length === 0 ? (
        <p>Все задачи выполнены 🎉</p>
      ) : (
        <ul>
          {todos.map((item) => (
            <li key={item.id} style={{ marginBottom: '10px' }}>
              <strong>{item.name}</strong>: {item.comment}
              <br />
              <button onClick={() => dispatch(removeTodo(item.id))}>Удалить</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


// import React from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { removeTodo } from '../features/todoSlice';
// import { addDone } from '../features/doneSlice';
// import { increment } from '../features/pointsSlice';

// export default function TodoList() {
//   const dispatch = useDispatch();
//   const todos = useSelector(state => state.todo.items);
//   const done = useSelector(state => state.done);
//   const points = useSelector(state => state.points);

//   const handleDone = (item) => {
//     dispatch(addDone(item));
//     dispatch(increment());
//     dispatch(removeTodo(item.id));
//   };

//   return (
//     <div>
//       <h2>Todo List</h2>
//       {todos.length === 0 ? (
//         <p>Все задачи выполнены 🎉</p>
//       ) : (
//         <ul>
//           {todos.map((item) => (
//             <li key={item.id} style={{ marginBottom: '10px' }}>
//               <strong>{item.name}</strong>: {item.comment}
//               <br />
//               <button onClick={() => handleDone(item)}>Done</button>
//               <button onClick={() => dispatch(removeTodo(item.id))}>Удалить</button>
//             </li>
//           ))}
//         </ul>
//       )}

//       <h2>Done List</h2>
//       <ul>
//         {done.map(item => (
//           <li key={item.id}>
//             <strong>{item.name}</strong>: {item.comment}
//             <button onClick={() => dispatch(removeDone(item.id))}>Удалить из Done</button>
//           </li>
//         ))}
//       </ul>

//       <h2>Points: {points}</h2>
//     </div>
//   );
// }
 