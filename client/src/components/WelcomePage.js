import React from 'react';

const WelcomePage = ({ onNext }) => {
  return (
    <div className="page-transition">
      <div className="card text-center">
        <div className="mb-30">
          <h1 style={{ 
            fontSize: '2.5rem', 
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Welcome to Local Language Learning
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '30px' }}>
            Empowering migrants through language education
          </p>
        </div>

        <div className="mb-30">
          <div style={{ 
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            padding: '30px',
            borderRadius: '12px',
            marginBottom: '30px'
          }}>
            <h2 style={{ color: '#333', marginBottom: '15px' }}>
              About Our Mission
            </h2>
            <p style={{ lineHeight: '1.6', color: '#555' }}>
              Migrant workers often face challenges adapting to new regions due to language barriers, 
              which limit access to jobs, services, and social integration. Our platform provides 
              accessible, modular learning that teaches regional languages through weekly lessons, 
              using real-life scenarios and interactive content.
            </p>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '20px',
            borderRadius: '12px',
            marginBottom: '30px'
          }}>
            <h3 style={{ marginBottom: '10px' }}>What You'll Learn</h3>
            <ul style={{ textAlign: 'left', listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '8px' }}>✓ Basic greetings and introductions</li>
              <li style={{ marginBottom: '8px' }}>✓ Essential phrases for daily life</li>
              <li style={{ marginBottom: '8px' }}>✓ Shopping and cost-related vocabulary</li>
              <li style={{ marginBottom: '8px' }}>✓ Interactive translation tools</li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <button 
            className="btn" 
            onClick={onNext}
            style={{ 
              fontSize: '18px', 
              padding: '15px 40px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            }}
          >
            Start Learning →
          </button>
        </div>

        <div style={{ 
          marginTop: '40px', 
          padding: '20px',
          background: 'rgba(255, 255, 255, 0.8)',
          borderRadius: '12px',
          fontSize: '14px',
          color: '#666'
        }}>
          <p style={{ marginBottom: '10px' }}>
            <strong>Supported Languages:</strong> Hindi, Telugu, Kannada, Tamil, Bengali, Marathi, Urdu
          </p>
          <p>
            <strong>Project by:</strong> Edunet Foundation
          </p>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage; 