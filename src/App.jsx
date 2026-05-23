import react from "react"
import {useState,useEffect} from "react"
function App(){
  const [activites,setActitivites]=useState([]);
  const [streak,setStreak]=useState(0);
  const tips=[
    "Drink more water daily.",
    "Sleep at least 7-8 hours.",
    "Exercise regularly.",
    "Take short meditation breaks.",
    "Read books for mental growth.",

  ]
  const [tip,setTip]=useState("");
  useEffect(()=>{
    const index=Math.floor(Math.random()*tips.length);
    setTip(tips[index]);
  },[])

  function  trackActivity(activity){
   
    if(activity=="Meditation" || activity=="Excercise" || activity=="Reading"){
      setStreak(streak+1);
    }
    else setStreak(0);

    const timestamp= new Date().toLocaleString();
    const NewActivity={
      activity,
      time:timestamp
    }
    const updatedActivity=[...activites,NewActivity];
    setActitivites(updatedActivity);

  }
  return(
    <div>
      <h1>LifeSync Wellness Tracker</h1>
      <p>{tip}</p>
      <p>{streak}</p>
      <button onClick={()=>trackActivity("Meditation")}>Meditation</button>
      
      <button onClick={()=>trackActivity("Excercise")}>Excercise</button>
      
      <button onClick={()=>trackActivity("Reading")}>Reading</button>
    
      <button onClick={()=>trackActivity("Overslept")}>Overslept</button>
      
      <button onClick={()=>trackActivity("Skipped Routine")}>Skipped Routine</button>
      {activites.length>0 ?
      (
      
        activites.map((act,index)=>(
          <div key={index}>
            <p>{act.activity}</p>
            <p>{act.time}</p>
          </div>
        ))
      
      )
      :
      (
      <p>No Activites Added</p>
      )
      }
    </div>
  )
}
export default App;