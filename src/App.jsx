import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import BotCollection from './components/BotCollection.jsx'; 
import BotDetail from './components/BotDetail.jsx';
import BotArmy from './components/BotArmy.jsx';


function App() {
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BotCollection />} />
        <Route path="/bots/:id" element={<BotDetail />} />
        <Route path="/army" element={<BotArmy />} />
      </Routes>
    </Router>
  )
}

export default App
