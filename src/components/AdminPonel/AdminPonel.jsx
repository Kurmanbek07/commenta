import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../../features/todoSlice';

export default function AdminPanel() {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      alert('Пожалуйста, заполните все поля');
      return;
    }

    // Генерируем ID, например текущее время
    const newTodo = {
      id: Date.now().toString(),
      name,
      comment,
    };

    dispatch(addTodo(newTodo));
    setName('');
    setComment('');
  };

  return (
    <section id="admin" style={{ marginTop: '40px' }}>
      <h2>Админ-панель: Добавить задачу</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Название задачи:</label><br />
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            style={{ width: '300px', padding: '5px' }}
          />
        </div>
        <div style={{ marginTop: '10px' }}>
          <label>Комментарий:</label><br />
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            style={{ width: '300px', height: '80px', padding: '5px' }}
          />
        </div>
        <button type="submit" style={{ marginTop: '10px' }}>Добавить</button>
      </form>
    </section>
  );
}
