import AdminPanel from './components/AdminPonel/AdminPonel';
import Header from './components/Header/Header';
import TodoList from './components/TodoList';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <Header/>
      <TodoList/>
      <AdminPanel/>
    </div>
  );
}

export default App;
