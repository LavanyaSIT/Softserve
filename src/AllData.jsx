import React, { useEffect, useState } from 'react';

const AllData = () => {
  const [roles, setRoles] = useState([]);

  // Fetch roles from Spring Boot backend
  useEffect(() => {
    async function fetchRoles() {
      try {
        let res = await fetch("http://localhost:8080/fetchAll"); // Your Spring Boot API
        let data = await res.json();
        setRoles(data);
      } catch (err) {
        console.error("Error fetching roles:", err);
      }
    }
    fetchRoles();
  }, []);

  return (
    <div className="container" style={{ overflowX:'hidden', paddingTop:'50px', paddingBottom:'50px' }}>
      <h2 style={{ textAlign:'center', marginBottom:'30px' }}>Career Opportunities at SoftServeHub</h2>

      <div style={{
        display:'flex',
        gap:'20px',
        animation:'scroll 20s linear infinite'
      }}>
        {roles.map((role) => (
          <div 
            key={role.id} 
            style={{
              minWidth:'250px',
              backgroundColor: role.job.toLowerCase().includes("it") ? "#00ffff20" : "#ffcc0020",
              padding:'20px',
              borderRadius:'10px',
              textAlign:'center',
              fontWeight:'bold'
            }}
          >
            <h3>{role.job}</h3>
            <p>{role.name}</p>
            <p>{role.gender}</p>
            <p>Salary: ${role.sal}</p>
          </div>
        ))}
      </div>

      {/* Animation for scrolling */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }

        /* Optional: pause scrolling on hover */
        div:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}

export default AllData;
