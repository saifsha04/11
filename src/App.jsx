import React from 'react';
import SkipperShowcase from './components/SkipperShowcase';
import Skipper32 from './components/canva/Skipper32';
import './index.css'; // ensure Tailwind is wired in

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SkipperShowcase />
      <Skipper32 />
      
    </div>
  );
}

export default App;