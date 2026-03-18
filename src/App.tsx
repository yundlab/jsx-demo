import React from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  let name = "리액트"

  return (
    <div className="container">
      <h1 className="test">Hello,
        {
          name === '리액트' ? (<h1>YES</h1>):(<h1>NO</h1>)
        }!!</h1>
      <p>반갑습니다.</p>
      {/* 주석문을 작성합니다 */}
    </div>
  );
}

export default App;
