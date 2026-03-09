import  { useContext } from 'react'
import { studentData } from '../Context/StudentContext'
import styles from "./student.module.css"
import { useState } from 'react'
import { useEffect } from 'react'

const Studentdashboard = () => {
const data = useContext(studentData)  //use context for access student data
 
const [search, setsearch] = useState("");//usestate for showwing search student


const [times, setTimes] = useState(() =>{
  return JSON.parse(localStorage.getItem("studentEntryData")) || {};
}) //usestate for set Entry time and store time in localstorage


const [Exittimes, setExitTimes] = useState(() =>{
  return JSON.parse(localStorage.getItem("studentExitData")) || {};
})  //usestate for set Exit time

const [disable, setdisable] = useState(() =>{
  return JSON.parse(localStorage.getItem("EntryBtnDisable")) || {};
}) //usestate for Entry btn disable and save result in localstorage

const [Exitdisable, setExitdisable] = useState(() =>{
  return JSON.parse(localStorage.getItem("ExitBtnDisable")) || {};
}) //usestate for Exitbtn disable and save result in storage

const [error, setError] = useState({});   // usestate for Error

 
//Function for getting current time
const getCurrentTime = () => {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
};
//Function for search the deta by student roll no
const filteredStudents = data.filter((student) => {
  if (search === "") return true;

  return student.rollNo.toString() === search;
});

const studentExists = filteredStudents.length > 0;

//Function for set Entry time for student
function setEntryTime(rol) {
  setTimes(prev => ({
    ...prev,
    [rol]: getCurrentTime()
  }));

    const updated = {
    ...times,
    [rol]: {
      ...times[rol],
      entry: getCurrentTime(),
    },
  };

  setTimes(updated);
  localStorage.setItem("studentEntryData", JSON.stringify(updated));
}
//Function for set exit time for student and generate error 
function setExitTime(rol) {
  if (!times[rol]) {
    setError(prev => ({
      ...prev,
      [rol]: "❌ Pehle Entry karein."
    }));

    setTimeout(() => {
      setError(prev => ({
        ...prev,
        [rol]: ""
      }));
    }, 3000);

    return false;
  }

  const updated = {
    ...Exittimes,
    [rol]: {
      exit: getCurrentTime(),
    },
  };

  setExitTimes(updated);
  localStorage.setItem("studentExitData", JSON.stringify(updated));

  return true;
}




//Function for set Entry btn disable after entry
function Entrydisabl(rol){
  //   setdisable(prev => ({
  //   ...prev,
  //   [rol]: true
  // }));

  const updated = {
    ...disable,
    [rol]: true,
  };

  setdisable(updated)
  localStorage.setItem("EntryBtnDisable",JSON.stringify(updated))
  
}
//Function for set Exit btn disable after Exit  
function Exitdisabl(rol){
  const updated = {
    ...Exitdisable,
    [rol]: true,
  };

  setExitdisable(updated)
  localStorage.setItem("ExitBtnDisable",JSON.stringify(updated))
  
}
//Function for calculating total time of between entry and exit
function calculateTotalTime(entryT, exitT) {
  if (!entryT || !exitT) return "";

  const [eh, em] = entryT.split(":").map(Number);
  const [xh, xm] = exitT.split(":").map(Number);

  const entryMinutes = eh * 60 + em;
  const exitMinutes = xh * 60 + xm;

  const diff = exitMinutes - entryMinutes;

  if (diff <= 0) return "No Study";

  const hours = Math.floor(diff / 60);
  const minutes = diff % 60;

  return `${hours}h ${minutes}m`;
}

//Function for get current minutes for easily compair 
function getCurrentMinutes() {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}
//Function to check Library is open or close

function IsLibraryOpen(){
  const LIBRARY_OPEN = 9 * 60;   
const LIBRARY_CLOSE = 21 * 60;
  const CurrentMinutes = getCurrentMinutes();
  if(CurrentMinutes >= LIBRARY_OPEN && CurrentMinutes <= LIBRARY_CLOSE){
   return true;
  }else{
    return false;
  }
}
//usestate for reset data on same day entry or exit btn
const [wasLibraryOpen, setWasLibraryOpen] = useState(IsLibraryOpen());


const LibraryOpen = IsLibraryOpen();

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

//This useeffect is for reset entry exit btn on next day
useEffect(() => {
  const lastDate = localStorage.getItem("lastActiveDate");
  const today = getTodayDate();

  if (lastDate !== today) {
    // new day → reset everything
    localStorage.removeItem("EntryBtnDisable");
    localStorage.removeItem("ExitBtnDisable");
    localStorage.removeItem("studentEntryData");
    localStorage.removeItem("studentExitData");

    setdisable({});
    setExitdisable({});
    setTimes({});
    setExitTimes({});

    localStorage.setItem("lastActiveDate", today);
  }
}, []);

useEffect(() => {
  const interval = setInterval(() => {
    const isOpenNow = IsLibraryOpen();

    // 🔁 CLOSED → OPEN
    if (!wasLibraryOpen && isOpenNow) {
      // 🔄 RESET EVERYTHING
      setTimes({});
      setExitTimes({});
      setdisable({});
      setExitdisable({});

      localStorage.removeItem("studentEntryData");
      localStorage.removeItem("studentExitData");
      localStorage.removeItem("EntryBtnDisable");
      localStorage.removeItem("ExitBtnDisable");

      console.log("✅ Library reopened → data reset");
    }

    setWasLibraryOpen(isOpenNow);
  }, 60000); // every 1 minute

  return () => clearInterval(interval);
}, [wasLibraryOpen]);



  return (
    <div className={styles.Container}>
      <input className={styles.SearchInput} type='text' placeholder='Search by RollNo' value={search} 
      onChange={(e) =>{
       setsearch(e.target.value)
      }}
      />
        {!LibraryOpen && (
        <p style={{ color: "white", fontWeight: "600" }}>
           ❌ Library is closed (9 AM – 9 PM)
          </p>
     )}

      
    {studentExists ? (
            filteredStudents.map(function(e,idx){
      

      let rol = e.rollNo;
      return <div key={idx} className={styles.DetailContain}>
      <p>Name = {e.name}</p>
      <p>Father Name = {e.fatherName}</p>
      <p>Roll NO = {rol}</p>
      <p>Seat No = {e.seatNo}</p>

         <div className={styles.Timing}>

           {error[rol] && (
               <p className={styles.ErrorMsg}>
                {error[rol]}
                 </p>
           )}
          <div className={styles.Entry}>
          <p>Entry</p>
          <input type="time"  value={times[rol]?.entry || ""} readOnly />

          <button disabled={disable[rol] || !LibraryOpen} onClick={function(){
           setEntryTime(rol)
           Entrydisabl(rol)
           }}> go </button>
          </div>

          <div className={styles.Exit}>
          <p>Exxiit</p>
         
          <input type="time"  value={Exittimes[rol]?.exit || ""} readOnly />

          <button disabled={Exitdisable[rol] || !LibraryOpen} onClick={function(){
          const success = setExitTime(rol);
          if (success) {
          Exitdisabl(rol); 
          }
          }}>go</button>
      
          </div>
            {times[rol] && Exittimes[rol] && (
          <p style={{ fontWeight: "600", color: "#22c55e" }}>
              ⏱ Total Study Time:{" "}
              {calculateTotalTime(times[rol].entry, Exittimes[rol].exit)}
             </p>
)}  

         </div>
       </div>
      })
    ) : (
    <h1 className={styles.NotFound}>
      STUDENT NOT EXIST
    </h1>
  )} 

    </div>

  )
}

export default Studentdashboard
