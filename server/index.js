require('dotenv').config(); // Charge les variables .env
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) {
    console.error('Erreur connexion DB:', err);
    process.exit(1);
  }
  console.log('Connecté à la base de données MySQL.');
});

const saltRounds = 10; // Niveau de complexité du hashage

// Route d'inscription avec hashage du mot de passe
app.post('/register', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Hashage du mot de passe
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    db.query(
      'INSERT INTO users (email, password) VALUES (?, ?)',
      [email, hashedPassword],
      (err, result) => {
        if (err) return res.status(500).send({ success: false, error: err.message });
        res.send({ success: true });
      }
    );
  } catch (error) {
    res.status(500).send({ success: false, error: error.message });
  }
});

// Route de connexion avec comparaison du hash
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
    if (err) return res.status(500).send({ success: false, error: err.message });

    if (results.length === 0) {
      return res.status(401).send({ success: false, message: 'Utilisateur non trouvé' });
    }

    const user = results[0];

    try {
      const match = await bcrypt.compare(password, user.password);

      if (match) {
        res.send({ success: true });
      } else {
        res.status(401).send({ success: false, message: 'Mot de passe incorrect' });
      }
    } catch (error) {
      res.status(500).send({ success: false, error: error.message });
    }
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
