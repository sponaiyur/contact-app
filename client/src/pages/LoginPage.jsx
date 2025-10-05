import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useUser } from "../context/userContext.jsx"
import loginService from "../services/login.js"
import registerService from "../services/register.js"
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { UserCircle, LogIn, UserPlus } from 'lucide-react'

const LoginPage = () => {
    const [username,setUsername]=useState('')
    const [password,setPassword] = useState('')
    const [name,setName] = useState('')
    const [isLogin, setIsLogin] = useState(true)
    //const [errorMessage,setErrorMessage] = useState(null)
    //const [user,setUser]=useState(null)
    const { setUser } = useUser()
    const navigate=useNavigate()

    const handleLogin = async (event) => {
        event.preventDefault()
        try {
            const loggeduser = await loginService.login({username,password})
            localStorage.setItem("userInfo", JSON.stringify(loggeduser))
            setUser(loggeduser)
            navigate('/home')
            setUsername('')
            setPassword('')
            console.log(loggeduser)
            
        } catch {
            console.log("Invalid Credentials")
        }
    }

    const handleRegister = async (event) => {
        event.preventDefault()
        try{
            console.log("payload from frontend:",{username,name,password})
            const registereduser = await registerService.register({username,name,password})
            localStorage.setItem("userInfo", JSON.stringify(registereduser))
            setUser(registereduser)
            navigate('/home')
            setUsername('')
            setPassword('')
            console.log(registereduser)
        } catch(err) {
            console.log("Error in adding user:", err.message)
        }
    } 


    return(
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <UserCircle className="h-16 w-16 mx-auto text-primary mb-4" />
                    <h1 className="text-4xl font-bold mb-2">Contact App</h1>
                    <p className="text-muted-foreground">Manage your contacts efficiently</p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            {isLogin ? (
                                <>
                                    <LogIn className="h-5 w-5" />
                                    Login
                                </>
                            ) : (
                                <>
                                    <UserPlus className="h-5 w-5" />
                                    Register
                                </>
                            )}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isLogin ? (
                            <form onSubmit={handleLogin} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Username</label>
                                    <Input
                                        type="text"
                                        value={username}
                                        onChange={({ target }) => setUsername(target.value)}
                                        placeholder="Enter your username"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Password</label>
                                    <Input
                                        type="password"
                                        value={password}
                                        onChange={({ target }) => setPassword(target.value)}
                                        placeholder="Enter your password"
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    className="w-full transition-colors duration-200 border border-gray-300hover:bg-primary/80 cursor-pointer"
                                > {/*modify the button clause later, doesn't seem to work properly*/}
                                    <LogIn className="mr-2 h-4 w-4" />
                                    Login
                                </Button>
                                <div className="text-center">
                                    <p className="text-sm text-muted-foreground">
                                        Don't have an account?{' '}
                                        <button
                                            type="button"
                                            onClick={() => setIsLogin(false)}
                                            className="text-primary hover:underline font-medium transition-colors duration-200 hover:text-gray-300"
                                        >
                                            Register here
                                        </button>
                                    </p>
                                </div>
                            </form>
                        ) : (
                            <form onSubmit={handleRegister} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Name</label>
                                    <Input
                                        type="text"
                                        value={name}
                                        onChange={({ target }) => setName(target.value)}
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Username</label>
                                    <Input
                                        type="text"
                                        value={username}
                                        onChange={({ target }) => setUsername(target.value)}
                                        placeholder="Choose a username"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Password</label>
                                    <Input
                                        type="password"
                                        value={password}
                                        onChange={({ target }) => setPassword(target.value)}
                                        placeholder="Create a password"
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    className="w-full transition-colors border border-gray-300 cursor-pointer duration-200 hover:bg-primary/80"
                                >
                                    <UserPlus className="mr-2 h-4 w-4" />
                                    Register
                                </Button>
                                <div className="text-center">
                                    <p className="text-sm text-muted-foreground">
                                        Already have an account?{' '}
                                        <button
                                            type="button"
                                            onClick={() => setIsLogin(true)}
                                            className="text-primary hover:underline font-medium transition-colors duration-200 hover:text-gray-300"
                                        >
                                            Login here
                                        </button>
                                    </p>
                                </div>
                            </form>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

export default LoginPage