const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/language-learning', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Connected to MongoDB');
}).catch((error) => {
  console.log('MongoDB connection failed, using in-memory data:', error.message);
});

const db = mongoose.connection;
db.on('error', (error) => {
  console.log('MongoDB connection error:', error.message);
});

// Language Schema
const languageSchema = new mongoose.Schema({
  name: String,
  code: String,
  keywords: [{
    english: String,
    translation: String,
    pronunciation: String,
    category: String
  }]
});

const Language = mongoose.model('Language', languageSchema);

// Translation Schema
const translationSchema = new mongoose.Schema({
  english: String,
  translations: {
    hindi: String,
    telugu: String,
    kannada: String,
    tamil: String,
    bengali: String,
    marathi: String,
    urdu: String
  }
});

const Translation = mongoose.model('Translation', translationSchema);

// In-memory fallback data
const fallbackLanguages = [
  {
    name: 'Hindi',
    code: 'hindi',
    keywords: [
      { english: 'Hello', translation: 'नमस्ते', pronunciation: 'Namaste', category: 'Greeting' },
      { english: 'Hi', translation: 'हाय', pronunciation: 'Hi', category: 'Greeting' },
      { english: 'Thank you', translation: 'धन्यवाद', pronunciation: 'Dhanyavaad', category: 'Gratitude' },
      { english: 'How much is this?', translation: 'यह कितने का है?', pronunciation: 'Yeh kitne ka hai?', category: 'Shopping' },
      { english: 'What is your name?', translation: 'आपका नाम क्या है?', pronunciation: 'Aapka naam kya hai?', category: 'Introduction' },
      { english: 'Good morning', translation: 'सुप्रभात', pronunciation: 'Suprabhat', category: 'Greeting' },
      { english: 'Good night', translation: 'शुभ रात्रि', pronunciation: 'Shubh ratri', category: 'Greeting' },
      { english: 'Please', translation: 'कृपया', pronunciation: 'Kripya', category: 'Politeness' },
      { english: 'Sorry', translation: 'माफ़ करें', pronunciation: 'Maaf karein', category: 'Apology' },
      { english: 'Yes', translation: 'हाँ', pronunciation: 'Haan', category: 'Basic' },
      { english: 'No', translation: 'नहीं', pronunciation: 'Nahi', category: 'Basic' }
    ]
  },
  {
    name: 'Telugu',
    code: 'telugu',
    keywords: [
      { english: 'Hello', translation: 'నమస్కారం', pronunciation: 'Namaskaram', category: 'Greeting' },
      { english: 'Hi', translation: 'హాయ్', pronunciation: 'Hi', category: 'Greeting' },
      { english: 'Thank you', translation: 'ధన్యవాదాలు', pronunciation: 'Dhanyavaadalu', category: 'Gratitude' },
      { english: 'How much is this?', translation: 'ఇది ఎంత?', pronunciation: 'Idi enta?', category: 'Shopping' },
      { english: 'What is your name?', translation: 'మీ పేరు ఏమిటి?', pronunciation: 'Mee peru emiti?', category: 'Introduction' },
      { english: 'Good morning', translation: 'శుభోదయం', pronunciation: 'Shubhodayam', category: 'Greeting' },
      { english: 'Good night', translation: 'శుభ రాత్రి', pronunciation: 'Shubha ratri', category: 'Greeting' },
      { english: 'Please', translation: 'దయచేసి', pronunciation: 'Dayachesi', category: 'Politeness' },
      { english: 'Sorry', translation: 'క్షమించండి', pronunciation: 'Kshaminchandi', category: 'Apology' },
      { english: 'Yes', translation: 'అవును', pronunciation: 'Avunu', category: 'Basic' },
      { english: 'No', translation: 'లేదు', pronunciation: 'Ledu', category: 'Basic' }
    ]
  },
  {
    name: 'Kannada',
    code: 'kannada',
    keywords: [
      { english: 'Hello', translation: 'ನಮಸ್ಕಾರ', pronunciation: 'Namaskara', category: 'Greeting' },
      { english: 'Hi', translation: 'ಹಾಯ್', pronunciation: 'Hi', category: 'Greeting' },
      { english: 'Thank you', translation: 'ಧನ್ಯವಾದ', pronunciation: 'Dhanyavaada', category: 'Gratitude' },
      { english: 'How much is this?', translation: 'ಇದು ಎಷ್ಟು?', pronunciation: 'Idu eshtu?', category: 'Shopping' },
      { english: 'What is your name?', translation: 'ನಿಮ್ಮ ಹೆಸರು ಏನು?', pronunciation: 'Nimma hesaru enu?', category: 'Introduction' },
      { english: 'Good morning', translation: 'ಶುಭೋದಯ', pronunciation: 'Shubhodaya', category: 'Greeting' },
      { english: 'Good night', translation: 'ಶುಭ ರಾತ್ರಿ', pronunciation: 'Shubha ratri', category: 'Greeting' },
      { english: 'Please', translation: 'ದಯವಿಟ್ಟು', pronunciation: 'Dayavittu', category: 'Politeness' },
      { english: 'Sorry', translation: 'ಕ್ಷಮಿಸಿ', pronunciation: 'Kshamisi', category: 'Apology' },
      { english: 'Yes', translation: 'ಹೌದು', pronunciation: 'Haudu', category: 'Basic' },
      { english: 'No', translation: 'ಇಲ್ಲ', pronunciation: 'Illu', category: 'Basic' }
    ]
  },
  {
    name: 'Tamil',
    code: 'tamil',
    keywords: [
      { english: 'Hello', translation: 'வணக்கம்', pronunciation: 'Vanakkam', category: 'Greeting' },
      { english: 'Hi', translation: 'ஹாய்', pronunciation: 'Hi', category: 'Greeting' },
      { english: 'Thank you', translation: 'நன்றி', pronunciation: 'Nandri', category: 'Gratitude' },
      { english: 'How much is this?', translation: 'இது எவ்வளவு?', pronunciation: 'Ithu evvalavu?', category: 'Shopping' },
      { english: 'What is your name?', translation: 'உங்கள் பெயர் என்ன?', pronunciation: 'Ungal peyar enna?', category: 'Introduction' },
      { english: 'Good morning', translation: 'காலை வணக்கம்', pronunciation: 'Kaalai vanakkam', category: 'Greeting' },
      { english: 'Good night', translation: 'இரவு வணக்கம்', pronunciation: 'Iravu vanakkam', category: 'Greeting' },
      { english: 'Please', translation: 'தயவுசெய்து', pronunciation: 'Thayavuseithu', category: 'Politeness' },
      { english: 'Sorry', translation: 'மன்னிக்கவும்', pronunciation: 'Mannikkavum', category: 'Apology' },
      { english: 'Yes', translation: 'ஆம்', pronunciation: 'Aam', category: 'Basic' },
      { english: 'No', translation: 'இல்லை', pronunciation: 'Illai', category: 'Basic' }
    ]
  },
  {
    name: 'Bengali',
    code: 'bengali',
    keywords: [
      { english: 'Hello', translation: 'হ্যালো', pronunciation: 'Hello', category: 'Greeting' },
      { english: 'Hi', translation: 'হাই', pronunciation: 'Hi', category: 'Greeting' },
      { english: 'Thank you', translation: 'ধন্যবাদ', pronunciation: 'Dhonyobad', category: 'Gratitude' },
      { english: 'How much is this?', translation: 'এটা কত?', pronunciation: 'Eta kot?', category: 'Shopping' },
      { english: 'What is your name?', translation: 'আপনার নাম কি?', pronunciation: 'Apanar nam ki?', category: 'Introduction' },
      { english: 'Good morning', translation: 'সুপ্রভাত', pronunciation: 'Shuprobhat', category: 'Greeting' },
      { english: 'Good night', translation: 'শুভ রাত্রি', pronunciation: 'Shubho ratri', category: 'Greeting' },
      { english: 'Please', translation: 'অনুগ্রহ করে', pronunciation: 'Onugroho kore', category: 'Politeness' },
      { english: 'Sorry', translation: 'দুঃখিত', pronunciation: 'Dukkhito', category: 'Apology' },
      { english: 'Yes', translation: 'হ্যাঁ', pronunciation: 'Hyan', category: 'Basic' },
      { english: 'No', translation: 'না', pronunciation: 'Na', category: 'Basic' }
    ]
  },
  {
    name: 'Marathi',
    code: 'marathi',
    keywords: [
      { english: 'Hello', translation: 'नमस्कार', pronunciation: 'Namaskar', category: 'Greeting' },
      { english: 'Hi', translation: 'हाय', pronunciation: 'Hi', category: 'Greeting' },
      { english: 'Thank you', translation: 'धन्यवाद', pronunciation: 'Dhanyavaad', category: 'Gratitude' },
      { english: 'How much is this?', translation: 'हे किती आहे?', pronunciation: 'He kiti aahe?', category: 'Shopping' },
      { english: 'What is your name?', translation: 'तुमचे नाव काय आहे?', pronunciation: 'Tumche naav kay aahe?', category: 'Introduction' },
      { english: 'Good morning', translation: 'सुप्रभात', pronunciation: 'Suprabhat', category: 'Greeting' },
      { english: 'Good night', translation: 'शुभ रात्री', pronunciation: 'Shubh ratri', category: 'Greeting' },
      { english: 'Please', translation: 'कृपया', pronunciation: 'Krupaya', category: 'Politeness' },
      { english: 'Sorry', translation: 'माफ करा', pronunciation: 'Maaf kara', category: 'Apology' },
      { english: 'Yes', translation: 'होय', pronunciation: 'Hoy', category: 'Basic' },
      { english: 'No', translation: 'नाही', pronunciation: 'Nahi', category: 'Basic' }
    ]
  },
  {
    name: 'Urdu',
    code: 'urdu',
    keywords: [
      { english: 'Hello', translation: 'ہیلو', pronunciation: 'Hello', category: 'Greeting' },
      { english: 'Hi', translation: 'ہائے', pronunciation: 'Hi', category: 'Greeting' },
      { english: 'Thank you', translation: 'شکریہ', pronunciation: 'Shukriya', category: 'Gratitude' },
      { english: 'How much is this?', translation: 'یہ کتنا ہے؟', pronunciation: 'Yeh kitna hai?', category: 'Shopping' },
      { english: 'What is your name?', translation: 'آپ کا نام کیا ہے؟', pronunciation: 'Aap ka naam kya hai?', category: 'Introduction' },
      { english: 'Good morning', translation: 'صبح بخیر', pronunciation: 'Subah bakhair', category: 'Greeting' },
      { english: 'Good night', translation: 'شب بخیر', pronunciation: 'Shab bakhair', category: 'Greeting' },
      { english: 'Please', translation: 'براہ کرم', pronunciation: 'Barah karam', category: 'Politeness' },
      { english: 'Sorry', translation: 'معذرت', pronunciation: 'Maazrat', category: 'Apology' },
      { english: 'Yes', translation: 'ہاں', pronunciation: 'Haan', category: 'Basic' },
      { english: 'No', translation: 'نہیں', pronunciation: 'Nahi', category: 'Basic' }
    ]
  }
];

