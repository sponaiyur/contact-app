import { useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Trash2, LogOut, Search, UserCircle } from 'lucide-react'
import contactService from '../services/contacts.js'
import { useUser } from '../context/userContext.jsx'
import { useNavigate } from "react-router-dom"
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'

const HomePage = () => {
    const [persons, setPersons] = useState([]) 
    const [newName, setNewName] = useState('')
    const [newPhone, setNewPhone] = useState('')
    const [newEmail, setNewEmail] = useState('')
    const [search,setSearch] = useState('')
    const { user,setUser } = useUser()
    const navigate=useNavigate()

    useEffect(() => {
    const fetchContacts = async () => {
        try {
        console.log("effect");
        const response = await contactService.getAll(user.token) // token-based filter
        console.log("API response:", response.data)
        setPersons(response.data)
        } catch (error) {
        console.error("Error fetching contacts:", error)
        }
    }

    fetchContacts(user?.token ?? "")
    }, [user?.token])

    const addContact = (event) => {
    event.preventDefault()

        if (String(newPhone).trim().length!=10) {
            toast.error("phone number must be 10 digits long!")
            return
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(newEmail.trim())) {
            toast.error("Please enter a valid email address!")
            return
        }

        const changePhone = (contact) => {
            const id=contact.id
            const updatedObject={
                //...contact,
                phone:newPhone,
                email: newEmail}
            contactService.update(id,updatedObject,user?.token)
            .then(response => {
                setPersons(persons.map(p => p.id === contact.id ? { ...p, phone: newPhone, email:newEmail} : p))
                toast.success(`${contact.name}'s contact updated successfully`)
            })
        }

        const isDuplicate = persons.some(person => 
            person.name.trim().toLowerCase() === newName.trim().toLowerCase() &&
            person.email.trim().toLowerCase() === newEmail.trim().toLowerCase() &&
            String(person.phone).trim() === newPhone.trim()
        )

        if (isDuplicate) {
            toast.error("Contact already added")
            return
        }

        const existingContact= persons.find(person => person.name.toLowerCase()===newName.trim().toLowerCase())
            if (existingContact) {
                toast(({ closeToast }) => (
                    <div>
                        <p>{existingContact.name} already exists. Update contact?</p>
                        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
                            <Button size="sm" onClick={() => {
                                changePhone(existingContact) //contact updation
                                closeToast()
                            }}>OK</Button>
                            <Button size="sm" variant="outline" onClick={() => closeToast()}>Cancel</Button>
                        </div>
                    </div>
                ), { autoClose: false })

                return
            } 

        const contactObject = {
            name: newName, 
            phone: newPhone, 
            email: newEmail,
            user: user.id
        }
        contactService
        .create(contactObject,user.token) 
        .then(response => {
            setPersons(persons.concat(response.data))
            toast.success(`${response.data.name} contact added`)
            setNewName('')
            setNewPhone('')
            setNewEmail('')
        })  
        .catch(() =>  toast.error("contact not added"))
    }

    const deleteContact = (id) => {
        contactService.remove(id,user.token)
        .then(response => {
            setPersons(persons.filter(person => person.id !== id))
            toast.success(`contact successfully deleted`)
        })
        .catch(() => toast.error("could not delete contact"))
    }

    const handleLogout = event => {
        event.preventDefault()
        localStorage.removeItem("userInfo")
        setUser(null)
        navigate('/')
    }

    return (
        <div className="min-h-screen bg-background p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <UserCircle className="h-10 w-10 text-primary" />
                        <div>
                            <h1 className="text-3xl font-bold">Welcome, {user?.name || 'User'}!</h1>
                            <p className="text-muted-foreground">Manage your contacts</p>
                        </div>
                    </div>
                    <Button variant="outline" onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                    </Button>
                </div>

                {/* Add Contact Form */}
                <Card>
                    <CardHeader>
                        <CardTitle>Add New Contact</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={addContact} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Name</label>
                                    <Input 
                                        value={newName} 
                                        onChange={(event) => setNewName(event.target.value)}
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Phone</label>
                                    <Input 
                                        value={newPhone} 
                                        onChange={(event) => setNewPhone(event.target.value)}
                                        placeholder="1234567890"
                                        type="tel"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Email</label>
                                    <Input 
                                        value={newEmail} 
                                        onChange={(event) => setNewEmail(event.target.value)}
                                        placeholder="john@example.com"
                                        type="email"
                                    />
                                </div>
                            </div>
                            <Button type="submit">Add Contact</Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Contacts List */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Contacts</CardTitle>
                            <div className="flex items-center gap-2 w-64">
                                <Search className="h-4 w-4 text-muted-foreground" />
                                <Input 
                                    value={search} 
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Search contacts..."
                                    className="h-9"
                                />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-md border">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b bg-muted/50">
                                        <th className="text-left p-4 font-medium">Name</th>
                                        <th className="text-left p-4 font-medium">Phone</th>
                                        <th className="text-left p-4 font-medium">Email</th>
                                        <th className="text-left p-4 font-medium w-20">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {persons
                                        .filter((contact) => 
                                            contact.name.toLowerCase().includes(search.toLowerCase())
                                        )
                                        .map((contact) => ( 
                                            <tr key={contact.id} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                                                <td className="p-4">{contact.name}</td>
                                                <td className="p-4">{contact.phone}</td>
                                                <td className="p-4">{contact.email}</td>
                                                <td className="p-4">
                                                    <Button 
                                                        variant="ghost" 
                                                        size="icon"
                                                        onClick={() => deleteContact(contact.id)}
                                                        className="hover:bg-destructive/10 hover:text-destructive"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))
                                    }
                                </tbody>
                            </table>
                            {persons.filter((contact) => 
                                contact.name.toLowerCase().includes(search.toLowerCase())
                            ).length === 0 && (
                                <div className="text-center py-8 text-muted-foreground">
                                    No contacts found
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <ToastContainer theme="dark" />
        </div>
    )
}

export default HomePage