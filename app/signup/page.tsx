"use client"

import { useState } from "react"
import { useAuth } from "../AuthProvider"
import { AuthCard, AuthField } from "../components/AuthCard"
import { IconMail, IconUser } from "../components/icons"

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

  const handleSubmit = async () => {
    setError("")
    try {
      await signup(user.username, user.email, user.password)
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <AuthCard
    title="Бүртгүүлэх ✨"
    subtitle="Шинэ бүртгэл үүсгээрэй."
    image="/stories/horangi-gotgam.webp"
    // zoomed in on the boy and the tiger, so the title is not cut off at the edges
    imageClassName="lg:object-[26%_50%] lg:origin-bottom lg:scale-[1.42]"
    button="Бүртгүүлэх"
    error={error}
    onSubmit={handleSubmit}
    footer={{ text: "Бүртгэлтэй юу?", link: "Нэвтрэх", href: "/login" }}
    >
      <AuthField label="Хэрэглэгчийн нэр" name="username" autoComplete="username" value={user.username} onChange={handleInput} icon={<IconUser />} />
      <AuthField label="Имэйл" name="email" type="email" autoComplete="email" value={user.email} onChange={handleInput} icon={<IconMail />} />
      <AuthField label="Нууц үг" name="password" type="password" autoComplete="new-password" value={user.password} onChange={handleInput} />
    </AuthCard>
  )
}
