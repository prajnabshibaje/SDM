
import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {
    const [data, setData] = useState({
        pname: '',
        pprice: 0,
        pimage: ''
    })

    const [product, setProduct] = useState([])

    const handlechange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handlesubmit = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/add", data)
            console.log(res)
            alert("data added")
        } catch (error) {
            console.log(error)
            alert(error)
        }
    }

    const fetchData = async () => {
        try {
            const dt = await axios.get("http://localhost:5000/api/ret")
            setProduct(dt.data.data)
            console.log(dt)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchData()
    }, [product])

    const styles = {
        container: {
            minHeight: "100vh",
            background: "linear-gradient(135deg, #e0e7ff, #f5f3ff)",
            padding: "40px 20px",
            fontFamily: "Arial, sans-serif"
        },
        heading: {
            textAlign: "center",
            color: "#312e81",
            fontSize: "32px",
            marginBottom: "30px"
        },
        form: {
            maxWidth: "450px",
            margin: "0 auto 40px",
            padding: "30px",
            backgroundColor: "#ffffff",
            borderRadius: "16px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
        },
        label: {
            display: "block",
            marginBottom: "8px",
            color: "#374151",
            fontWeight: "600",
            fontSize: "14px"
        },
        input: {
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "15px",
            outline: "none",
            boxSizing: "border-box",
            backgroundColor: "#f9fafb"
        },
        button: {
            width: "100%",
            padding: "13px",
            backgroundColor: "#4f46e5",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s"
        },
        productHeading: {
            textAlign: "center",
            color: "#312e81",
            fontSize: "26px",
            marginBottom: "25px"
        },
        productContainer: {
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px"
        }
    }

    return (
        <div style={styles.container}>

            <h1 style={styles.heading}>Product Management</h1>

            <div style={styles.form}>

                <h2 style={{
                    textAlign: "center",
                    color: "#4f46e5",
                    marginBottom: "25px"
                }}>
                    Add New Product
                </h2>

                <label style={styles.label}>Product Name</label>
                <input
                    style={styles.input}
                    type="text"
                    placeholder="Enter product name"
                    name="pname"
                    onChange={handlechange}
                    value={data.pname}
                />

                <label style={styles.label}>Product Image URL</label>
                <input
                    style={styles.input}
                    type="text"
                    placeholder="Enter image URL"
                    name="pimage"
                    onChange={handlechange}
                    value={data.pimage}
                />

                <label style={styles.label}>Product Price (₹)</label>
                <input
                    style={styles.input}
                    type="number"
                    placeholder="Enter product price"
                    name="pprice"
                    onChange={handlechange}
                    value={data.pprice}
                />

                <button
                    style={styles.button}
                    onClick={handlesubmit}
                >
                    + Add Product
                </button>

            </div>

            <h2 style={styles.productHeading}>Our Products</h2>

            <div style={styles.productContainer}>
                {product.map((prod, idx) => (
                    <Card
                        key={idx}
                        image={prod.pimage}
                        name={prod.pname}
                        price={prod.pprice}
                        pid={prod._id}
                    />
                ))}
            </div>

        </div>
    )
}
