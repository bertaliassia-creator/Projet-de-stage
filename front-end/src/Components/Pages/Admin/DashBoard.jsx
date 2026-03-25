import React from 'react'
import "./DashBoard.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faCar,            
  faPlus,           
  faCalendarCheck,  
  faUsers,          
  faChartLine,      
  faUser,           
  faRightFromBracket 
} from '@fortawesome/free-solid-svg-icons'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'

function DashBoard() {
  const navigate = useNavigate()
  const handleLogout = () => {
    if(window.confirm("voulez vous deconnecter ?")){
      localStorage.removeItem("admin");
      navigate("/")
    }
  }
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="navigation">
        <ul>
          <li className="list">
            <NavLink to="/admin/NosVoitures" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="icon"><FontAwesomeIcon icon={faCar} /></span>
              <span className="title">Nos Voitures</span>
            </NavLink>
          </li>

          <li className="list">
            <NavLink to="/admin/AjouterVoiture" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="icon"><FontAwesomeIcon icon={faPlus} /></span>
              <span className="title">Ajouter Voiture</span>
            </NavLink>
          </li>

          <li className="list">
            <NavLink to="/admin/Reservation" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="icon"><FontAwesomeIcon icon={faCalendarCheck} /></span>
              <span className="title">Reservation</span>
            </NavLink>
          </li>

          <li className="list">
            <NavLink to="/admin/Clients" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="icon"><FontAwesomeIcon icon={faUsers} /></span>
              <span className="title">Clients</span>
            </NavLink>
          </li>

          <li className="list">
            <NavLink to="/admin/Statistiques" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="icon"><FontAwesomeIcon icon={faChartLine} /></span>
              <span className="title">Statistiques</span>
            </NavLink>
          </li>

          <li className="list">
            <NavLink to="/admin/Profile" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="icon"><FontAwesomeIcon icon={faUser} /></span>
              <span className="title">Profile</span>
            </NavLink>
          </li>

          <li className="list">
              <NavLink
                to="#"
                onClick={(e) => {
                  e.preventDefault(); // يمنع navigation
                  handleLogout();
                }}
              >
                <span className="icon">
                  <FontAwesomeIcon icon={faRightFromBracket} />
                </span>
                <span className="title">Log out</span>
              </NavLink>
            </li>
        </ul>
      </div>

      {/* Main content */}
      <div className="dashboard-content">
        <Outlet/>
      </div>
    </div>
  )
}

export default DashBoard