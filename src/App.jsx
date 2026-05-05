import React from 'react';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>CostPlus<span className="accent">Drugs</span></h1>
        <p>Search our comprehensive list of medications</p>
      </header>
      
      <main className="main-content">
        <SearchBar />
      </main>

      <footer className="app-footer">
        <p>© 2026 CostPlus Search App</p>
      </footer>
    </div>
  );
}

export default App;
