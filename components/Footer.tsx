export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <h4 className="text-xl font-play font-bold mb-2">Metrika</h4>
          <p className="text-sm text-gray-200">
            Plataforma de análises e relatórios para agências, criadores e empresas. Dados transformados em decisões.
          </p>
        </div>

        <div>
          <h5 className="text-sm font-semibold uppercase mb-3 text-secondary">Navegação</h5>
          <ul className="space-y-2 text-sm">
            <li><a href="#funcionalidades" className="hover:text-secondary transition">Funcionalidades</a></li>
            <li><a href="#planos" className="hover:text-secondary transition">Planos</a></li>
            <li><a href="#blog" className="hover:text-secondary transition">Blog</a></li>
            <li><a href="#contato" className="hover:text-secondary transition">Contato</a></li>
          </ul>
        </div>

        <div>
          <h5 className="text-sm font-semibold uppercase mb-3 text-secondary">Contato</h5>
          <ul className="space-y-2 text-sm">
            <li>Email: contato@metrika.com.br</li>
            <li>WhatsApp: (11) 99999-9999</li>
            <li><a href="/politica-de-privacidade" className="hover:text-secondary transition">Política de Privacidade</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 text-center text-sm py-4 px-4 text-gray-300">
        &copy; {new Date().getFullYear()} Metrika. Todos os direitos reservados.
      </div>
    </footer>
  )
}
