import React, { useState } from 'react';

const LanguageSelection = ({ languages, onLanguageSelect, onBack }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  const handleLanguageClick = (language) => {
    setSelectedLanguage(language);
  };

  const handleNext = () => {
    if (selectedLanguage) {
      onLanguageSelect(selectedLanguage);
    }
  };

  return (
    <div className="page-transition">
      <div className="card">
        <div className="text-center mb-30">
          <h1 style={{ 
            fontSize: '2rem', 
            marginBottom: '10px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Choose Your Language
          </h1>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>
            Select the regional language you want to learn
          </p>
        </div>

        <div className="grid grid-3">
          {languages.map((language) => (
            <div
              key={language.code}
              className={`card language-card ${selectedLanguage?.code === language.code ? 'selected' : ''}`}
              onClick={() => handleLanguageClick(language)}
              style={{
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                border: selectedLanguage?.code === language.code ? '3px solid #667eea' : '2px solid #e1e5e9'
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '15px' }}>
                {getLanguageEmoji(language.code)}
              </div>
              <h3 style={{ 
                marginBottom: '10px',
                color: selectedLanguage?.code === language.code ? 'white' : '#333'
              }}>
                {language.name}
              </h3>
              <p style={{ 
                fontSize: '0.9rem',
                color: selectedLanguage?.code === language.code ? 'rgba(255,255,255,0.8)' : '#666'
              }}>
                {getLanguageDescription(language.code)}
              </p>
            </div>
          ))}
        </div>

        <div className="navigation-buttons">
          <button className="back-button" onClick={onBack}>
            ← Back
          </button>
          
          <button 
            className="btn" 
            onClick={handleNext}
            disabled={!selectedLanguage}
            style={{
              opacity: selectedLanguage ? 1 : 0.5,
              cursor: selectedLanguage ? 'pointer' : 'not-allowed'
            }}
          >
            Continue →
          </button>
        </div>

        {selectedLanguage && (
          <div style={{
            marginTop: '20px',
            padding: '15px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <p>
              <strong>Selected:</strong> {selectedLanguage.name}
            </p>
            <p style={{ fontSize: '0.9rem', marginTop: '5px' }}>
              You'll learn essential phrases and vocabulary in {selectedLanguage.name}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const getLanguageEmoji = (code) => {
  const emojis = {
    hindi: '🇮🇳',
    telugu: '🇮🇳',
    kannada: '🇮🇳',
    tamil: '🇮🇳',
    bengali: '🇧🇩',
    marathi: '🇮🇳',
    urdu: '🇵🇰'
  };
  return emojis[code] || '🌍';
};

const getLanguageDescription = (code) => {
  const descriptions = {
    hindi: 'Most widely spoken in North India',
    telugu: 'Primary language of Andhra Pradesh & Telangana',
    kannada: 'Official language of Karnataka',
    tamil: 'Ancient language of Tamil Nadu',
    bengali: 'National language of Bangladesh',
    marathi: 'Official language of Maharashtra',
    urdu: 'National language of Pakistan'
  };
  return descriptions[code] || 'Regional language';
};

export default LanguageSelection; 