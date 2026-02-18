import React, { useState, useEffect } from 'react';

const Home = () => {
  // For Career Opportunities slider
  const roles = [
    { title: 'Web Developer', description: 'Develop responsive and dynamic web applications.', type: 'IT' },
    { title: 'AI/ML Engineer', description: 'Build intelligent systems and predictive models.', type: 'IT' },
    { title: 'UI/UX Designer', description: 'Design modern and intuitive user interfaces.', type: 'IT' },
    { title: 'HR Manager', description: 'Manage human resources and employee relations.', type: 'Non-IT' },
    { title: 'Project Coordinator', description: 'Coordinate projects and teams efficiently.', type: 'Non-IT' },
    { title: 'Marketing Executive', description: 'Promote the brand and manage campaigns.', type: 'Non-IT' },
  ];

  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole(prev => (prev + 1) % roles.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      backgroundColor: '#0a0a0a',
      color: '#fff',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      overflowX: 'hidden'
    }}>

      {/* ===== HERO SECTION ===== */}
      <section style={{
        height: '90vh',
        background: 'linear-gradient(135deg, #00ffff, #0a0a0a)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 20px'
      }}>
        <h1 style={{ fontSize: '4em', fontWeight: 'bold', color: '#fff', textShadow: '2px 2px 20px #00ffff80' }}>
          SoftServe Hub
        </h1>
        <p style={{ fontSize: '1.5em', maxWidth: '700px', margin: '20px 0', lineHeight: '1.6' }}>
          Innovating Digital Transformation for IT & Business Success
        </p>
        <a href="/form" style={{
          padding: '15px 40px',
          backgroundColor: '#00ffff',
          color: '#0a0a0a',
          borderRadius: '10px',
          fontWeight: 'bold',
          textDecoration: 'none',
          fontSize: '1.2em',
          boxShadow: '0 5px 15px rgba(0,255,255,0.4)',
          transition: 'transform 0.3s, box-shadow 0.3s'
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'scale(1.05)';
          e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,255,255,0.6)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,255,255,0.4)';
        }}
        >
          Get Free Consultation
        </a>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5em', fontWeight: 'bold', color: '#00ffff', marginBottom: '40px' }}>
          Our Services
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '30px' }}>
          {['Software Development', 'Cloud & DevOps', 'AI & ML', 'Data Analytics', 'Cybersecurity', 'UX/UI Design'].map((service, i) => (
            <div key={i} style={{
              backgroundColor: '#111',
              padding: '25px',
              borderRadius: '15px',
              width: '250px',
              textAlign: 'center',
              boxShadow: '0 0 15px #00ffff50',
              transition: 'transform 0.3s, box-shadow 0.3s',
              cursor: 'default'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = '0 0 25px #00ffff70';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 0 15px #00ffff50';
            }}
            >
              <h3 style={{ color: '#00ffff', marginBottom: '10px' }}>{service}</h3>
              <p style={{ color: '#ccc' }}>Professional solutions for {service.toLowerCase()} to drive business growth.</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CAREER OPPORTUNITIES SLIDER ===== */}
      <section style={{ padding: '80px 20px', textAlign: 'center', backgroundColor: '#111' }}>
        <h2 style={{ fontSize: '2.5em', fontWeight: 'bold', color: '#ffcc00', marginBottom: '40px' }}>
          Career Opportunities
        </h2>
        <div style={{
          backgroundColor: '#222',
          padding: '30px',
          borderRadius: '15px',
          width: '400px',
          margin: '0 auto',
          boxShadow: '0 0 20px #ffcc0050'
        }}>
          <h3 style={{ color: '#ffcc00', marginBottom: '15px' }}>{roles[currentRole].title}</h3>
          <p style={{ color: '#ccc', marginBottom: '10px' }}>{roles[currentRole].description}</p>
          <span style={{ color: roles[currentRole].type === 'IT' ? '#00ffff' : '#00ff99', fontWeight: 'bold' }}>
            {roles[currentRole].type} Role
          </span>
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5em', fontWeight: 'bold', color: '#00ffff', marginBottom: '30px' }}>
          About SoftServe Hub
        </h2>
        <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2em', color: '#ccc', lineHeight: '1.6' }}>
          SoftServe Hub delivers innovation-driven solutions to help businesses transform with cutting-edge technology. 
          Our services include software development, cloud engineering, AI/ML, data analytics, UX/UI design, and cybersecurity.
        </p>
        <a href="/about" style={{
          display: 'inline-block',
          marginTop: '30px',
          padding: '12px 30px',
          backgroundColor: '#00ffff',
          color: '#0a0a0a',
          fontWeight: 'bold',
          borderRadius: '10px',
          textDecoration: 'none',
          fontSize: '1.1em'
        }}>Read More About Us</a>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section style={{ padding: '80px 20px', textAlign: 'center', backgroundColor: '#111' }}>
        <h2 style={{ fontSize: '2.5em', fontWeight: 'bold', color: '#00ff99', marginBottom: '40px' }}>
          What Our Clients Say
        </h2>
        {[
          {name: 'John Doe', feedback: 'SoftServe Hub transformed our IT infrastructure efficiently.'},
          {name: 'Jane Smith', feedback: 'Amazing team! Delivered on time and exceeded expectations.'},
          {name: 'Mike Lee', feedback: 'Their digital solutions helped grow our business.'}
        ].map((t, i) => (
          <div key={i} style={{
            maxWidth: '600px',
            backgroundColor: '#222',
            margin: '20px auto',
            padding: '25px',
            borderRadius: '15px',
            boxShadow: '0 0 20px #00ff9950'
          }}>
            <p style={{ color:'#ccc', fontStyle:'italic' }}>"{t.feedback}"</p>
            <p style={{ color:'#00ff99', fontWeight:'bold', marginTop:'10px' }}>- {t.name}</p>
          </div>
        ))}
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={{
        padding: '40px 20px',
        textAlign: 'center',
        backgroundColor: '#0a0a0a',
        borderTop: '1px solid #333'
      }}>
        <p style={{ color: '#888' }}>
          © 2026 SoftServe Hub. All rights reserved. | <a href="/form" style={{ color: '#00ffff' }}>Get Free Consultation</a>
        </p>
      </footer>

    </div>
  );
}

export default Home;
