"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { IconEye } from "./icons"
import { BG } from "./theme"

// shared look of /login and /signup: white card with the form on the left and a picture on the right
export function AuthCard({
  title,
  subtitle,
  button,
  error,
  onSubmit,
  footer,
  children,
}: {
  title: string
  subtitle: string
  button: string
  error: string
  onSubmit: () => Promise<void>
  footer: { text: string; link: string; href: string }
  children: React.ReactNode
}) {
  const [sending, setSending] = useState(false)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (sending) return
    setSending(true)
    await onSubmit()
    setSending(false)
  }

  return (
    <main className="min-h-dvh w-full grid place-items-center p-4 sm:p-8 text-[#2b2b2b]" style={{ background: BG }}>
      <div className="w-full max-w-md lg:max-w-[1080px] lg:min-h-[min(740px,calc(100dvh-4rem))] grid lg:grid-cols-2 rounded-[36px] lg:rounded-[44px] bg-white p-3 lg:p-4">
        {/* the panel has the same colour as the picture's background, so the whole scene fits without visible edges */}
        <div className="relative overflow-hidden h-44 lg:h-auto rounded-[26px] lg:rounded-[32px] bg-[#232122] lg:order-2">
          <Image src="/auth/storyteller.jpg" alt="" fill sizes="736px" loading="eager" draggable={false} className="object-contain lg:scale-[1.4]" />
        </div>

        <div className="grid place-items-center px-4 py-8 sm:px-8 lg:order-1">
          <form onSubmit={handleSubmit} className="w-full max-w-[320px]">
            <h1 className="text-center text-[30px] font-extrabold leading-tight tracking-tight">{title}</h1>
            <p className="mt-3 lg:mt-8 text-center text-sm font-medium">{subtitle}</p>

            <div className="mt-6 flex flex-col gap-3.5">{children}</div>

            {error && <p role="alert" className="mt-4 text-center text-sm font-medium text-red-600">{error}</p>}

            <button type="submit" disabled={sending} className="mt-7 h-[52px] w-full rounded-full bg-[#fb9217] font-bold text-white transition-colors hover:bg-[#ea8206] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fb9217] disabled:opacity-60">
              {sending ? "Түр хүлээнэ үү…" : button}
            </button>

            <p className="mt-5 text-center text-sm text-[#757575]">
              {footer.text}{" "}
              <Link href={footer.href} className="font-bold text-[#2b2b2b] hover:underline">{footer.link}</Link>
            </p>
          </form>
        </div>
      </div>
    </main>
  )
}

// rounded input with an icon on the right; for passwords the icon shows / hides the text
export function AuthField({ label, icon, type = "text", ...input }: { label: string; icon?: React.ReactNode } & React.ComponentProps<"input">) {
  const [visible, setVisible] = useState(false)
  const password = type === "password"

  return (
    <div className="relative">
      <input
      {...input}
      type={password && visible ? "text" : type}
      aria-label={label}
      placeholder={label}
      required
      className="h-[52px] w-full rounded-full border-[1.5px] border-[#c9c9c9] bg-white pl-6 pr-13 text-base outline-none transition-colors placeholder:text-[#8a8a8a] focus:border-[#fb9217]"
      />
      {password ? (
        <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Нууц үгийг нуух" : "Нууц үгийг харуулах"} className="absolute right-2.5 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full text-[#8a8a8a] hover:text-[#2b2b2b]">
          <IconEye off={!visible} />
        </button>
      ) : (
        <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center text-[#8a8a8a]">{icon}</span>
      )}
    </div>
  )
}
