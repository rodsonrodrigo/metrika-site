export default function Header() {
  return (
    <header className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
        <h1 className="text-2xl font-play font-bold">Metrika</h1>
        <nav className="space-x-6 text-sm font-medium">
          <a href="#funcionalidades" className="hover:text-secondary transition">Funcionalidades</a>
          <a href="#planos" className="hover:text-secondary transition">Planos</a>
          <a href="#blog" className="hover:text-secondary transition">Blog</a>
          <a href="#contato" className="hover:text-secondary transition">Contato</a>
        </nav>
      </div>
    </header>
  )
}
