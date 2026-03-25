import axios from 'axios'
import React, { useEffect, useState } from 'react'
import styles from './Clients.module.css'
import { useNavigate } from 'react-router-dom';

function Clients() {
  const [clients, setClients] = useState([]);
  const [regions,setRegions] = useState([]);
  const [villes, setVilles] = useState([]);
  const navigate = useNavigate()

  useEffect(() => {
    axios.get("http://localhost/Asya-App/back-end/AfficherClients.php")
      .then(res => setClients(res.data))
      .catch(err => console.log(err))
  }, [])

  useEffect(() => {
    axios.get("http://localhost/Asya-App/back-end/get_region.php")
      .then(res => setRegions(res.data))
      .catch(err => console.error(err))
  },[]);

  useEffect(() => {
    axios.get("http://localhost/Asya-App/back-end/get_ville.php")
      .then(res => setVilles(res.data))
      .catch(err => console.error(err))
  },[]);

  const getRegionName = id_region => {
    const reg = regions.find(r => r.id === id_region)
    return reg ? reg.region : ""
  }

  const getVilleName = id_ville => {
    const ville = villes.find( v => v.id === id_ville)
    return ville ? ville.ville : ""
  }
  const handleDelete = (id) => {
    if(window.confirm("Voulez vous supprimer ce client ?")){
      axios.post("http://localhost/Asya-App/back-end/DeleteClients.php" , {id:id}).then(
        res => {
          alert(res.data.message);
          return axios.get("http://localhost/Asya-App/back-end/AfficherClients.php")
        }
        
      ).then(
        res => setClients(res.data)
      ).catch(
        err => console.error(err)
      )
    }
  }

  return (
    <div className={styles.container}>
      <h2>Liste des Clients</h2>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Email</th>
              <th>Téléphone</th>
              <th>Date d'inscription</th>
              <th>Region</th>
              <th>Ville</th>
              <th>Modifier</th>
              <th>Détails</th>
              <th>Supprimer</th>
            </tr>
          </thead>
          <tbody>
            {clients.map(client => (
              <tr key={client.id}>
                <td>{client.nom}</td>
                <td>{client.prenom}</td>
                <td>{client.email}</td>
                <td>{client.telephone}</td>
                <td>{client.date_inscription}</td>
                <td>{getRegionName(client.region_id)}</td>
                <td>{getVilleName(client.ville_id)}</td>
                <td><button className={`${styles.button} ${styles.modify}`} onClick={() => navigate(`/admin/modifierProfile/${client.id}`)}>Modifier</button></td>
                <td><button className={`${styles.button} ${styles.details}`}>Détails</button></td>
                <td><button className={`${styles.button} ${styles.delete}`} onClick={() => handleDelete(client.id)}>Supprimer</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Clients