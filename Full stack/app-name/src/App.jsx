import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Comp404 from './components/Comp404'
import TodosList from './components/TodosList'
import Login from './components/Login'
const App = () => {
  const [isLogin, setIsLogin] = useState(false);
  if (!isLogin) {
    return <Login setIsLogin={setIsLogin} />;
  }
  return (
    <div>
      <Routes>
        <Route path='/' element={<TodosList setIsLogin={setIsLogin}/> } />
        <Route path='*' element={<Comp404 />} />
      </Routes>
    </div>
  );
}

export default App
// {user.isLoggedIn ? <TodosList /> : <Login />}