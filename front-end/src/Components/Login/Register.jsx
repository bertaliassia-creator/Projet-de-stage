import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";
import axios from 'axios';
import ErrorAlert from "../Alert/ErrorAlert";
import SingUpSuccess from "../Alert/SingUpSuccess";

function Register() {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    region: "",
    ville: "",
    password: ""
  });

  const [region, setRegion] = useState([]);
  const [ville, setVille] = useState([]);
  const [message,setMessage] = useState();
  const [success , setSuccess] = useState()

  // get régions
  useEffect(() => {
    axios.get("http://localhost/Asya-App/back-end/get_region.php")
      .then(res => {
        console.log("Regions:", res.data);
        setRegion(Array.isArray(res.data) ? res.data : []);
      })
      .catch(err => console.error(err));
  }, []);

  // get villes
  useEffect(() => {
    axios.get("http://localhost/Asya-App/back-end/get_ville.php")
      .then(res => {
        console.log("Villes:", res.data);
        setVille(Array.isArray(res.data) ? res.data : []);
      })
      .catch(err => console.error(err));
  }, []);


  // filter ville par reg
  const villesFiltered = Array.isArray(ville)
    ? ville.filter(v => Number(v.region) === Number(form.region))
    : [];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit =  (e) => {
    e.preventDefault();
    axios.post("http://localhost/Asya-App/back-end/Register.php",form).then(res => {
  setSuccess(res.data.success);
  setMessage(res.data.message);
  console.log(res.data);
})
    console.log(success,message)
 };

  return (
    <div className="register-container">
      <div className="register-card">
        {/* Image Section */}
        <div className="register-left">
          <img
            src="https://i.pinimg.com/1200x/51/b5/b2/51b5b2bfa3c86f9c82d6503ee62fc096.jpg"
            alt="register"
          />
        </div>

        {/* Form Section */}
        <div className="register-right">
          <form onSubmit={handleSubmit}>

            {success === true 
                    ? <SingUpSuccess />
                    : success === false 
                      ? <ErrorAlert msg={message} /> 
                      : null
                  }
            <h2>Créer un compte</h2>

            <input type="text" placeholder="Nom" name="nom" value={form.nom} onChange={handleChange} />
            <input type="text" placeholder="Prenom" name="prenom" value={form.prenom} onChange={handleChange} />
            <input type="email" placeholder="Email" name="email" value={form.email} onChange={handleChange} />
            <input type="text" placeholder="Telephone" name="telephone" value={form.telephone} onChange={handleChange} />

            <div className="select-row">
              <select name="region" value={form.region} onChange={handleChange}>
                <option value="">Choisir votre région</option>
                {region.map(r => <option key={r.id} value={r.id}>{r.region}</option>)}
              </select>

              <select name="ville" value={form.ville} onChange={handleChange} disabled={!form.region}>
                <option value="">Choisir votre ville</option>
                {villesFiltered.map(v => <option key={v.id} value={v.id}>{v.ville}</option>)}
              </select>
            </div>

            <input type="password" placeholder="Password" name="password" value={form.password} onChange={handleChange} />

            <button type="submit">Register</button>

            <div className="login-link">
              <Link to="/login">Vous avez déjà un compte ? Se connecter</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;