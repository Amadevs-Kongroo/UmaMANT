import express from 'express'
import { openDb } from '../database/db.js'
import { Race } from '../models/race.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const db = await openDb()
    const races = await db.all('SELECT * FROM races ORDER BY year, month, turn_number')
    res.json(races.map(Race.fromDb))
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const db = await openDb()
    const race = await db.get('SELECT * FROM races WHERE id = ?', req.params.id)
    if (!race) {
      return res.status(404).json({ error: 'Race not found' })
    }
    res.json(Race.fromDb(race))
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/check-bonus', async (req, res) => {
  try {
    const { selectedRaceIds, bonusId } = req.body
    const db = await openDb()
    
    const bonus = await db.get('SELECT * FROM bonuses WHERE id = ?', bonusId)
    
    const allRaces = await db.all('SELECT * FROM races')
    const races = allRaces.map(Race.fromDb)
    
    const selectedRaces = races.filter(r => selectedRaceIds.includes(r.id))
    
    const qualifyingRaces = races.filter(race => {
      if (selectedRaceIds.includes(race.id)) return false
      
      const potentialSelection = [...selectedRaces, race]
      return checkBonusCompletion(potentialSelection, bonus)
    })
    
    res.json(qualifyingRaces)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

function checkBonusCompletion(selectedRaces, bonus) {
  const racesWithKeyword = selectedRaces.filter(r => 
    r.hasKeyword && r.keywordText === bonus.requirement_value
  )
  
  return racesWithKeyword.length >= 2
}

export default router
