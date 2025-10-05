import mongoose from "mongoose"

const contactSchema = new mongoose.Schema({
    name: {
      type: String,
      required: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      validate: {//a more complex form of regex-checking, used for detailed checking
        validator: v => /^\d{10}$/.test(v), // regex checks for exactly 10 digits
        message: props => `${props.value} is not a valid phone number!`
      }
    },
    email: {
      type: String,
      required: true,
      validate: {
        validator: v => /^\S+@\S+\.\S+$/.test(v), // regex checks for exactly 10 digits
        message: props => `${props.value} is not a valid email id!`
      }
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
})

contactSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

export default mongoose.model('Contacts', contactSchema)