import React, { useState, useEffect } from 'react';
import axios from 'axios';
import WelcomePage from './components/WelcomePage';
import LanguageSelection from './components/LanguageSelection';
import KeywordsPage from './components/KeywordsPage';
import Translator from './components/Translator';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [languages, setLanguages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Initialize database and load languages
    const initializeApp = async () => {
      try {
        setLoading(true);
        // Initialize database with sample data
        await axios.post('/api/init');
        
        // Load languages with cache busting
        const response = await axios.get('/api/languages', {
          headers: {
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache'
          }
        });
        setLanguages(response.data);
      } catch (error) {
        console.error('Error initializing app:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeApp();
  }, []);

  const handleNext = (page) => {
    setCurrentPage(page);
  };

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
    setCurrentPage('keywords');
  };

  const handleBack = () => {
    if (currentPage === 'keywords') {
      setCurrentPage('language-selection');
    } else if (currentPage === 'language-selection') {
      setCurrentPage('welcome');
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card text-center">
          <h2>Loading...</h2>
          <p>Please wait while we set up your language learning experience.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <div className="container">
        {currentPage === 'welcome' && (
          <WelcomePage onNext={() => handleNext('language-selection')} />
        )}
        
        {currentPage === 'language-selection' && (
          <LanguageSelection 
            languages={languages}
            onLanguageSelect={handleLanguageSelect}
            onBack={handleBack}
          />
        )}
        
        {currentPage === 'keywords' && selectedLanguage && (
          <KeywordsPage 
            language={selectedLanguage}
            onBack={handleBack}
            onNext={() => handleNext('translator')}
          />
        )}
        
        {currentPage === 'translator' && selectedLanguage && (
          <Translator 
            selectedLanguage={selectedLanguage}
            onBack={() => handleNext('keywords')}
          />
        )}
      </div>
    </div>
  );
}

export default App; 