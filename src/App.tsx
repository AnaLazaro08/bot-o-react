import { useState } from 'react'
import './App.css'

const App: React.FC = () => {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(!clicked);
  };

  return (
    <div className="container text-center mt-5">
      <h1 className="mb-4">Botão em React</h1>
      <button
        className={`btn ${clicked ? 'btn-success' : 'btn-primary'}`}
        onClick={handleClick}
      >
        {clicked ? 'Clicado com sucesso!' : 'Clique em mim'}
      </button>
    </div>
  );
};


export default App
