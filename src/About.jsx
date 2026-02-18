import React, { useState, useEffect } from 'react';

const About = () => {
  // Testimonials carousel state
  const testimonials = [
    { name: 'John Doe', feedback: 'SoftServe Hub transformed our IT infrastructure efficiently.' },
    { name: 'Jane Smith', feedback: 'Amazing team! Delivered on time and exceeded expectations.' },
    { name: 'Mike Lee', feedback: 'Their digital solutions helped grow our business globally.' },
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000); // rotate every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ backgroundColor: '#0a0a0a', color: '#fff', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", minHeight: '100vh' }}>

      {/* ===== PAGE TITLE ===== */}
      <section style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h1 style={{ fontSize: '3.5em', fontWeight: 'bold', color: '#00ffff', textShadow: '2px 2px 15px #00ffff50', marginBottom: '20px' }}>
          About SoftServe Hub
        </h1>
        <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2em', color: '#ccc', lineHeight: '1.8' }}>
          SoftServe Hub is inspired by the global IT consulting and digital services leader SoftServe. We deliver innovation-driven solutions to help businesses transform with cutting-edge technology. Our services include software development, cloud engineering, AI/ML, data analytics, UX/UI design, and cybersecurity.
        </p>
      </section>

      {/* ===== OUR APPROACH ===== */}
      <section style={{ padding: '60px 20px', maxWidth: '1000px', margin: '0 auto' }}>
        <h2 style={{ color: '#ffcc00', fontSize: '2.2em', textAlign: 'center', marginBottom: '40px' }}>Our Approach</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '25px' }}>
          {[
            { title: 'Understand Needs', desc: 'We work closely with clients to understand challenges and goals.' },
            { title: 'Strategic Solutions', desc: 'Designing customized, scalable, and reliable digital solutions.' },
            { title: 'Development & Implementation', desc: 'End-to-end software engineering and deployment with best practices.' },
            { title: 'Results & Support', desc: 'Continuous support and optimization for sustainable growth.' }
          ].map((item, i) => (
            <div key={i} style={{
              backgroundColor: '#111',
              borderRadius: '15px',
              padding: '25px',
              width: '250px',
              textAlign: 'center',
              boxShadow: '0 0 20px #ffcc0050',
              transition: 'transform 0.3s, box-shadow 0.3s',
              cursor: 'default'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = '0 0 30px #ffcc0070';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 0 20px #ffcc0050';
            }}
            >
              <h3 style={{ color: '#ffcc00', marginBottom: '15px' }}>{item.title}</h3>
              <p style={{ color: '#ccc', fontSize: '1em' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CORE VALUES ===== */}
      <section style={{ padding: '60px 20px', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ color: '#00ffff', fontSize: '2.2em', marginBottom: '40px' }}>Our Core Values</h2>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '25px' }}>
          {[
            { title: 'Innovation', color: '#00ffff' },
            { title: 'Integrity', color: '#ff0077' },
            { title: 'Collaboration', color: '#00ff99' },
            { title: 'Excellence', color: '#ffcc00' }
          ].map((value, i) => (
            <div key={i} style={{
              backgroundColor: '#111',
              padding: '20px',
              borderRadius: '12px',
              width: '200px',
              boxShadow: `0 0 20px ${value.color}50`,
              transition: 'transform 0.3s, box-shadow 0.3s',
              cursor: 'default'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = `0 0 30px ${value.color}80`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = `0 0 20px ${value.color}50`;
            }}
            >
              <h3 style={{ color: value.color }}>{value.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ===== ACHIEVEMENTS / EXPERTISE ===== */}
      <section style={{ padding: '60px 20px', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ color: '#ff0077', fontSize: '2.2em', marginBottom: '40px' }}>Achievements & Expertise</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px' }}>
          {[
            { title: '100+ Projects', desc: 'Delivered projects across industries.' },
            { title: '50+ Clients', desc: 'Served global clients successfully.' },
            { title: 'AI & ML', desc: 'Advanced predictive analytics solutions.' },
            { title: 'Cloud & DevOps', desc: 'Reliable scalable infrastructure services.' },
            { title: 'Cybersecurity', desc: 'Protecting data and networks.' },
          ].map((item, i) => (
            <div key={i} style={{
              backgroundColor: '#111',
              padding: '25px',
              borderRadius: '15px',
              width: '220px',
              boxShadow: '0 0 20px #ff007750',
              transition: 'transform 0.3s, box-shadow 0.3s'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = '0 0 30px #ff007780';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 0 20px #ff007750';
            }}
            >
              <h3 style={{ color: '#ff0077', marginBottom: '10px' }}>{item.title}</h3>
              <p style={{ color: '#ccc', fontSize: '1em' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section style={{ padding: '60px 20px', backgroundColor: '#111', textAlign: 'center' }}>
        <h2 style={{ color: '#00ff99', fontSize: '2.2em', marginBottom: '40px' }}>Client Testimonials</h2>
        <div style={{
          maxWidth: '600px',
          margin: '0 auto',
          padding: '25px',
          borderRadius: '15px',
          backgroundColor: '#222',
          boxShadow: '0 0 20px #00ff9950'
        }}>
          <p style={{ fontStyle: 'italic', color: '#ccc' }}>"{testimonials[currentTestimonial].feedback}"</p>
          <p style={{ color: '#00ff99', fontWeight: 'bold', marginTop: '15px' }}>- {testimonials[currentTestimonial].name}</p>
        </div>
      </section>

      {/* ===== CALL TO ACTION ===== */}
      <section style={{ textAlign: 'center', marginTop: '50px', marginBottom: '50px' }}>
        <a href="/form" style={{
          padding: '15px 40px',
          backgroundColor: '#00ffff',
          color: '#0a0a0a',
          fontWeight: 'bold',
          borderRadius: '10px',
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

      {/* ===== FOOTER ===== */}
      <footer style={{
        padding: '30px 20px',
        textAlign: 'center',
        borderTop: '1px solid #333',
        color: '#888'
      }}>
        © 2026 SoftServe Hub. All rights reserved.
      </footer>
    </div>
  );
};

export default About;
