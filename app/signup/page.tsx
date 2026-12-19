"use client"

import { useState } from "react"
import Link from "next/link"
import { useAuth } from "../AuthProvider"

export default function Page() {
  const { signup } = useAuth()

  const [error, setError] = useState("")
  const [user, setUser] = useState({
    username: "",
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
      await signup(user.username, user.email, user.password)
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
  <form onSubmit={handleSubmit}>
    <h1>Бүртгүүлэх</h1>
    <input
    placeholder="хэрэглэгчийн нэр"
    value={user.username}
    onChange={handleInput}
    name="username"
    ></input><br/>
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
    <button type="submit">Бүртгүүлэх</button>
    <br/>
    <Link href="/login">Бүртгэлтэй юу? Нэвтрэх</Link>
  </form>
)
}
