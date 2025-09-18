import { useState } from "react";
import Admin from './components/Admin';
import Guest from './components/Guest';
import './styles/styles.css';
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { FaHome } from "react-icons/fa";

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
  const [isAdmin, setIsAdmin] = useState(false);
  const [isGuest, setIsGuest] = useState(false); 
  const [home, setHome] = useState(false);

  const togglelogin = (admin) => {
    if (admin) {
      const passcode = prompt('Enter passcode to clear all data:');
      if (passcode !== 'Shahzaib@6254') { 
        alert('Incorrect passcode');
        return;
      }
      setIsAdmin(!isAdmin);
    } else {
      setIsGuest(!isGuest);
    }
    const loginButtons = document.querySelector('.login-buttons');
    const welcomeHeader = document.querySelector('.welcome-header');
    if(loginButtons){
      loginButtons.classList.add('hidden');
      welcomeHeader.classList.add('hidden');
    }
    setHome(true);
  }

  const goToHome = () => {
    setIsAdmin(false);
    setIsGuest(false);
    const loginButtons = document.querySelector('.login-buttons');
    const welcomeHeader = document.querySelector('.welcome-header');
    if(loginButtons){
      loginButtons.classList.remove('hidden');
      welcomeHeader.classList.remove('hidden');
    }
    setHome(false);
  }

  return (
    <div className="app-container">
      <h1 className="welcome-header">Welcome!</h1>
      {home && <button className="home" onClick={() => goToHome()}><FaHome /></button>}
      <div className="buttons login-buttons">
        <button onClick={() => togglelogin(true)}>Admin</button>
        <button onClick={() => togglelogin(false)}>Guest</button>
      </div>
      <div className="main-content">
        {isAdmin && <Admin db={db} app={app} />}
        {isGuest && <Guest db={db} />}
      </div>
    </div>
  );
}

export default App;
