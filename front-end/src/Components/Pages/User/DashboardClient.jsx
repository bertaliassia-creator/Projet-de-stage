import React, { useEffect } from 'react'
import "./DashBoardClient.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faCar,            
  faCalendarCheck,  
  faChartLine,      
  faUser,           
  faRightFromBracket 
} from '@fortawesome/free-solid-svg-icons'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'

function DashboardClient() {

  const navigate = useNavigate()

  useEffect(() => {
    const client = localStorage.getItem("client")
    console.log(client)
    if (!client) {
      navigate("/")
    }
  }, [navigate])

  // ✅ logout صحيح
  const handleLogout = () => {
    if (window.confirm("voulez vous deconnecter ?")) {
      localStorage.removeItem("client")
      alert("Déconnecté avec succès !")
      navigate("/")
    }
  }

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <div className="navigation">
        <ul>

          <li className="list">
            <NavLink 
              to="/client/Voitures" 
              className={({ isActive }) => isActive ? "active" : ""}
            >
              <span className="icon">
                <FontAwesomeIcon icon={faCar} />
              </span>
              <span className="title">Voitures</span>
            </NavLink>
          </li>

          <li className="list">
            <NavLink 
              to="/client/MesReservation" 
              className={({ isActive }) => isActive ? "active" : ""}
            >
              <span className="icon">
                <FontAwesomeIcon icon={faCalendarCheck} />
              </span>
              <span className="title">Mes Reservations</span>
            </NavLink>
          </li>

          <li className="list">
            <NavLink 
              to="/client/Statistiques" 
              className={({ isActive }) => isActive ? "active" : ""}
            >
              <span className="icon">
                <FontAwesomeIcon icon={faChartLine} />
              </span>
              <span className="title">Statistiques</span>
            </NavLink>
          </li>

          <li className="list">
            <NavLink 
              to="/client/Profile" 
              className={({ isActive }) => isActive ? "active" : ""}
            >
              <span className="icon">
                <FontAwesomeIcon icon={faUser} />
              </span>
              <span className="title">Profile</span>
            </NavLink>
          </li>

          {/* Logout */}
          <li className="list">
            <NavLink
              to="#"
              onClick={(e) => {
                e.preventDefault()
                handleLogout()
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
        <Outlet />
      </div>

    </div>
  )
}

export default DashboardClient