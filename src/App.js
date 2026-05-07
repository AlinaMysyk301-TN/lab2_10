import React, { Component } from 'react';
import './App.css';

// Класовий компонент
class HobbyClass extends Component {
  render() {
    return (
      <section className="hobby-section">
        <h2>Моє хобі: Гітара (Класовий компонент)</h2>
        <p>Гра на гітарі допомагає мені розслабитися та розвивати творче мислення.</p>
      </section>
    );
  }
}

// Функціональний компонент
function HobbyFunction() {
  return (
    <section className="hobby-section">
      <h2>Моє хобі: Читання (Функціональний компонент)</h2>
      <p>Читання технічної літератури та фентезі розширює мій світогляд.</p>
    </section>
  );
}

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Вітаю у моєму додатку!</h1>
        <main className="content">
          <HobbyClass />
          <HobbyFunction />
        </main>
      </header>
    </div>
  );
}

export default App;