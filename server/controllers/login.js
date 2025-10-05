import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { Router } from 'express'
import User from '../models/users.js'

const loginRouter = Router()
loginRouter.post('/',  async (req,res) => {
    const {username,password} = req.body

    const user = await User.findOne({username})
    const correctPassword = user === null
    ? false
    : await bcrypt.compare(password,user.passwordHash)
    
    if (!(user && correctPassword)) {
        return res.status(401)  //unauthorized transaction
        .json({error: 'Incorrect username/password'})
    }

    const userForToken = {
        username: user.username,
        id: user._id,
    }

    const token = jwt.sign(
        userForToken, 
        process.env.SECRET,
        { expiresIn: 60*60 } //token expires in 60*60 secs, i.e, in 1hr
    )

    res
    .status(200)
    .send({ token, username: user.username, name: user.name, id: user._id })
})

export default loginRouter
