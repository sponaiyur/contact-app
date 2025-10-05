import axios from 'axios'
const baseUrl = "http://localhost:3001/api/users"

const register = async creds => {
    const res = await axios.post(baseUrl, creds)
    return res.data
}

export default { register }