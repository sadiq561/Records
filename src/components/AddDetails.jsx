import React, { useState } from 'react';
import '../styles/styles.css';
import { ref, set } from "firebase/database";

const AddDetails = ({initDB, app}) => {
    const [form, setForm] = useState({
        id: '',
        name: '',
        details: '',
        imageurl: ''
    });
    const [file, setFile] = useState("");
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e) => {
      setFile(e.target.files[0]);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageUpload = () => {
         return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = error => reject(error);
                reader.readAsDataURL(file);
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const value = {name: form.name, details: form.details };
        if (file.name) {
            const url = await handleImageUpload();
            value.imageurl = url;
        }
        
        await set(ref(initDB, `records/${form.id}`), JSON.stringify(value));
        setLoading(false);
        alert('Details added successfully!');
        setForm({ id: '', name: '', details: '', imageurl: '' });
        setFile("");
    };

    return (
        <form className="add-details-container" onSubmit={handleSubmit}>
            <div>
                <label>
                    <span className="header">Mobile No.</span>
                    <input
                        type="text"
                        name="id"
                        value={form.id}
                        onChange={handleChange}
                        placeholder="Enter Mobile No..."
                    />
                </label>
            </div>
            <div>
                <label>
                    <span className="header">Name </span>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter Name..."
                    />
                </label>
            </div>
            {loading && (<div className="loading-spinner">
                            <div className="spinner"></div>
                            <span>Loading...</span>
                        </div> )}
            <div>
                <label>
                    <span className="header">Details</span>
                    <input
                        type="text"
                        name="details"
                        value={form.details}
                        onChange={handleChange}
                        placeholder="Enter Details..."
                    />
                </label>
            </div>
            <div>
                <label>
                    <span className="header">Image</span>
                    <input
                        type="file"
                        accept="image/*"
                        name="image"
                        onChange={handleFileChange}
                    />
                </label>
            </div>
            <button className="submit" type="submit">Submit</button>
        </form>
    );
};

export default AddDetails;