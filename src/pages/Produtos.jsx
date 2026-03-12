import "./Produtos.css"
import Produto from "../data/produto.json"
import Card from "../componentes/Card"

function Produtos() {

  const listaProdutos = [
    {
      nome: "Sistema de Gestão",
      descricao: "Sistema completo para controlar vendas, estoque, clientes e financeiro da sua empresa."
    },
    {
      nome: "Aplicativos Web",
      descricao: "Aplicações modernas que funcionam direto no navegador com alta performance."
    },
    {
      nome: "Plataforma E-commerce",
      descricao: "Loja virtual completa com integração de pagamento, estoque e painel administrativo."
    }
  ]

  return (
    <div className="produtos">

      <h1>Nossos Produtos</h1>

      <p>
        Desenvolvemos soluções digitais para ajudar empresas a crescer,
        automatizar processos e melhorar a presença online.
        Nossos produtos são pensados para oferecer praticidade,
        segurança e eficiência no dia a dia dos negócios.
      </p>

      <h2>O que oferecemos:</h2>

      <ul>
        <li>
          <strong>Sistema de Gestão:</strong> ideal para empresas que precisam
          organizar vendas, estoque, clientes e relatórios em um único sistema.
        </li>

        <li>
          <strong>Aplicativos Web:</strong> desenvolvimento de sistemas online
          personalizados que podem ser acessados de qualquer lugar.
        </li>

        <li>
          <strong>Plataforma E-commerce:</strong> solução completa para quem
          deseja vender produtos ou serviços pela internet.
        </li>
      </ul>

      <div className="produtos-grid">

        {listaProdutos.map((produto, index) => (
          <div className="produto-card" key={index}>

            <h2>{produto.nome}</h2>
            <p>{produto.descricao}</p>

            <button>Saiba mais</button>

          </div>
        ))}



      </div>
      <div className="container2">
        <h1>Produtos</h1>
        <div className="grid">
          {Produto.map(produto => (
            <Card
              key={produto.id}
              titulo={produto.nome}
              texto={produto.descricao}
              imagem={produto.imagem}
            />
          ))}
        </div>
      </div>

    </div>
   )
 }

export default Produtos