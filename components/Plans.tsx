export default function Plans() {
  const planos = [
    {
      nome: 'Básico',
      descricao: 'Ideal para conhecer a plataforma.',
      preco: 'R$ 19,90/mês',
      beneficios: [
        '1 conta conectada',
        'Relatórios simples',
        'Exportação em PDF',
        '7 dias grátis',
      ],
    },
    {
      nome: 'Profissional',
      descricao: 'Para freelancers e pequenas agências.',
      preco: 'R$ 49/mês',
      beneficios: [
        'Até 10 contas conectadas',
        'Dashboards completos',
        'Suporte por e-mail',
        '7 dias grátis',
      ],
    },
    {
      nome: 'Empresa',
      descricao: 'Para times, agências e franqueadoras.',
      preco: 'A partir de R$149/mês',
      beneficios: [
        'Contas ilimitadas',
        'Suporte prioritário',
        'Customização de relatórios',
        '7 dias grátis',
      ],
    },
  ]

  return (
    <section id="planos" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-play font-bold text-primary text-center mb-12">
          Escolha o plano ideal para você
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {planos.map((plano, index) => (
            <div
              key={index}
              className="bg-white border rounded-lg shadow-sm p-6 hover:shadow-md transition"
            >
                <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full mb-2">
                    7 dias grátis
                </span>
                <h3 className="text-xl font-play font-bold text-secondary mb-2">{plano.nome}</h3>
                <p className="text-sm text-gray-600 mb-4">{plano.descricao}</p>
                <p className="text-2xl font-bold text-primary mb-4">{plano.preco}</p>
                <ul className="mb-6 space-y-2 text-sm text-gray-700">
                    {plano.beneficios.map((item, i) => (
                    <li key={i}> {item}</li>
                    ))}
                </ul>
                <button className="w-full bg-secondary text-white font-semibold py-2 rounded hover:bg-secondary/90 transition">
                    Assinar
                </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
