import React, { useState } from "react";
import '../styles/styles.css';
import { ref, get } from "firebase/database";

const GetDetails = ({initDB}) => {
    const [inputId, setInputId] = useState("");
    const [details, setDetails] = useState(null);
    const [error, setError] = useState("");
    const [showFullImage, setShowFullImage] = useState(false);
    const [showGetDetails, setShowGetDetails] = useState(true);
    const [loading, setLoading] = useState(false);

    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setDetails(null);
        setLoading(true);
        if (!inputId) {
            setError("Please enter an ID.");
            setLoading(false);
            return;
        }
        

        try {
            
            const record = await get(ref(initDB, `records/${inputId}`));

            if (record.exists()) {
                setDetails({...(JSON.parse(record.val())), id: inputId });
                const form = document.querySelector('.get-details-form');
                if(!form?.classList.contains('hidden')){
                    form.classList.add('hidden');
                    const detailsDiv = document.querySelector('.details');
                    detailsDiv?.classList.remove('hidden');
                }
            } else {
                setError("No record found for this ID.");
            }
        } catch (err) {
            setError("Error fetching details.");
        }
        setLoading(false);
    };

    const handleImageClick = () => {
        setShowFullImage(!showFullImage);     
        setShowGetDetails(false);
    };

    return (
       <> {!showFullImage && (<div className={`get-details-container`}>
            <form className={`get-details-form ${showGetDetails ? '' : 'hidden'}`} onSubmit={handleSubmit}>
                <label>
                    <input
                        type="text"
                        value={inputId}
                        onChange={(e) => setInputId(e.target.value)} 
                        placeholder="Enter Mobile No..."
                    />
                </label>
                <button type="submit">Get Details</button>
            </form>
            {loading && (<div className="loading-spinner">
                            <div className="spinner"></div>
                            <span>Loading...</span>
                        </div> )}
            {error && <div style={{ color: "red" }}>{error}</div>}
            {details && (
                <div className="details">
                    <p><span className="header">Mob No. </span> 
                    <span className="details-content">{inputId}</span></p>
                    <p><span className="header">Name</span>
                    <span className="details-content">{details.name}</span></p>
                    <p><span className="header">Info   </span>
                    <span className="details-content values">{details.details}</span></p>
                    <img src={details.imageurl}
                     alt="Record"
                      className="record-image"
                      onClick={handleImageClick} />
                </div>
            )}
        </div> )}
        {showFullImage && (
                <div className="fullscreen-overlay"
                    onClick={handleImageClick}>
                    <img src={details.imageurl} alt="Full Record" className="fullscreen-image" />
                </div>
            )} </>
    );
};

export default GetDetails;