// Simple translation fallback
const simpleTranslations = {
  'hello': {
    hindi: 'नमस्ते',
    telugu: 'నమస్కారం',
    kannada: 'ನಮಸ್ಕಾರ',
    tamil: 'வணக்கம்',
    bengali: 'হ্যালো',
    marathi: 'नमस्कार',
    urdu: 'ہیلو'
  },
  'thank you': {
    hindi: 'धन्यवाद',
    telugu: 'ధన్యవాదాలు',
    kannada: 'ಧನ್ಯವಾದ',
    tamil: 'நன்றி',
    bengali: 'ধন্যবাদ',
    marathi: 'धन्यवाद',
    urdu: 'شکریہ'
  },
  'how much': {
    hindi: 'कितना',
    telugu: 'ఎంత',
    kannada: 'ಎಷ್ಟು',
    tamil: 'எவ்வளவு',
    bengali: 'কত',
    marathi: 'किती',
    urdu: 'کتنا'
  }
};

// Routes

// Get all languages
app.get('/api/languages', async (req, res) => {
  try {
    const languages = await Language.find();
    if (languages.length === 0) {
      // Return fallback data if database is empty
      res.json(fallbackLanguages);
    } else {
      // Return only database languages to avoid duplication
      res.json(languages);
    }
  } catch (error) {
    // Return fallback data if database error
    console.log('Database error, using fallback data:', error.message);
    res.json(fallbackLanguages);
  }
});

