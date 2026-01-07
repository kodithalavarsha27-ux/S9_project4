import { Link } from "react-router-dom"
import React from "react";

const Contact = () => {
  return (
    <>
     <div className="head">
                <Link to="/">Main</Link>
                <Link to="/home">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <br></br>
                <h1>This is the contact page u know!!!!</h1>
                <input type="text" placeholder="msg to destination page" name="textMsg"></input>
            </div>
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>📞 Contact Us</h1>
        <p style={styles.subtitle}>
          We’d love to hear from you! Reach out anytime.
        </p>
        <div style={styles.infoBox}>
          <p><strong>📍 Address:</strong> Hyderabad, India</p>
          <p><strong>📧 Email:</strong> support@example.com</p>
          <p><strong>📱 Phone:</strong> +91 98765 43210</p>
        </div>

        <button style={styles.button}>Send Message</button>
      </div>
    </div>
    </>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    background: "#ffffff",
    padding: "40px",
    borderRadius: "15px",
    width: "90%",
    maxWidth: "450px",
    textAlign: "center",
    boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
  },
  heading: {
    color: "#4f46e5",
    marginBottom: "10px",
  },
  subtitle: {
    color: "#555",
    marginBottom: "25px",
  },
  infoBox: {
    textAlign: "left",
    marginBottom: "30px",
    color: "#333",
    lineHeight: "1.8",
  },
  button: {
    background: "linear-gradient(90deg, #ff758c, #ff7eb3)",
    border: "none",
    color: "#fff",
    padding: "12px 25px",
    fontSize: "16px",
    borderRadius: "25px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Contact;