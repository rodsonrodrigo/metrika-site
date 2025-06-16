'use client'

import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null)
  const [sent, setSent] = useState(false)

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault()

    if (!form.current) return

    emailjs
      .sendForm(
        'service_fo0q378', // substitua depois
        'template_4g94kwo', // substitua depois
        form.current,
        'cUHV9nTvkx01-JS7a' // substitua depois
      )
      .then(() => {
        setSent(true)
        form.current?.reset()
      })
      .catch((error) => {
        console.error('Erro ao enviar:', error)
      })
  }

  return (
    <section id="contato" className="py-20 px-4 bg-gray-100">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-play font-bold text-primary text-center mb-8">
          Fale com a gente
        </h2>
        <form ref={form} onSubmit={sendEmail} className="space-y-4">
          <input
            type="text"
            name="user_name"
            placeholder="Seu nome"
            required
            className="w-full border border-gray-300 p-3 rounded"
          />
          <input
            type="email"
            name="email"
            placeholder="Seu e-mail"
            required
            className="w-full border border-gray-300 p-3 rounded"
          />
          <textarea
            name="message"
            placeholder="Escreva sua mensagem..."
            rows={5}
            required
            className="w-full border border-gray-300 p-3 rounded"
          />
          <button
            type="submit"
            className="bg-secondary text-white font-semibold px-6 py-3 rounded hover:bg-secondary/90 transition"
          >
            Enviar mensagem
          </button>

          {sent && (
            <p className="text-green-600 mt-2 text-sm">
              Mensagem enviada com sucesso!
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
