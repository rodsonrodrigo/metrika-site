import '@fontsource/play/400.css'
import '@fontsource/play/700.css'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/700.css'
import './globals.css'

export const metadata = {
  title: 'Metrika — Plataforma de Análises e Relatórios Inteligentes.',
  description: 'Automatize relatórios, integre múltiplas plataformas e use inteligência artificial para transformar dados em decisões.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="font-manrope">{children}</body>
    </html>
  )
}
