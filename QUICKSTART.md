# ⚡ Quick Start Guide

## Setup in 3 Steps

### 1️⃣ Get a Gemini API Key

1. Visit: https://makersuite.google.com/app/apikey
2. Click **"Create API Key"**
3. Copy the key (starts with `AIza...`)

### 2️⃣ Configure Your Server

Open `.env` file and update:

```bash
OFFICIAL_EMAIL=your.actual.email@domain.com
GEMINI_API_KEY=AIza...your_actual_key_here
```

### 3️⃣ Start the Server

```bash
npm start
```

You should see:
```
🚀 BFHL API Server running on port 3000
📧 Official Email: your.actual.email@domain.com
```

---

## Test It Works

Open a new terminal and run:

```bash
# Test 1: Health check
curl http://localhost:3000/health

# Test 2: Fibonacci
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'

# Test 3: Prime numbers
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [2,4,7,9,11]}'
```

If you see JSON responses with `"is_success": true`, you're good to go! ✅

---

## Common Issues

**Server won't start?**
- Make sure port 3000 is not already in use
- Check that `.env` file exists

**AI endpoint fails?**
- Verify `GEMINI_API_KEY` is correct
- Check you have internet connection
- Ensure API key is active at Google AI Studio

**Math operations fail?**
- Check input types (arrays for prime/lcm/hcf, number for fibonacci)
- Ensure positive integers only

---

## Next Steps

1. ✅ **Local testing complete** → Ready to deploy!
2. 📚 **Read**: `DEPLOYMENT.md` for deployment instructions
3. 🚀 **Deploy to**: Render, Railway, or Vercel (see DEPLOYMENT.md)

---

## API Quick Reference

### Health Check
```bash
GET /health
```

### Operations (POST /bfhl)

**Fibonacci:**
```json
{"fibonacci": 7}
→ [0,1,1,2,3,5,8]
```

**Prime:**
```json
{"prime": [2,4,7,9,11]}
→ [2,7,11]
```

**LCM:**
```json
{"lcm": [12,18,24]}
→ 72
```

**HCF:**
```json
{"hcf": [24,36,60]}
→ 12
```

**AI:**
```json
{"AI": "What is the capital of Maharashtra?"}
→ "Mumbai"
```

---

## 🎯 Remember

- ✅ Exactly ONE operation key per request
- ✅ Proper data types (number, array, string)
- ✅ Positive integers for math operations
- ✅ Keep your API key secure

Happy coding! 🚀
