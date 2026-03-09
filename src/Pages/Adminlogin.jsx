import React from 'react'
import styles from './Admin.module.css'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'



const Adminlogin = () => {
  const navigate = useNavigate()
  const [text, settext] = useState("")

  const pass =  '12345';

  function access(){
    if(pass=== text){
      navigate('/Admin')
    }else{
      alert("incorrect Password")
      settext("")
    }
  }
  return (
    <div className={styles.Container}>
      <p>Admin Login</p>
      <div className={styles.admincontainer}>
        <input type="password"
         placeholder='Enter Password'
         value={text}
         onChange={(e) =>{
           settext(e.target.value)
         }}
        
        />
        <button className={styles.btn} onClick={access}>Go</button>
      </div>
    </div>
  )
}

export default Adminlogin
