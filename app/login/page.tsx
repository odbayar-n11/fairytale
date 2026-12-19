"use client"

import { useState } from "react"
import Link from "next/link"
import { useAuth } from "../AuthProvider"

export default function Page() {
  const { login } = useAuth()

  const [error, setError] = useState("")
  const [user, setUser] = useState({
    email: "",
    password: ""
  })

  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, [event.target.name]: event.target.value})
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError("")
    try {
      await login(user.email, user.password)
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
  <form onSubmit={handleSubmit}>
    <h1>Нэвтрэх</h1>
    <input 
    placeholder="имэйл"
    value={user.email}
    onChange={handleInput}
    name="email"
    type="email"
    ></input><br/>
    <input 
    placeholder="нууц үг"
    value={user.password}
    onChange={handleInput}
    name="password"
    type="password"
    ></input><br/>
    {error && <p style={{ color: "red" }}>{error}</p>}
    <button type="submit">Нэвтрэх</button>
    <br/>
    <Link href="/signup">Бүртгэлгүй юу? Бүртгүүлэх</Link>
  </form>
)
}
