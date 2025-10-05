import express from "express"
import mongoose from "mongoose"
import config from "./utils/config.js"
import logger from "./utils/logger.js"
import contactsRouter from "./controllers/contacts.js"
import loginRouter from "./controllers/login.js"
import usersRouter from "./controllers/users.js"
import middleware from "./utils/middleware.js"
import cors from "cors"

const app = express()

logger.info('connecting to', config.MONGO_URI)

mongoose
  .connect(config.MONGO_URI)
  .then(() => {
    logger.info('connected to MongoDB')
  })
  .catch((error) => {
    logger.error('error connection to MongoDB:', error.message)
  })

app.use(cors())
app.use(express.json())
app.use(middleware.requestLogger)
app.use(middleware.getTokenFrom)

app.use('/api/login', loginRouter)
app.use('/api/contacts', contactsRouter)
app.use('/api/users',usersRouter)


app.use(middleware.unknownEndpoint)
app.use(middleware.errorHandler)

export default app