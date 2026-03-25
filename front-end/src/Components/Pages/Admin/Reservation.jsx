import axios from 'axios';
import React, { useEffect, useState } from 'react';
import styles from './Reservation.module.css';
function Reservation() {
  const [reservations, setReservations] = useState([]);
  console.log(reservations)

  useEffect(() => {
    axios.get("http://localhost/Asya-App/back-end/getReservation.php")
      .then(res => {setReservations(res.data)
         console.log(res.data)})
      .catch(err => console.error(err));
  }, []);

  return (
    <div className={styles.reservationContainer}>
      <h2>Liste des Reservations</h2>
      <table className={styles.reservationTable}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Nom Client</th>
            <th>Prénom Client</th>
            <th>Téléphone</th>
            <th>Voiture</th>
            <th>Date Début</th>
            <th>Date Fin</th>
            <th>Prix / jour</th>
            <th>Statut</th>
            <th>Détails</th>
          </tr>
        </thead>
        <tbody>
          {(Array.isArray(reservations))?reservations.map((resv) => (
            <tr key={resv.id}>
              <td>{resv.id}</td>
              <td>
                {resv.image && <img src={`http://localhost/Asya-App/back-end/uploads/${resv.image}`} alt="voiture" width="80" />}
              </td>
              <td>{resv.nom}</td>
              <td>{resv.prenom}</td>
              <td>{resv.telephone}</td>
              <td>{resv.marque} {resv.modele}</td>
              <td>{resv.date_debut}</td>
              <td>{resv.date_fin}</td>
              <td>{resv.prix_jour} MAD</td>
              <td>{resv.statut}</td>
              <td><button>Details</button></td>
            </tr>
          )):null}
        </tbody>
      </table>
    </div>
  );
}

export default Reservation;