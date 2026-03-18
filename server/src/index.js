import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import racesRouter from './routes/races.js'
import { initializeDb } from './database/db.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api/races', racesRouter)

async function startServer() {
  try {
    await initializeDb()
    
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
  }
}

startServer()
