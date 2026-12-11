import { useEffect } from 'react'
import './privacidade.css'

export default function PrivacidadePage() {
  useEffect(() => {
    document.title = 'Política de Privacidade — Ellev Mobility'
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="privacidade-page">
      <div className="container privacidade">
        <h1>Política de Privacidade</h1>
        <p className="privacidade__meta">Última atualização: 11 de dezembro de 2026</p>

        <p>
          Esta Política de Privacidade explica como a <strong>ELLEV MOBILITY LTDA</strong>, inscrita no
          CNPJ 39.352.967/0001-78, com sede na R. Alberto Magno, 1008, Loja 401, Montese, Fortaleza/CE,
          CEP 60410-225 (“Ellev”, “nós”), trata os dados pessoais de quem usa este site, nossos canais
          de atendimento (WhatsApp, Instagram e Facebook) e as marcas Ellev Mobility e Ellev Consórcios,
          de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
        </p>

        <h2>1. Quais dados coletamos</h2>
        <ul>
          <li>Dados que você nos informa: nome, telefone/WhatsApp, e-mail, cidade e o produto de interesse.</li>
          <li>
            Informações da conversa nos nossos canais, como respostas ao atendimento automático
            (por exemplo: veículo desejado, prazo e região).
          </li>
          <li>Dados de navegação no site, como páginas visitadas, de forma agregada.</li>
        </ul>

        <h2>2. Para que usamos os dados</h2>
        <ul>
          <li>Responder seu contato e fazer o atendimento comercial ou de pós-venda.</li>
          <li>Encaminhar você para a loja ou o consultor da sua região.</li>
          <li>Enviar informações sobre produtos, propostas e condições que você solicitou.</li>
          <li>Cumprir obrigações legais e melhorar nossos serviços.</li>
        </ul>

        <h2>3. Compartilhamento</h2>
        <p>
          Não vendemos seus dados. Eles podem ser tratados por fornecedores que nos ajudam a operar o
          atendimento (como a plataforma de mensagens do WhatsApp/Meta e a ferramenta de atendimento
          automatizado), sempre apenas para as finalidades acima, e por autoridades quando exigido por lei.
        </p>

        <h2>4. Por quanto tempo guardamos</h2>
        <p>
          Mantemos os dados pelo tempo necessário para o atendimento e para cumprir obrigações legais.
          Depois disso, eles são excluídos ou anonimizados.
        </p>

        <h2>5. Seus direitos</h2>
        <p>
          Você pode pedir a qualquer momento: confirmação e acesso aos seus dados, correção, exclusão,
          informação sobre compartilhamento e a revogação do consentimento. Para parar de receber
          mensagens no WhatsApp, basta responder “SAIR”.
        </p>

        <h2>6. Contato</h2>
        <p>
          Para dúvidas ou pedidos sobre seus dados, fale com a ELLEV MOBILITY LTDA pelo telefone{' '}
          <a href="tel:+5585981882082">(85) 98188-2082</a> ou pelo e-mail{' '}
          <a href="mailto:ecomerceellevmobility@gmail.com">ecomerceellevmobility@gmail.com</a>.
        </p>
      </div>
    </div>
  )
}
