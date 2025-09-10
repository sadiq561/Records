import { useState } from "react";
import AddDetails from './components/AddDetails';
import GetDetails from './components/GetDetails';
import ClearDetails from './components/ClearDetails';
import './styles/styles.css';
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyB6i0y-pnxZDqz6NRlOG1tLe7sWNKTFFtA",
  authDomain: "records-6b662.firebaseapp.com",
  databaseURL: "https://records-6b662-default-rtdb.firebaseio.com",
  projectId: "records-6b662",
  storageBucket: "records-6b662.appspot.com"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

function App() {

  const [addDetails, setAddDetails] = useState(false);
  const [getDetails, setGetDetails] = useState(false);
  const [clear, setClear] = useState(false); 

  const toggleDetails = (isAddDetails) => {
    if (isAddDetails) {
      setAddDetails(!addDetails);
      if (getDetails) setGetDetails(false);
    } else {
      const details = document.querySelector('.details');
      const form = document.querySelector('.get-details-form');
      if(details && !details?.classList.contains('hidden')){
        details.classList.add('hidden');
        form?.classList.remove('hidden');
      } else {
        setGetDetails(!getDetails);
      }
      if (addDetails) setAddDetails(false);
    }
    setClear(false);
  }

  const clearData = async () => {
    const passcode = prompt('Enter passcode to clear all data:');
    if (passcode !== '6254') { 
      alert('Incorrect passcode');
      return;
    }
    setClear(!clear);
    setAddDetails(false);
    setGetDetails(false);
  }

  return (
    <div className="app-container">
      <div className="buttons">
        <button onClick={() => toggleDetails(true)}>Add</button>
        <button onClick={() => toggleDetails(false)}>Get</button>
        <button onClick={() => clearData()}>Clear</button>
      </div>
      {addDetails && <AddDetails initDB={db} app={app} />}
      {getDetails && <GetDetails initDB={db} />}
      {clear && <ClearDetails initDB={db} />}
    </div>
  );
}

export default App;
