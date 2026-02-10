# BFHL Express API Server

A production-ready REST API server built with Express.js that provides mathematical operations and AI-powered question answering.

## 🚀 Features

- **Mathematical Operations**: Fibonacci series, Prime number filtering, LCM, and HCF calculations
- **AI Integration**: Single-word question answering using Google Gemini API
- **Robust Validation**: Input validation and error handling
- **Security**: Helmet.js for security headers, CORS enabled
- **Production-Ready**: Proper error handling, logging, and environment configuration

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google Gemini API key (for AI endpoint)

## 🔧 Installation

1. Clone or navigate to the project directory:
```bash
cd express-bfhl-api
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the values:
     ```
     PORT=3000
     OFFICIAL_EMAIL=your.email@example.com
     GEMINI_API_KEY=your_actual_gemini_api_key
     ```

4. Get your Gemini API key:
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Add it to your `.env` file

## 🏃 Running the Server

**Development/Local:**
```bash
npm start
```

The server will start on `http://localhost:3000`

## 📚 API Endpoints

### 1. GET /health

**Purpose**: Check server status

**Request**: No parameters needed

**Response**:
```json
{
  "is_success": true,
  "official_email": "your.email@example.com"
}
```

### 2. POST /bfhl

**Purpose**: Process mathematical or AI operations

**Important**: The request body must contain **exactly one** of these keys.

---

#### **Fibonacci Operation**

**Request**:
```json
{
  "fibonacci": 7
}
```

**Response**:
```json
{
  "is_success": true,
  "official_email": "your.email@example.com",
  "data": [0, 1, 1, 2, 3, 5, 8]
}
```

---

#### **Prime Numbers Operation**

**Request**:
```json
{
  "prime": [2, 4, 7, 9, 11]
}
```

**Response**:
```json
{
  "is_success": true,
  "official_email": "your.email@example.com",
  "data": [2, 7, 11]
}
```

---

#### **LCM Operation**

**Request**:
```json
{
  "lcm": [12, 18, 24]
}
```

**Response**:
```json
{
  "is_success": true,
  "official_email": "your.email@example.com",
  "data": 72
}
```

---

#### **HCF Operation**

**Request**:
```json
{
  "hcf": [24, 36, 60]
}
```

**Response**:
```json
{
  "is_success": true,
  "official_email": "your.email@example.com",
  "data": 12
}
```

---

#### **AI Operation**

**Request**:
```json
{
  "AI": "What is the capital city of Maharashtra?"
}
```

**Response**:
```json
{
  "is_success": true,
  "official_email": "your.email@example.com",
  "data": "Mumbai"
}
```

---

### Error Responses

All errors follow this format:

```json
{
  "is_success": false,
  "error": "Error message describing what went wrong"
}
```

**Common Error Cases**:
- Multiple operation keys in request body
- Invalid operation key
- Invalid input type (e.g., string instead of array)
- Missing or invalid data values
- AI API failures

## 🧪 Testing with cURL

**Health Check**:
```bash
curl http://localhost:3000/health
```

**Fibonacci**:
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'
```

**Prime Numbers**:
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [2, 4, 7, 9, 11]}'
```

**LCM**:
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"lcm": [12, 18, 24]}'
```

**HCF**:
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"hcf": [24, 36, 60]}'
```

**AI**:
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital city of Maharashtra?"}'
```

## 🌐 Deployment

### Deploy to Render

1. Create account on [Render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables:
   - `OFFICIAL_EMAIL`
   - `GEMINI_API_KEY`
6. Click "Create Web Service"

### Deploy to Railway

1. Create account on [Railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add environment variables in the Variables tab
5. Railway will auto-deploy

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts
4. Add environment variables:
   ```bash
   vercel env add OFFICIAL_EMAIL
   vercel env add GEMINI_API_KEY
   ```

## 📁 Project Structure

```
express-bfhl-api/
├── server.js              # Main Express server
├── middleware/
│   └── validation.js      # Request validation middleware
├── utils/
│   └── mathUtils.js       # Math operations (Fibonacci, Prime, LCM, HCF)
├── services/
│   └── aiService.js       # Google Gemini AI integration
├── .env                   # Environment variables (DO NOT COMMIT)
├── .env.example           # Environment template
├── .gitignore             # Git ignore rules
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

## 🛡️ Security Features

- **Helmet.js**: Adds security headers
- **CORS**: Configurable cross-origin resource sharing
- **Input Validation**: Strict validation on all inputs
- **Environment Variables**: Sensitive data stored securely
- **Error Handling**: Prevents information leakage in error messages

## 🐛 Troubleshooting

**Server won't start**:
- Check if port 3000 is available
- Verify `.env` file exists and is properly configured

**AI endpoint fails**:
- Verify `GEMINI_API_KEY` is set correctly
- Check API key is valid at Google AI Studio
- Ensure you have internet connection

**Math operations return errors**:
- Verify input types match requirements
- Check that arrays contain only positive integers
- Ensure Fibonacci input is a non-negative integer

## 📄 License

ISC

## 👨‍💻 Support

For issues or questions, please contact the official email configured in your environment variables.
