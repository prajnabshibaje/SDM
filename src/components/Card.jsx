

import React from 'react'
import axios from 'axios'

export default function Card({ image, name, price, pid }) {

    const stl = {
        backgroundColor: '#ffffff',
        color: '#1f2937',
        width: '250px',
        minHeight: '320px',
        border: 'none',
        borderRadius: '16px',
        padding: '15px',
        boxSizing: 'border-box',
        boxShadow: '0 5px 20px rgba(0,0,0,0.12)',
        textAlign: 'center',
        transition: '0.3s',
        overflow: 'hidden'
    }

    const imgStyle = {
        height: '150px',
        width: '100%',
        objectFit: 'cover',
        borderRadius: '12px',
        backgroundColor: '#f3f4f6'
    }

    const handleDelete = async (idd) => {
        try {
            const del = await axios.delete(`http://localhost:5000/api/delete/${idd}`)
            console.log(del)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div style={stl}>

            <img
                src={image}
                alt={name}
                style={imgStyle}
            />

            <h3 style={{
                fontSize: '19px',
                color: '#312e81',
                margin: '15px 0 8px',
                fontWeight: 'bold'
            }}>
                {name}
            </h3>

            <h3 style={{
                fontSize: '21px',
                color: '#059669',
                margin: '10px 0 18px'
            }}>
                ₹ {price}
            </h3>

            <button
                onClick={() => handleDelete(pid)}
                style={{
                    backgroundColor: '#ef4444',
                    color: 'white',
                    border: 'none',
                    padding: '10px 25px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    width: '100%'
                }}
            >
                Delete Product
            </button>

        </div>
    )
}
