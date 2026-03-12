import "./Contato.css"
import { useState } from "react"

function Contato() {
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [mensagem, setMensagem] = useState("")

  function enviarFormulario(e) {
    e.preventDefault()
  
    alert("Mensagem enviada com sucesso!")
  
    setNome("")
    setEmail("")
    setMensagem("")
  }


  return (
    <div className="contato">

      <div className="contato-container">

        <h1>Canais de Contato</h1>

        <p className="contato-texto">
          Ficaremos felizes em conversar com você. Caso tenha dúvidas,
          sugestões ou interesse em conhecer nossas soluções,
          entre em contato através dos canais abaixo. Ou deixe sua mensagem ao lado.
        </p>

        <div className="info-contato">

          <div className="contato-item">
            <h3>📧 Email</h3>
            <p>contato@techsolutions.com</p>
          </div>

          <div className="contato-item">
            <h3>📞 Telefone</h3>
            <p>(11) 99999-9999</p>
          </div>

          <div className="contato-item">
            <h3>📍 Endereço</h3>
            <p>São Paulo - SP, Brasil</p>
          </div>

          <div className="contato-item">
            <h3>📱 Instagram</h3>
            <p>@techsolutions</p>
          </div>

        </div>

      </div>
      <div className="container">
      <div className="contato-container2">
        <h1>Fale conosco para mais informações</h1>
        <p className="form-texto">
Preencha o formulário abaixo e nossa equipe entrará em contato com você o mais breve possível.
</p>
        <form onSubmit={enviarFormulario} className="form">
          <input
            type="text"
            value={nome}
            placeholder="Nome"
            onChange={(e) => setNome(e.target.value)}
            required
          />
          <input
            type="email"
            value={email}
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Mensagem"
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            required
          />
          <button type="submit">
            Enviar
          </button>
        </form>
      </div>
      </div>



    </div>
  )
}

export default Contato