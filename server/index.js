/*import express from "express"
import cors from "cors"
import Contact from "./models/contacts.js"
import mongoose from "mongoose"

const app=express()
app.use(cors())
app.use(express.json())

app.get('/', (req,res) => {
  res.send('<h1>Hello World!</h1>')
})

app.get('/api/contacts', (req, res) => {
  Contact.find({}).then(contacts => {
      res.json(contacts)
  })
})

app.post('/api/contacts', (req, res) => {
  const body = req.body
  console.log("BODY:", req.body);
  if (!body.name) {
    return res.status(400).json({ error: 'name missing' })
  }

  const contact = new Contact({
    name: body.name,
    phone: body.phone,
    email:body.email
  })

  contact.save()
  .then(savedContact => res.status(201).json(savedContact))
  .catch(error => {
    res.status(400).json({error: error.message})
    console.log(res)
  })
})

app.get('/api/contacts/:id', (req, res) => {
  Contact.findById(req.params.id)
  .then(contact => {
    if (contact) {
      res.json(contact)
    } else {
      res.status(404).end()
    }
  })
  .catch(error => {
    console.log(error)
    res.status(400).send({error: 'malformatted id'})
  })
})

app.delete('/api/contacts/:id', (req, res) => {
  Contact.findByIdAndDelete(req.params.id)
    .then(result => {
      if (result) res.status(204).end() //204: no content returned by server
      else res.status(404).json({ error: 'contact not found' })
    })
    .catch (error => {
      console.error(error)
      res.status(400).json({ error: 'malformatted id' })
    })
    })

app.patch('/api/contacts/:id',(req,res) => {
  Contact.findByIdAndUpdate(req.params.id,req.body, {
    new: true,
    runValidators: true
  })
  .then(result => {
    if (result) res.status(200).json(result)  //redundant, but to learn syntax, i've written this
    else res.status(500)
  })
  .catch(error => console.log(error.message))
})

const errorHandler = (err,req,res,next) => {
  console.error(err.message)
  if (err.name === 'CastError') {
    return res.status(400).send({ error: 'malformatted id' })
  } else if (err.name === 'ValidationError') {
    return res.status(400).json({error: err.message})
  }

  next(err)
}

app.use(errorHandler)
const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))*/

import app from './app.js'
import config from './utils/config.js'
import logger from './utils/logger.js'

app.listen(config.PORT, () => logger.info(`Server running on port ${config.PORT}`))