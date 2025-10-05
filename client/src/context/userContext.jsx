import { createContext, useState, useContext } from "react"

const UserContext = createContext()

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
      const savedUser = localStorage.getItem("userInfo")
      return savedUser ? JSON.parse(savedUser) : null
  })
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => useContext(UserContext)
