import axios from 'axios'
const baseUrl="http://localhost:3001/api/contacts"

const getAll = token => {
    return axios.get(baseUrl, {
        headers: {Authorization: `Bearer ${token}`}
    })
}

const create = (newObject,token) => {
    return axios.post(baseUrl,newObject, {
        headers: {Authorization: `Bearer ${token}`}
    })
}

const update = (id,updatedObject,token) => {
    return axios.patch(`${baseUrl}/${id}`,updatedObject, {
        headers: {Authorization: `Bearer ${token}`}
    })
}

const remove = (id,token) => {
    return axios.delete(`${baseUrl}/${id}`,{
        headers: {Authorization: `Bearer ${token}`}
    })
}

export default { getAll,create,update,remove }