import {response, Router} from "express"
import Contact from "../models/contacts.js"
import User from "../models/users.js"
import jwt from 'jsonwebtoken'
import dotenv from "dotenv"

dotenv.config()

const contactsRouter=Router()

contactsRouter.get('/', async (req,res) => {

  const decodedToken=jwt.verify(req.token, process.env.SECRET)
  if (!decodedToken || !decodedToken.id) {
    return res.json([])
  } 
  
  const user= await User.findById(decodedToken.id)
  Contact.find({user: decodedToken.id})
  //.populate('user',{username:1})
  .then(contacts => {
      //console.log("debug: contacts fetched:", contacts)
      res.json(contacts)
    })
})

contactsRouter.get('/:id', (req,res,next) => {
    Contact.findById(req.params.id)
    .then(contact => {
        if (contact) {
            res.json(contact)
        } else {
            res.status(404).end()
        }
    })
    .catch(error => next(error))
})


contactsRouter.post('/', async (req, res) => {
  const body = req.body

  const decodedToken=jwt.verify(req.token, process.env.SECRET)
  if (!decodedToken) {
    res.status(401).send("Unauthorized Access!")
  }
  console.log(decodedToken.id)
  const user= await User.findById(decodedToken.id)

  if (!user) {
    return res.status(400).json({ error: 'userId missing or not valid' })
  }
  //console.log("BODY:", req.body);
  if (!body.name) {
    return res.status(400).json({ error: 'name missing' })
  }

  const contact = new Contact({
    name: body.name,
    phone: body.phone,
    email:body.email,
    user:user._id
  })

  const savedContact=await contact.save()
  user.contacts = user.contacts.concat(savedContact._id)
  await user.save()

  res.status(201).json(savedContact)
})

contactsRouter.delete('/:id', (req, res) => {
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

contactsRouter.patch('/:id',(req,res) => {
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

export default contactsRouter