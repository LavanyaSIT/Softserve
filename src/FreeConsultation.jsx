import React from 'react';

const FreeConsultation = () => {
  return (
    <div style={{
      backgroundColor: '#0a0a0a',  // Dark corporate background
      color: '#ffffff',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      padding: '60px 20px',
      minHeight: '100vh'
    }}>
      
      {/* ===== TITLE ===== */}
      <h1 style={{
        fontSize: '3em',
        fontWeight: 'bold',
        color: '#00ffff',
        textAlign: 'center',
        marginBottom: '40px',
        textShadow: '2px 2px 10px #00ffff50'
      }}>
        Free Consultation
      </h1>

      {/* ===== DESCRIPTION ===== */}
      <p style={{
        fontSize: '1.2em',
        lineHeight: '1.8',
        maxWidth: '900px',
        margin: '0 auto 40px auto',
        textAlign: 'center'
      }}>
        Have a question about your project or need professional IT guidance? Our team of technology experts is here to help. 
        Whether it's software development, data strategy, cloud solutions, or digital transformation planning — 
        we provide tailored consultation to help you move forward.
      </p>

      {/* ===== CONSULTATION CARD ===== */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '30px'
      }}>
        
        {/* Button linking to Google Form */}
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSd5hFhkmDLXFijmKehR2WgZ_TVrZ_reccB7n1keVDQW1f2zIA/viewform?usp=sf_link"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '18px 40px',
            backgroundColor: '#00ffff',
            color: '#0a0a0a',
            fontWeight: 'bold',
            fontSize: '1.3em',
            borderRadius: '12px',
            textDecoration: 'none',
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
          Open Consultation Form
        </a>

        {/* Info text */}
        <p style={{
          fontSize: '1em',
          color: '#cccccc',
          textAlign: 'center',
          maxWidth: '700px'
        }}>
          The form will open in a new tab with the full Google Form layout. 
          Our team will contact you with a personalized response based on your project details.
        </p>

        {/* Footer note */}
        <p style={{
          fontSize: '0.9em',
          color: '#888888',
          textAlign: 'center',
          maxWidth: '700px'
        }}>
          (Inspired by SoftServe’s official contact process: www.softserveinc.com)
        </p>
      </div>

      {/* ===== OPTIONAL DECORATIVE CARD ===== */}
      <div style={{
        marginTop: '60px',
        backgroundColor: '#111111',
        borderRadius: '15px',
        padding: '25px',
        maxWidth: '600px',
        marginLeft: 'auto',
        marginRight: 'auto',
        boxShadow: '0 0 20px #00ffff30',
        textAlign: 'center'
      }}>
        <h3 style={{ color: '#00ffff', marginBottom: '10px' }}>Why Choose Our Consultation?</h3>
        <p style={{ color: '#cccccc' }}>
          - Expert guidance from IT & business professionals<br/>
          - Tailored advice for your unique project<br/>
          - Fast response and actionable insights<br/>
        </p>
      </div>

    </div>
  );
}

export default FreeConsultation;
