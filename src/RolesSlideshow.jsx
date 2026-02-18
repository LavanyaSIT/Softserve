import React, { useState } from "react";

const roles = [
  { title: "Java Developer", description: "Build enterprise-grade backend systems using Java and Spring Boot." },
  { title: "Web Developer", description: "Develop responsive and dynamic web applications." },
  { title: "Full Stack Developer", description: "Work on both frontend and backend technologies." },
  { title: "Python Developer", description: "Create scalable applications and automation solutions." },
  { title: "AI / Machine Learning Engineer", description: "Design intelligent AI systems and ML models." }
];

const RolesSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === roles.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? roles.length - 1 : prev - 1
    );
  };

  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>CAREER OPPORTUNITIES</h1>
      <p style={subTextStyle}>
        Join our team and build innovative digital solutions for global clients.
      </p>

      <div style={sliderWrapper}>
        <button onClick={prevSlide} style={arrowStyle}>‹</button>

        <div style={cardStyle}>
          <h3 style={titleStyle}>{roles[currentIndex].title}</h3>
          <p style={descStyle}>{roles[currentIndex].description}</p>
        </div>

        <button onClick={nextSlide} style={arrowStyle}>›</button>
      </div>
    </div>
  );
};

/* Styles */

const containerStyle = {
  textAlign: "center",
  padding: "80px 20px",
  backgroundColor: "#f4f4f4"
};

const headingStyle = {
  fontSize: "48px",
  fontWeight: "800",
  letterSpacing: "2px",
  marginBottom: "20px"
};

const subTextStyle = {
  maxWidth: "700px",
  margin: "0 auto 60px",
  fontSize: "18px",
  color: "#555"
};

const sliderWrapper = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "40px"
};

const cardStyle = {
  width: "500px",
  padding: "50px",
  backgroundColor: "#ffffff",
  borderRadius: "8px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  textAlign: "center"
};

const titleStyle = {
  fontSize: "28px",
  marginBottom: "20px",
  color: "#111"
};

const descStyle = {
  fontSize: "18px",
  color: "#666"
};

const arrowStyle = {
  fontSize: "28px",
  padding: "15px 20px",
  cursor: "pointer",
  backgroundColor: "#000",
  color: "#fff",
  border: "none",
  borderRadius: "4px"
};

export default RolesSection;
