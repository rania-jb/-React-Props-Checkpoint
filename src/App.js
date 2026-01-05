import './App.css';
import PlayersList from './components/PlayersList'; // Importer le composant PlayersList

// Composant principal de l'application
function App() {
  return (
    <div>
      {/* Titre principal de l'application */}
      <h1 style={{ textAlign: "center", marginTop: "20px", color: "blue" }}>
        FIFA Players Cards
      </h1>
      {/* Composant pour afficher la liste des joueurs */}
      <PlayersList />
    </div>
  );
}

export default App; // Exporter le composant App
