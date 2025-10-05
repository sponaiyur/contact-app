import React, { useState } from "react"
import {Routes,Route} from 'react-router'
import LoginPage from './pages/LoginPage.jsx'
import HomePage from './pages/HomePage.jsx'

const App = () => {
    const [user,setUser] = useState(null)

    return (
        <div> 
            <Routes>
                <Route path="/" element={<LoginPage />}/>
                <Route path="/home" element={<HomePage />}/>
            </Routes>
        </div>
    )
}

export default App