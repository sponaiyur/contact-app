import bcrypt from "bcrypt"
import {Router} from "express"
import jwt from 'jsonwebtoken'
import middleware from '../utils/middleware.js'
import User from '../models/users.js'

const usersRouter=Router()

usersRouter.get('/', async (req,res) => {
  const users = await User
  .find({})
  .populate('contacts',{name:1,phone:1})
  res.json(users)
})

usersRouter.post('/', async (req, res) => {
  try {
    const { username, name, password } = req.body

    const existingUser = await User.findOne({ username })
    if (existingUser) {
      return res.status(400).json({ error: 'Username already taken' })
    }

    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)

    const user = new User({
      username,
      name,
      passwordHash,
    })

    const savedUser = await user.save()
    console.log(savedUser)

    const userForToken = {
            username: user.username,
            id: user._id,
        }
    
        const token = jwt.sign(
            userForToken, 
            process.env.SECRET,
            { expiresIn: 60*60 } //token expires in 60*60 secs, i.e, in 1hr
        )

    res.status(201).json({token, username: savedUser.username, name: savedUser.name})
  } catch (err) {
    middleware.errorHandler(err)
  }
})

export default usersRouter