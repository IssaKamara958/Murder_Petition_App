import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import PetitionPage from './components/PetitionPage';

function App() {
  return (
    <div className="container p-4">
      <h1 className="text-center mb-4">Pétition : Justice et Peine de Mort</h1>
      <PetitionPage />
    </div>
  );
}

export default App;
