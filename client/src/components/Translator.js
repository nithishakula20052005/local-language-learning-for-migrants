import React, { useState } from 'react';
import axios from 'axios';

const Translator = ({ selectedLanguage, onBack }) => {
  const [inputText, setInputText] = useState('');
  const [translation, setTranslation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to translate');
      return;
    }

    setLoading(true);
    setError('');
    setTranslation('');

    try {
      const response = await axios.post('/api/translate', {
        text: inputText.toLowerCase(),
        targetLanguage: selectedLanguage.code
      });
      
      setTranslation(response.data.translation);
    } catch (error) {
      setError('Translation not found. Try common words like "hello", "thank you", or "how much".');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleTranslate();
    }
  };

  const commonWords = [
    'hello',
    'thank you',
    'how much',
    'good morning',
    'good night',
    'please',
    'sorry',
    'yes',
    'no'
  ];

  const handleQuickTranslate = (word) => {
    setInputText(word);
    // Auto-translate after setting the word
    setTimeout(() => {
      handleTranslate();
    }, 100);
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
            English to {selectedLanguage.name} Translator
          </h1>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>
            Translate English words and phrases to {selectedLanguage.name}
          </p>
        </div>

        {/* Translation Input */}
        <div className="mb-30">
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '500',
              color: '#333'
            }}>
              Enter English text:
            </label>
            <input
              type="text"
              className="input"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type English words here..."
              style={{ fontSize: '16px' }}
            />
          </div>

          <button 
            className="btn" 
            onClick={handleTranslate}
            disabled={loading}
            style={{ 
              width: '100%',
              marginBottom: '20px',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Translating...' : 'Translate'}
          </button>

          {error && (
            <div style={{
              padding: '15px',
              background: '#ffe6e6',
              color: '#d63031',
              borderRadius: '8px',
              marginBottom: '20px',
              border: '1px solid #ff7675'
            }}>
              {error}
            </div>
          )}

          {translation && (
            <div className="translation-result">
              <div style={{ marginBottom: '10px', fontSize: '14px', opacity: 0.9 }}>
                Translation in {selectedLanguage.name}:
              </div>
              <div style={{ fontSize: '2rem', fontWeight: '600' }}>
                {translation}
              </div>
            </div>
          )}
        </div>

        {/* Quick Translate Buttons */}
        <div className="mb-30">
          <h3 style={{ marginBottom: '15px', color: '#333' }}>
            Quick Translate Common Words:
          </h3>
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '10px',
            justifyContent: 'center'
          }}>
            {commonWords.map((word) => (
              <button
                key={word}
                onClick={() => handleQuickTranslate(word)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  border: '2px solid #667eea',
                  background: 'transparent',
                  color: '#667eea',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#667eea';
                  e.target.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#667eea';
                }}
              >
                {word}
              </button>
            ))}
          </div>
        </div>

        {/* Translation Tips */}
        <div style={{
          padding: '20px',
          background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
          borderRadius: '12px',
          marginBottom: '30px',
          borderLeft: '4px solid #667eea'
        }}>
          <h3 style={{ marginBottom: '15px', color: '#333' }}>💡 Translation Tips:</h3>
          <ul style={{ 
            listStyle: 'none', 
            padding: 0,
            color: '#555',
            lineHeight: '1.6'
          }}>
            <li style={{ marginBottom: '8px' }}>• Try single words first, then phrases</li>
            <li style={{ marginBottom: '8px' }}>• Use simple, common English words</li>
            <li style={{ marginBottom: '8px' }}>• Click the quick translate buttons for common words</li>
            <li style={{ marginBottom: '8px' }}>• Practice saying the translations out loud</li>
          </ul>
        </div>

        {/* Navigation */}
        <div className="navigation-buttons">
          <button className="back-button" onClick={onBack}>
            ← Back to Phrases
          </button>
          
          <button 
            className="btn" 
            onClick={() => {
              setInputText('');
              setTranslation('');
              setError('');
            }}
          >
            Clear Translator
          </button>
        </div>

        {/* Language Info */}
        <div style={{
          marginTop: '30px',
          padding: '15px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <p style={{ marginBottom: '5px' }}>
            <strong>Currently translating to:</strong> {selectedLanguage.name}
          </p>
          <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>
            This translator helps you learn {selectedLanguage.name} vocabulary
          </p>
        </div>
      </div>
    </div>
  );
};

export default Translator; 