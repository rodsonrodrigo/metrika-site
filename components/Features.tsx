export default function Features() {
  const funcionalidades = [
    {
      titulo: 'Integrações multiplataforma',
      descricao: 'Conecte Instagram, Facebook, Google, TikTok, YouTube e muito mais.',
    },
    {
      titulo: 'Relatórios automatizados',
      descricao: 'Receba relatórios prontos por e-mail ou PDF com dados visuais e fáceis de entender.',
    },
    {
      titulo: 'Análises com IA',
      descricao: 'Nosso sistema gera insights automáticos e recomendações usando inteligência artificial.',
    },
    {
      titulo: 'Gestão multi-contas',
      descricao: 'Ideal para agências, franqueadoras e coprodutores que gerenciam múltiplos projetos.',
    },
    {
      titulo: 'Dashboards personalizados',
      descricao: 'Crie visualizações sob medida para clientes ou setores da sua empresa.',
    },
    {
      titulo: 'Alertas inteligentes',
      descricao: 'Receba alertas automáticos quando métricas estiverem fora do esperado.',
    },
  ]

  return (
    <section id="funcionalidades" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-play font-bold text-primary text-center mb-12">
          Funcionalidades que simplificam a análise de dados
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {funcionalidades.map((item, index) => (
            <div
              key={index}
              className="p-6 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-lg font-play font-bold text-secondary mb-2">{item.titulo}</h3>
              <p className="text-sm text-gray-700">{item.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
