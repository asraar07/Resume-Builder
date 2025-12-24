const dotenv = require('dotenv')
dotenv.config()

if (!process.env.OPENAI_API_KEY) {
  throw new Error('❌ OPENAI_API_KEY is missing')
}
