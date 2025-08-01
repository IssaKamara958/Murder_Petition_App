import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const MAX_VOTANTS = 2000000;

const PetitionPage = () => {
  const [form, setForm] = useState({
    email: '',
    password: '',
    motif: '',
    commentaire: '',
    contact: '',
    ageRange: '',
    nom: '',
    prenom: '',
    telephone: '',
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [vote, setVote] = useState('');
  const [nbVotants, setNbVotants] = useState(120000); // valeur initiale fictive
  const [commentaires, setCommentaires] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const showAlert = (message) => {
    alert(message); // à remplacer plus tard par une modale/notification
  };

  const handleRegister = async () => {
    try {
      await axios.post('http://localhost:5000/register', {
        email: form.email,
        password: form.password
      });
      showAlert('✅ Inscription réussie !');
    } catch (error) {
      showAlert('❌ Erreur lors de l’inscription');
    }
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:5000/login', {
        email: form.email,
        password: form.password
      });
      if (res.data.success) {
        setIsLoggedIn(true);
      } else {
        showAlert('❌ Identifiants incorrects');
      }
    } catch (error) {
      showAlert('❌ Erreur de connexion');
    }
  };

  const handleVote = async () => {
    if (!vote || !form.motif) return showAlert('Veuillez voter et donner un motif');
    try {
      await axios.post('http://localhost:5000/vote', {
        vote,
        motif: form.motif
      });
      setNbVotants(prev => prev + 1); // simuler une mise à jour
      showAlert('✅ Vote enregistré !');
    } catch (error) {
      showAlert('❌ Erreur lors de l’enregistrement du vote');
    }
  };

  const handleContact = async () => {
    if (!form.nom || !form.prenom || !form.ageRange || !form.telephone || !form.contact) {
      return showAlert('❌ Veuillez remplir tous les champs de contact');
    }
    try {
      await axios.post('http://localhost:5000/contact', {
        nom: form.nom,
        prenom: form.prenom,
        ageRange: form.ageRange,
        telephone: form.telephone,
        message: form.contact,
      });
      showAlert('✅ Message de contact bien reçu !');
    } catch (error) {
      showAlert('❌ Erreur lors de l’envoi du message');
    }
  };

  const handleCommentaire = () => {
    if (!form.commentaire.trim()) return;
    setCommentaires([...commentaires, form.commentaire]);
    setForm({ ...form, commentaire: '' });
    showAlert('✅ Commentaire publié !');
  };

  const votePercentage = Math.min((nbVotants / MAX_VOTANTS) * 100, 100).toFixed(2);

  if (!isLoggedIn) {
    return (
      <div className="card p-4">
        <h4>Connexion / Inscription</h4>
        <input name="email" type="email" placeholder="Email" className="form-control mb-2" onChange={handleChange} />
        <input name="password" type="password" placeholder="Mot de passe" className="form-control mb-2" onChange={handleChange} />
        <button className="btn btn-primary me-2" onClick={handleLogin}>Connexion</button>
        <button className="btn btn-secondary" onClick={handleRegister}>Inscription</button>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <h2 className="text-center">Vote citoyen : Peine de mort</h2>
      
      <div className="row my-4 align-items-center">
        <div className="col-md-6">
          <p>En cas de meurtre délibéré, êtes-vous pour ou contre la peine de mort ?</p>
          <select className="form-select mb-2" value={vote} onChange={(e) => setVote(e.target.value)}>
            <option value="">Choisir un vote</option>
            <option value="oui">Pour</option>
            <option value="non">Contre</option>
          </select>
          <textarea name="motif" className="form-control mb-2" placeholder="Expliquez votre choix" onChange={handleChange} />
          <button className="btn btn-success" onClick={handleVote}>Envoyer le vote</button>
        </div>
        <div className="col-md-6 text-center">
          <h5>Progression des votes</h5>
          <div style={{ width: 150, height: 150, margin: "auto" }}>
            <CircularProgressbar
              value={votePercentage}
              text={`${votePercentage}%`}
              styles={buildStyles({
                pathColor: "#28a745",
                textColor: "#000",
              })}
            />
            <p>{nbVotants} / {MAX_VOTANTS.toLocaleString()} votants</p>
          </div>
        </div>
      </div>

      <hr />

      <h4>Contact citoyen</h4>
      <div className="row">
        <div className="col-md-6">
          <input name="nom" placeholder="Nom" className="form-control mb-2" onChange={handleChange} />
          <input name="prenom" placeholder="Prénom" className="form-control mb-2" onChange={handleChange} />
          <select name="ageRange" className="form-select mb-2" onChange={handleChange}>
            <option value="">Choisissez votre tranche d’âge</option>
            <option value="18-35">18 à 35 ans</option>
            <option value="36-55">36 à 55 ans</option>
            <option value="55+">55 ans et plus</option>
          </select>
          <input name="telephone" placeholder="Téléphone" className="form-control mb-2" onChange={handleChange} />
          <textarea name="contact" placeholder="Votre message" className="form-control mb-2" onChange={handleChange} />
          <button className="btn btn-info" onClick={handleContact}>Envoyer le message</button>
        </div>
      </div>

      <hr />

      <h4>Laissez un commentaire</h4>
      <textarea name="commentaire" className="form-control mb-2" placeholder="Votre commentaire" value={form.commentaire} onChange={handleChange} />
      <button className="btn btn-warning mb-4" onClick={handleCommentaire}>Publier le commentaire</button>

      {commentaires.length > 0 && (
        <div>
          <h5>Commentaires publiés</h5>
          <ul className="list-group">
            {commentaires.map((c, i) => (
              <li key={i} className="list-group-item">{c}</li>
            ))}
          </ul>
        </div>
      )}

      <footer className="mt-5 p-4 bg-dark text-light text-center rounded">
        <h5>Sensibilisation citoyenne</h5>
        <p>
          Ensemble, luttons activement contre le crime au Sénégal. Chaque voix compte, chaque action de justice est une victoire pour la paix.
        </p>
        <small>&copy; 2025 | Mouvement Citoyen pour la Sécurité</small>
      </footer>
    </div>
  );
};

export default PetitionPage;
