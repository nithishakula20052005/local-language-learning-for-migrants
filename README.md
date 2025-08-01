# Local Language Learning for Migrants

A comprehensive language learning platform designed to help migrant workers adapt to new regions by learning local languages. This project is developed by the Edunet Foundation to address language barriers that limit access to jobs, services, and social integration.

## 🌟 Features

- **Welcome Page**: Introduction to the platform and its mission
- **Language Selection**: Choose from 7 regional languages (Hindi, Telugu, Kannada, Tamil, Bengali, Marathi, Urdu)
- **Essential Phrases**: Learn key vocabulary organized by categories (Greetings, Shopping, Introduction, etc.)
- **Interactive Translator**: Translate English words to selected languages
- **Modern UI**: Beautiful, responsive design with smooth animations
- **Low-bandwidth Optimized**: Designed for accessibility in various network conditions

## 🛠️ Technology Stack

- **Frontend**: React.js, HTML5, CSS3, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Additional**: Axios for API calls

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v14 or higher)
- npm (Node Package Manager)
- MongoDB (local installation or MongoDB Atlas)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd language
```

### 2. Install Dependencies

Install server dependencies:
```bash
npm install
```

Install client dependencies:
```bash
cd client
npm install
cd ..
```

### 3. Database Setup

Make sure MongoDB is running on your system. The application will automatically create the database and collections when you first run it.

### 4. Environment Variables

Create a `.env` file in the root directory (optional):
```
MONGODB_URI=mongodb://localhost:27017/language-learning
PORT=5000
```

## 🏃‍♂️ Running the Application

### Development Mode (Recommended)

Run both server and client concurrently:
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend React app on `http://localhost:3000`

### Production Mode

Build the client:
```bash
npm run build
```

Start the server:
```bash
npm start
```

## 📱 Application Flow

1. **Welcome Page**: Users are introduced to the platform and its mission
2. **Language Selection**: Users choose from 7 available languages
3. **Keywords Page**: Users learn essential phrases categorized by usage
4. **Translator**: Users can translate English words to their selected language

## 🗄️ Database Schema

### Languages Collection
```javascript
{
  name: String,        // Language name (e.g., "Hindi")
  code: String,        // Language code (e.g., "hindi")
  keywords: [{
    english: String,      // English phrase
    translation: String,  // Translated phrase
    pronunciation: String, // Pronunciation guide
    category: String      // Category (Greeting, Shopping, etc.)
  }]
}
```

### Translations Collection
```javascript
{
  english: String,     // English word
  translations: {
    hindi: String,
    telugu: String,
    kannada: String,
    tamil: String,
    bengali: String,
    marathi: String,
    urdu: String
  }
}
```

## 🎯 Supported Languages

1. **Hindi** - Most widely spoken in North India
2. **Telugu** - Primary language of Andhra Pradesh & Telangana
3. **Kannada** - Official language of Karnataka
4. **Tamil** - Ancient language of Tamil Nadu
5. **Bengali** - National language of Bangladesh
6. **Marathi** - Official language of Maharashtra
7. **Urdu** - National language of Pakistan

## 📚 Learning Categories

- **Greetings**: Hello, Hi, Good morning, Good night
- **Gratitude**: Thank you
- **Shopping**: How much is this?
- **Introduction**: What is your name?
- **Politeness**: Please
- **Apology**: Sorry
- **Basic**: Yes, No

## 🔧 API Endpoints

- `GET /api/languages` - Get all available languages
- `GET /api/languages/:code` - Get specific language by code
- `POST /api/translate` - Translate English text to selected language
- `POST /api/init` - Initialize database with sample data

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern Gradients**: Beautiful color schemes
- **Smooth Animations**: Page transitions and hover effects
- **Interactive Elements**: Buttons, cards, and forms
- **Category Filtering**: Filter phrases by usage category
- **Quick Translate**: Pre-defined common words for instant translation

## 🤝 Contributing

This project is developed by the Edunet Foundation. For contributions or questions, please contact the development team.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Edunet Foundation for the initiative
- All language experts who provided translations
- The migrant community for inspiration and feedback

---

**Project by**: Edunet Foundation  
**Version**: 1.0.0  
**Last Updated**: 2024 