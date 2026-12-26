"use client"

import { useState } from "react"
import { useAuth } from "../AuthProvider"
import { AuthCard, AuthField } from "../components/AuthCard"
import { IconMail } from "../components/icons"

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

  const handleSubmit = async () => {
    setError("")
    try {
      await login(user.email, user.password)
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <AuthCard
    title="Тавтай морил 👋"
    subtitle="Мэдээллээ оруулна уу."
    image="/stories/haenim-dalnim.webp"
    // zoomed in on the children on the rope, so nothing is cut off at the edges
    imageClassName="lg:origin-bottom lg:scale-[1.35]"
    button="Нэвтрэх"
    error={error}
    onSubmit={handleSubmit}
    footer={{ text: "Бүртгэлгүй юу?", link: "Бүртгүүлэх", href: "/signup" }}
    >
      <AuthField label="Имэйл" name="email" type="email" autoComplete="email" value={user.email} onChange={handleInput} icon={<IconMail />} />
      <AuthField label="Нууц үг" name="password" type="password" autoComplete="current-password" value={user.password} onChange={handleInput} />
    </AuthCard>
  )
}
