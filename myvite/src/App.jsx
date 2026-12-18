// import { useState } from 'react';
// function TodoList() {
// const [todos, setTodos] = useState(['React padhna', 'Practice karna']);
// const [input, setInput] = useState('');
// // 1. Add Item
// const addTodo = () => {
// if (!input.trim()) return;
// setTodos(prev => [...prev, input]);
// setInput('');
// };
// // 2. Delete Item
// const deleteTodo = (indexToDelete) => {
// setTodos(prev => prev.filter((_, index) => index !== indexToDelete));
// };
// // 3. Update Item (Example: Uppercase karna)
// const makeUppercase = (targetIndex) => {
// setTodos(prev => prev.map((item, idx) =>
// idx === targetIndex ? item.toUpperCase() : item
// ));
// };
// return (
// <div>
// <input value={input} onChange={(e) => setInput(e.target.value)} />
// <button onClick={addTodo}>Add</button>
// <ul>
// {todos.map((todo, idx) => (
// <li key={idx}>
// {todo}
// <button onClick={() => makeUppercase(idx)}>Edit</button>
// <button onClick={() => deleteTodo(idx)}>Delete</button>
// </li>
// ))}
// </ul>
// </div>
// );
// }
import{useState} from "react"
function App() {
  const [count, setCount] = useState([0])

  return (
    <>
    <p >count {count}</p>
    <button className="counter"
      onClick={()=>setCount((counte)=> counte+1)} >
          Count is {count}

    </button>
                

    </>
  )
}

export default App

