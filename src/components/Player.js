import React from 'react'; 
import { Card } from 'react-bootstrap';// Importer le composant Card de react-bootstrap

// Composant pour afficher une carte de joueur
const Player = ({nom,image,equipe,nationalite,numeroMaillot,age}) => { 
  return (
    <Card style={{ width: "18rem", margin: "15px", boxShadow: "0 4px 8px rgba(0,0,0,0.2)" }}> {/* Carte avec styles */}
      <Card.Img variant="top" src={image} alt={nom} style={{ 
          width: "100%",       // largeur de la carte
          height: "250px",     // hauteur fixe pour toutes les images
          objectFit: "cover"   // recadre l'image pour remplir la zone sans la déformer
        }} />
      <Card.Body> {/* Corps de la carte */}
        <Card.Title>{nom}</Card.Title> {/* Titre de la carte */}
        <Card.Text> {/* Texte de la carte */}
          <strong>Équipe :</strong> {equipe} <br />
          <strong>Nationalité :</strong> {nationalite} <br />
          <strong>Numéro :</strong> {numeroMaillot} <br />
          <strong>Âge :</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  )
}

// Valeurs par défaut pour les props
Player.defaultProps = {
  nom: "Joueur inconnu",
  equipe: "Équipe inconnue",
  nationalite: "Nationalité inconnue",
  numeroMaillot: 0,
  age: 0,
  image: "https://via.placeholder.com/300",
};

export default Player ; // Exporter le composant Player