// Get language by code
app.get('/api/languages/:code', async (req, res) => {
  try {
    const language = await Language.findOne({ code: req.params.code });
    if (!language) {
      // Try to find in fallback data
      const fallbackLanguage = fallbackLanguages.find(lang => lang.code === req.params.code);
      if (fallbackLanguage) {
        return res.json(fallbackLanguage);
      }
      return res.status(404).json({ message: 'Language not found' });
    }
    res.json(language);
  } catch (error) {
    // Try to find in fallback data
    const fallbackLanguage = fallbackLanguages.find(lang => lang.code === req.params.code);
    if (fallbackLanguage) {
      return res.json(fallbackLanguage);
    }
    res.status(500).json({ message: error.message });
  }
});

// Translate text
app.post('/api/translate', async (req, res) => {
  try {
    const { text, targetLanguage } = req.body;
    const translation = await Translation.findOne({ english: text.toLowerCase() });
    
    if (translation && translation.translations[targetLanguage]) {
      return res.json({ translation: translation.translations[targetLanguage] });
    }
    
    // Try simple translations fallback
    const simpleTranslation = simpleTranslations[text.toLowerCase()];
    if (simpleTranslation && simpleTranslation[targetLanguage]) {
      return res.json({ translation: simpleTranslation[targetLanguage] });
    }
    
    return res.status(404).json({ message: 'Translation not found' });
  } catch (error) {
    // Try simple translations fallback
    const simpleTranslation = simpleTranslations[req.body.text.toLowerCase()];
    if (simpleTranslation && simpleTranslation[req.body.targetLanguage]) {
      return res.json({ translation: simpleTranslation[req.body.targetLanguage] });
    }
    res.status(500).json({ message: error.message });
  }
});

