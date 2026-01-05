import React from "react";
import Player from "./Player"; // Importer le composant Player
import players from "../players"; // Importer la liste des joueurs

// Composant pour afficher la liste des joueurs
const PlayersList = () => {
  return (
    // Conteneur flexible pour les cartes des joueurs
    <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
      {/* Itérer sur la liste des joueurs et rendre une carte pour chaque joueur */}
      {players.map((player) => (
        <Player {...player} />
      ))}
    </div>
  );
};

export default PlayersList; // Exporter le composant PlayersList
