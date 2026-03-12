import { useNavigate } from "react-router-dom"
 import Card from "../componentes/Card"
 import CarouselHome from "../componentes/Carousel"
import "./Home.css"

function Home() {

    const navigate = useNavigate()

    return (

        <div className="home">

            <div className="home-container">

                <h1>Bem-vindo à TechSolutions</h1>

                <div className="linha"></div>

                <p className="destaque">
                    Inovação e tecnologia para impulsionar empresas no mundo digital.
                </p>

                <p>
                    A TechSolutions é uma empresa dedicada ao desenvolvimento de soluções
                    tecnológicas modernas, criadas para ajudar empresas e profissionais
                    a se destacarem no mercado digital.
                </p>

                <p>
                    Nosso objetivo é oferecer produtos e serviços que facilitem processos,
                    aumentem a produtividade e tragam inovação para diferentes áreas
                    de negócio.
                </p>

                <button
                    className="btn-home"
                    onClick={() => navigate("/produtos")}
                >
                    Conhecer nossos produtos
                </button>

                <button
                    className="btn-home2"
                    onClick={() => navigate("/contato")}
                >
                    Contato
                </button>

             <div className="container2">

                <CarouselHome />

                <h2>Nossos Serviços</h2>

                <div className="grid">

                    <Card titulo="Desenvolvimento Web" texto="Criação de sites modernos." imagem="https://picsum.photos/200?1" />

                    <Card titulo="Aplicações Mobile" texto="Apps para Android e iOS." imagem="https://picsum.photos/200?2" />

                    <Card titulo="Sistemas Empresariais" texto="Gestão completa para empresas." imagem="https://picsum.photos/200?3" />

                    <Card titulo="E-commerce" texto="Lojas virtuais completas." imagem="https://picsum.photos/200?4" />

                    <Card titulo="Consultoria" texto="Planejamento tecnológico." imagem="https://picsum.photos/200?5" />

                    <Card titulo="Cloud" texto="Soluções em nuvem." imagem="https://picsum.photos/200?6" />

                    <Card titulo="Integrações" texto="Integração de sistemas." imagem="https://picsum.photos/200?7" />

                    <Card titulo="Automação" texto="Automação de processos." imagem="https://picsum.photos/200?8" />

                    <Card titulo="Dashboards" texto="Análise de dados." imagem="https://picsum.photos/200?9" />

                    <Card titulo="Segurança" texto="Proteção de dados." imagem="https://picsum.photos/200?10" />

                    <Card titulo="Suporte" texto="Suporte especializado." imagem="https://picsum.photos/200?11" />

                    <Card titulo="Treinamentos" texto="Capacitação tecnológica." imagem="https://picsum.photos/200?12" />

                </div> 
            </div> 


            </div>
        </div>
        



    )
}

export default Home