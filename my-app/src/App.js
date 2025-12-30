import logo from './logo.svg';
import './App.css';
import News from './components/News';
import { useState } from 'react';
function App() {
  const[category,setCategory]=useState("general")
  return (
    <div className="App">
      <h1>NEWS APPLICATION</h1>
      <button onClick={()=>{setCategory("general")}}>GENERAL</button>
      <button onClick={()=>{setCategory("technology")}}>TECHNOLOGY</button>
      <button onClick={()=>{setCategory("sports")}}>SPORTS</button>
      <News category={category}/>
    </div>
  );
}

export default App;
