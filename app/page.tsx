'use client'

import Header from '@/components/Header'
import Features from '@/components/Features'
import Plans from '@/components/Plans'
import Footer from '@/components/Footer'
import BlogSection from '@/components/BlogSection'
import ContactForm from '@/components/ContactForm'


export default function Home() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-white text-gray-800">
        {/* Hero */}
        <section className="bg-secondary text-white text-center py-20 px-4">
          <h2 className="text-4xl md:text-5xl font-play font-bold mb-4">
            Análises e relatórios inteligentes
          </h2>
          <p className="max-w-2xl mx-auto mb-6">
            Automatize seus relatórios, integre múltiplas plataformas e use inteligência artificial para transformar dados em decisões.
          </p>
          <a href="#planos" className="inline-block bg-white text-secondary font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition">
            Experimente Grátis
          </a>
        </section>

        {/* Funcionalidades */}
        <Features />

        {/* Planos */}
        <Plans />

        {/* Blog */}
        <BlogSection />

        {/* Formulário de Contato */}
        <ContactForm />

        {/* Rodapé */}
        <Footer />
      </main>
    </>
  )
}
