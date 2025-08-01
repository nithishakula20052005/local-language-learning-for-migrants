import React, { useState } from 'react';

const KeywordsPage = ({ language, onBack, onNext }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Phrases' },
    { id: 'Greeting', name: 'Greetings' },
    { id: 'Gratitude', name: 'Gratitude' },
    { id: 'Shopping', name: 'Shopping' },
    { id: 'Introduction', name: 'Introduction' },
    { id: 'Politeness', name: 'Politeness' },
    { id: 'Apology', name: 'Apology' },
    { id: 'Basic', name: 'Basic' }
  ];

  const filteredKeywords = selectedCategory === 'all' 
    ? language.keywords 
    : language.keywords.filter(keyword => keyword.category === selectedCategory);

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
            Essential {language.name} Phrases
          </h1>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>
            Learn these key phrases to help you communicate effectively
          </p>
        </div>

        {/* Category Filter */}
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px', color: '#333' }}>Filter by Category:</h3>
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '10px',
            justifyContent: 'center'
          }}>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  border: '2px solid',
                  borderColor: selectedCategory === category.id ? '#667eea' : '#e1e5e9',
                  background: selectedCategory === category.id ? '#667eea' : 'transparent',
                  color: selectedCategory === category.id ? 'white' : '#333',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'all 0.3s ease'
                }}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Keywords List */}
        <div className="mb-30">
          {filteredKeywords.map((keyword, index) => (
            <div key={index} className="keyword-item">
              <div className="category-badge">
                {keyword.category}
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    marginBottom: '8px', 
                    color: '#333',
                    fontSize: '1.2rem'
                  }}>
                    {keyword.english}
                  </h3>
                  
                  <div style={{ 
                    fontSize: '1.5rem', 
                    marginBottom: '10px',
                    fontWeight: '500',
                    color: '#667eea'
                  }}>
                    {keyword.translation}
                  </div>
                  
                  <div className="pronunciation">
                    Pronunciation: <strong>{keyword.pronunciation}</strong>
                  </div>
                </div>
                
                <div style={{ 
                  marginLeft: '20px',
                  padding: '10px',
                  background: '#f8f9fa',
                  borderRadius: '8px',
                  minWidth: '60px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '5px' }}>
                    Practice
                  </div>
                  <button
                    style={{
                      background: '#667eea',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: '40px',
                      height: '40px',
                      cursor: 'pointer',
                      fontSize: '18px'
                    }}
                    onClick={() => {
                      // In a real app, this would play audio
                      alert(`Practice: ${keyword.pronunciation}`);
                    }}
                  >
                    🔊
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="navigation-buttons">
          <button className="back-button" onClick={onBack}>
            ← Back to Language Selection
          </button>
          
          <button className="btn" onClick={onNext}>
            Try Translator →
          </button>
        </div>

        {/* Learning Tips */}
        <div style={{
          marginTop: '30px',
          padding: '20px',
          background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
          borderRadius: '12px',
          borderLeft: '4px solid #667eea'
        }}>
          <h3 style={{ marginBottom: '15px', color: '#333' }}>💡 Learning Tips:</h3>
          <ul style={{ 
            listStyle: 'none', 
            padding: 0,
            color: '#555',
            lineHeight: '1.6'
          }}>
            <li style={{ marginBottom: '8px' }}>• Practice pronunciation by repeating after the audio</li>
            <li style={{ marginBottom: '8px' }}>• Use these phrases in real conversations</li>
            <li style={{ marginBottom: '8px' }}>• Try the translator to learn more words</li>
            <li style={{ marginBottom: '8px' }}>• Focus on one category at a time</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default KeywordsPage; 