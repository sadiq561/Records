import { useState } from "react";
import AddDetails from './AddDetails';
import GetDetails from './GetDetails';
import ClearDetails from './ClearDetails';
import '../styles/styles.css';

const Admin = ({db, app}) => {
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
    setClear(!clear);
    setAddDetails(false);
    setGetDetails(false);
  }

  return (
    <div className="admin-container">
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

export default Admin;