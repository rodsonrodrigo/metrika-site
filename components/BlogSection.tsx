export default function BlogSection() {
  const posts = [
    {
      titulo: 'Como criar relatórios irresistíveis para seus clientes',
      resumo: 'Descubra boas práticas visuais e técnicas para impressionar com seus relatórios automáticos.',
    },
    {
      titulo: 'As métricas que realmente importam no marketing digital',
      resumo: 'Saiba quais KPIs focar para apresentar resultados concretos sem perder tempo com números inúteis.',
    },
    {
      titulo: 'Automatização de relatórios: como ganhar tempo e escalar',
      resumo: 'Veja como ferramentas como a Metrika podem economizar horas e melhorar suas entregas.',
    },
  ]

  return (
    <section id="blog" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-play font-bold text-primary text-center mb-12">
          Conteúdo para transformar dados em decisões
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div key={index} className="border rounded-lg shadow-sm p-6 hover:shadow-md transition bg-white">
              <h3 className="text-lg font-play font-bold text-secondary mb-2">{post.titulo}</h3>
              <p className="text-sm text-gray-700">{post.resumo}</p>
              <a href="#" className="text-sm text-primary font-semibold mt-4 inline-block hover:underline">
                Ler mais →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
