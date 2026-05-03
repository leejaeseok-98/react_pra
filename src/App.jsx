/* eslint-disable */

import { useState } from 'react';
import './App.css'

function App() {
  let post = '강남 우동 맛집'
  let [a,b] = useState(['남자 코트 추천','강남 우동맛집','파이썬독학']);
  let [따봉, 따봉변경] = useState(0);

  function 함수(){
    console.log(1);
  }

  return (
    <div className='App'>
      <div className = 'black-nav'>
        <h4>개발 Blog</h4>
      </div>
      <div className = 'list'>
        <h4>{ a[0] } <span onClick={ () => {따봉변경(따봉 + 1)} }>👍</span> {따봉}</h4>
        <p>2월 17일 발행</p> <button onClick={() => {b(['여자 코트 추천','강남 우동맛집','파이썬독학'])}}>제목 변경</button>
      </div>

      <div className = 'list'>
        <h4>{ a[1] }</h4>
        <p>2월 17일 발행</p>
      </div>
      <div className = 'list'>
        <h4>{ a[2] }</h4>
        <p>2월 17일 발행</p>
      </div>
    </div>
  );
}

export default App
