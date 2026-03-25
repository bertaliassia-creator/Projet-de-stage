import axios from 'axios';
import React, { useEffect, useState } from 'react';
import styles from './Profile.module.css';

function Profile() {
  const admin = JSON.parse(localStorage.getItem("admin"));
  const [form, setForm] = useState(admin || {});
  const [regions, setRegions] = useState([]);
  const [villes, setVilles] = useState([]);

  // handle change
  const handleChange = (e) => {
    const { name, value } = e.target;

    // ملي كتبدل région كنرجعو ville خاوية
    if (name === "region_id") {
      setForm(prev => ({ ...prev, region_id: value, ville_id: "" }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  // get regions
  useEffect(() => {
    axios.get("http://localhost/Asya-App/back-end/get_region.php")
      .then(res => setRegions(res.data))
      .catch(err => console.error(err));
  }, []);

  // get villes
  useEffect(() => {
    axios.get("http://localhost/Asya-App/back-end/get_ville.php")
      .then(res => setVilles(res.data))
      .catch(err => console.error(err));
  }, []);

  // filter villes حسب région
  const villesFiltered = villes.filter(
    v => Number(v.region) === Number(form.region_id)
  );

  // submit
  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost/Asya-App/back-end/updateClient.php", form)
      .then(res => {
        alert(res.data.message);
        localStorage.setItem("admin", JSON.stringify(form)); // update localStorage
      })
      .catch(err => console.error(err));
  };

  // loading check
  if (!form) return <p>Loading...</p>;

  return (
    <div className={styles.container}>

      <h2 className={styles.title}>
        Bonjour {form.nom} {form.prenom} 👋
      </h2>

      <form onSubmit={handleSubmit} className={styles.form}>

        <div>
          <label>Id:</label>
          <input type="text" name="id" value={form.id || ""} disabled />
        </div>

        <div>
          <label>Nom:</label>
          <input type="text" name="nom" value={form.nom || ""} onChange={handleChange} />
        </div>

        <div>
          <label>Prénom:</label>
          <input type="text" name="prenom" value={form.prenom || ""} onChange={handleChange} />
        </div>

        <div>
          <label>Email:</label>
          <input type="email" name="email" value={form.email || ""} onChange={handleChange} />
        </div>

        <div>
          <label>Téléphone:</label>
          <input type="text" name="telephone" value={form.telephone || ""} onChange={handleChange} />
        </div>

        {/* Région + Ville */}
        <div className={styles.row}>
          <div>
            <label>Région :</label>
            <select
              name="region_id"
              value={form.region_id || ""}
              onChange={handleChange}
              required
            >
              <option value="">Choisir la région</option>
              {regions.map(r => (
                <option key={r.id} value={r.id}>
                  {r.region}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Ville :</label>
            <select
              name="ville_id"
              value={form.ville_id || ""}
              onChange={handleChange}
              disabled={!form.region_id}
              required
            >
              <option value="">Choisir la ville</option>
              {villesFiltered.map(v => (
                <option key={v.id} value={v.id}>
                  {v.ville}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label>Rôle:</label>
          <input type="text" name="role" value={form.role || ""} disabled />
        </div>

        <button type="submit">Sauvegarder</button>
      </form>
    </div>
  );
}

export default Profile;