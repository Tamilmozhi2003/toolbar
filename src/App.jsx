import React from 'react';
import Home from "./components/Home";
import { HashRouter,Routes,Route } from 'react-router-dom';
function App() {
  return (
    <main style={appStyles}>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </HashRouter>
    </main>
  );
}

// Simple layout styles to mimic a dark-mode web application dashboard canvas
const appStyles = {
  width: '100vw',
  height: '100vh',
  backgroundColor: '#0a0a0a',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  margin: 0,
  overflow: 'hidden'
};

export default App;