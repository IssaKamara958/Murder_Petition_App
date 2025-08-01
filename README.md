# Murder Petition App

## 📘 Description
Une application web en une seule page permettant à des utilisateurs de :
- s'inscrire et se connecter
- lire une pétition sur la peine de mort
- voter (oui/non) et donner les motifs
- laisser un commentaire libre
- envoyer un message via formulaire de contact

## 🧰 Technologies
- **Frontend** : React.js + Bootstrap
- **Backend** : Node.js + Express
- **Base de données** : MySQL (murder_db)

## 📁 Structure du projet
```
murder_petition_app/
├── client/         → Application React
└── server/         → Backend Express connecté à MySQL
```

## ⚙️ Installation

### Prérequis
- Node.js / npm
- MySQL
- Créez une base de données `murder_db` avec les tables suivantes :

```sql
CREATE DATABASE murder_db;
USE murder_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(100),
  password VARCHAR(100)
);

CREATE TABLE votes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  vote VARCHAR(10),
  motif TEXT
);

CREATE TABLE contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  message TEXT
);
```

### Setup

```bash
# Côté serveur
cd server
npm install
node index.js

# Côté client
cd client
npm install
npm start
```

## ✅ Fonctionnalités
- Authentification simple (inscription / connexion)
- Interface de vote avec sélection et texte libre
- Envoi de commentaires et messages de contact
- Style responsive grâce à Bootstrap

## 🛠️ Déploiement
Prévoir une configuration CORS et un fichier `.env` pour la prod (non inclus ici).

---

© Chackor Organisation - Projet citoyen numérique 🇸🇳
