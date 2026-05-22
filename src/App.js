import './App.css';
import {AdatProvider} from "./Context/AdatContext"
import Urlap from './components/Urlap'; 
import Card from './components/Card';

function App() {
  return (
    <AdatProvider>
      <div className="container">
        <header><h1>Események neked</h1></header>
        <main>
          <Urlap/>
          <Card/>
        </main>
      </div>
    </AdatProvider>
  );
}

export default App;
