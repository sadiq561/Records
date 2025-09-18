import GetDetails from './GetDetails';
import '../styles/styles.css';
import { useState } from "react";


const Guest = ({db}) => {
    const [getDetails, setGetDetails] = useState(true);

    const toggleDetails = () => {
       const details = document.querySelector('.details');
        const form = document.querySelector('.get-details-form');
        if(details && !details?.classList.contains('hidden')){
            details.classList.add('hidden');
            form?.classList.remove('hidden');
        }
        setGetDetails(true);
    }

    return (
        <div className="guest-container">
            {getDetails && <GetDetails initDB={db} />}
             <div className="buttons">
                <button onClick={() => toggleDetails()}>Get</button>
            </div>
        </div>
    );
}
export default Guest;