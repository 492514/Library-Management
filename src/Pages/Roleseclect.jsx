import React from 'react'

import { useNavigate } from "react-router-dom";
import styles from './Role.module.css'
const Roleseclect = () => {
const navigate = useNavigate();

  return (
    <div>
      <div className={styles.Container}>
        <p>Seclect Role</p>
        <button className={styles.btn}
         onClick={() =>{
          navigate("/Admin-login")
        }}>
          Admin
          </button>
        <button className={styles.btn}
        onClick={() =>{
          navigate("/Student")
        }}
        >
          Student</button>
      </div>
    </div>
  )
}

export default Roleseclect