// Initialize database with sample data
app.post('/api/init', async (req, res) => {
  try {
    // Clear existing data
    await Language.deleteMany({});
    await Translation.deleteMany({});

    // Insert languages using fallback data
    await Language.insertMany(fallbackLanguages);

    // Sample translations for the translator
    const translations = [
      {
        english: 'hello',
        translations: {
          hindi: 'नमस्ते',
          telugu: 'నమస్కారం',
          kannada: 'ನಮಸ್ಕಾರ',
          tamil: 'வணக்கம்',
          bengali: 'হ্যালো',
          marathi: 'नमस्कार',
          urdu: 'ہیلو'
        }
      },
      {
        english: 'thank you',
        translations: {
          hindi: 'धन्यवाद',
          telugu: 'ధన్యవాదాలు',
          kannada: 'ಧನ್ಯವಾದ',
          tamil: 'நன்றி',
          bengali: 'ধন্যবাদ',
          marathi: 'धन्यवाद',
          urdu: 'شکریہ'
        }
      },
      {
        english: 'how much',
        translations: {
          hindi: 'कितना',
          telugu: 'ఎంత',
          kannada: 'ಎಷ್ಟು',
          tamil: 'எவ்வளவு',
          bengali: 'কত',
          marathi: 'किती',
          urdu: 'کتنا'
        }
      }
    ];

    // Insert translations
    await Translation.insertMany(translations);

    res.json({ message: 'Database initialized successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 