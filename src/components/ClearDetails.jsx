import React from 'react';
import { useState } from "react";
import '../styles/styles.css';
import { ref, remove } from "firebase/database";

const ClearDetails = (({initDB}) => {
    const [inputId, setInputId] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        if (!inputId) {
            setError("Please enter an ID.");
            setLoading(false);
            return;
        }
        try {
             await remove(ref(initDB, `records/${inputId}`));
             alert(`Deleted data of ${inputId}`);
             setInputId("");
        } catch (error) {
             setError("No record found for this ID.");
        }
        setLoading(false);
    };

    return (
        <div className="clear-details-container">
            <form className={`clear-details-form`} onSubmit={handleSubmit}>
                <label>
                    <input
                        type="text"
                        value={inputId}
                        onChange={(e) => setInputId(e.target.value)} 
                        placeholder="Enter Mobile No..."
                    />
                </label>
                <button type="submit">Delete</button>
            </form>
            {loading && (<div className="loading-spinner">
                            <div className="spinner"></div>
                            <span>Loading...</span>
                        </div> )}
            {error && <div style={{ color: "red" }}>{error}</div>}
        </div>
    );
})

export default ClearDetails;