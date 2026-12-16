import './Styles/PoliticaPrivacidade.css';

const secoes = [
  { id: 'introducao', titulo: 'Introdução' },
  { id: 'dados-coletados', titulo: 'Dados coletados' },
  { id: 'finalidade', titulo: 'Uso das informações' },
  { id: 'google', titulo: 'Autenticação com Google' },
  { id: 'compartilhamento', titulo: 'Compartilhamento de dados' },
  { id: 'armazenamento', titulo: 'Armazenamento e segurança' },
  { id: 'cookies', titulo: 'Cookies e armazenamento local' },
  { id: 'retencao', titulo: 'Retenção e exclusão de dados' },
  { id: 'direitos', titulo: 'Direitos do titular' },
  { id: 'contato', titulo: 'Contato' },
  { id: 'atualizacoes', titulo: 'Atualizações desta política' },
];

export default function PoliticaPrivacidade() {
  return (
    <main className="privacidade-page">

      <section className="privacidade-hero">
        <div className="privacidade-hero-content">
          <span className="privacidade-label">
            INSTITUCIONAL
          </span>

          <h1>Política de Privacidade</h1>

          <p>
            Transparência, segurança e respeito aos seus
            dados pessoais.
          </p>
        </div>
      </section>

      <div className="privacidade-container">

        <aside className="privacidade-sidebar">
          <nav aria-label="Índice da política de privacidade">
            <h2>Nesta página</h2>

            {secoes.map((secao, index) => (
              <a key={secao.id} href={`#${secao.id}`}>
                {index + 1}. {secao.titulo}
              </a>
            ))}
          </nav>
        </aside>

        <article className="privacidade-content">

          <section id="introducao">
            <h2>1. Introdução</h2>

            <p>
              A Expand Jr., Empresa Júnior de Relações
              Internacionais da Universidade Federal do
              Rio de Janeiro (UFRJ), respeita a privacidade
              dos visitantes de seu site e reconhece a
              importância da proteção dos dados pessoais.
            </p>

            <p>
              Esta Política de Privacidade descreve como
              coletamos, utilizamos, armazenamos e
              compartilhamos informações pessoais no
              site expandjr.com.br, considerando a Lei
              Geral de Proteção de Dados Pessoais
              (Lei nº 13.709/2018 — LGPD).
            </p>
          </section>

          <section id="dados-coletados">
            <h2>2. Dados coletados</h2>

            <p>
              A navegação pelas páginas institucionais
              e a leitura dos artigos do blog não exigem
              a criação de uma conta.
            </p>

            <h3>2.1. Autenticação e comentários</h3>

            <p>
              Ao utilizar a autenticação com Google para
              interagir com o blog, podemos receber:
            </p>

            <ul>
              <li>Nome associado à conta Google;</li>
              <li>Endereço de e-mail;</li>
              <li>Foto de perfil, quando disponível;</li>
              <li>Identificadores de autenticação;</li>
              <li>Conteúdo dos comentários publicados;</li>
              <li>Data e horário das interações.</li>
            </ul>

            <h3>2.2. Formulário de contato</h3>

            <p>
              Ao preencher nosso formulário de contato,
              o visitante pode fornecer:
            </p>

            <ul>
              <li>Nome;</li>
              <li>Endereço de e-mail;</li>
              <li>Número de telefone;</li>
              <li>Nome da empresa, quando informado;</li>
              <li>Conteúdo da mensagem enviada.</li>
            </ul>

            <h3>2.3. Informações técnicas</h3>

            <p>
              Os serviços utilizados para hospedagem,
              autenticação e funcionamento do site podem
              processar informações técnicas, como
              endereço IP, navegador, dispositivo e
              registros de acesso.
            </p>
          </section>

          <section id="finalidade">
            <h2>3. Uso das informações</h2>

            <p>
              Os dados pessoais são tratados para
              finalidades relacionadas ao funcionamento
              do site, incluindo:
            </p>

            <ul>
              <li>Autenticar usuários do blog;</li>
              <li>Identificar autores de comentários;</li>
              <li>Permitir a publicação, edição e exclusão de comentários;</li>
              <li>Realizar a moderação das interações;</li>
              <li>Responder às solicitações de contato;</li>
              <li>Prestar atendimento comercial;</li>
              <li>Proteger o site contra fraudes e acessos indevidos;</li>
              <li>Cumprir obrigações legais aplicáveis.</li>
            </ul>

            <p>
              O tratamento deve observar as bases legais
              aplicáveis previstas na LGPD, de acordo
              com cada finalidade.
            </p>
          </section>

          <section id="google">
            <h2>4. Autenticação com Google</h2>

            <p>
              O site utiliza o serviço de autenticação
              do Google, integrado ao Supabase, para
              permitir que visitantes participem das
              discussões nos artigos do blog.
            </p>

            <p>
              As informações recebidas da conta Google
              são utilizadas para autenticação,
              identificação do usuário, manutenção da
              sessão e gerenciamento dos comentários.
            </p>

            <p>
              O nome, a foto de perfil e o conteúdo dos
              comentários poderão ser exibidos aos demais
              usuários autorizados a visualizar os
              comentários do blog.
            </p>

            <p>
              O endereço de e-mail não é exibido aos
              demais leitores nos comentários.
              A Expand Jr. não recebe a senha da conta
              Google do usuário.
            </p>

            <p>
              O usuário pode gerenciar as permissões
              concedidas ao aplicativo por meio das
              configurações de sua conta Google.
            </p>

            <a
              href="https://myaccount.google.com/connections"
              target="_blank"
              rel="noopener noreferrer"
            >
              Gerenciar conexões da conta Google
            </a>
          </section>

          <section id="compartilhamento">
            <h2>5. Compartilhamento de dados</h2>

            <p>
              Para disponibilizar as funcionalidades
              do site, utilizamos serviços de terceiros:
            </p>

            <ul>
              <li>
                <strong>Supabase:</strong> autenticação,
                banco de dados e processamento das
                funcionalidades do sistema.
              </li>

              <li>
                <strong>Google:</strong> autenticação
                dos usuários por meio de suas contas.
              </li>

              <li>
                <strong>Vercel:</strong> hospedagem e
                disponibilização do site.
              </li>

              <li>
                <strong>Brevo:</strong> processamento
                e envio das mensagens do formulário
                de contato.
              </li>
            </ul>

            <p>
              Esses serviços podem processar dados em
              infraestrutura localizada fora do Brasil.
              As transferências internacionais devem
              observar os requisitos legais aplicáveis.
            </p>

            <p>
              Os dados também poderão ser compartilhados
              quando necessário para o cumprimento de
              obrigações legais ou determinações de
              autoridades competentes.
            </p>
          </section>

          <section id="armazenamento">
            <h2>6. Armazenamento e segurança</h2>

            <p>
              Os dados relacionados à autenticação e aos
              comentários são armazenados na infraestrutura
              do Supabase. As mensagens do formulário
              de contato são encaminhadas ao atendimento
              comercial por meio do serviço Brevo.
            </p>

            <p>
              O sistema utiliza mecanismos de autenticação,
              comunicação criptografada por HTTPS e
              controles de acesso para proteger as
              informações pessoais.
            </p>

            <p>
              Embora sejam adotadas medidas de segurança,
              nenhum sistema conectado à internet pode
              garantir proteção absoluta contra todos
              os riscos.
            </p>
          </section>

          <section id="cookies">
            <h2>7. Cookies e armazenamento local</h2>

            <p>
              O site e os serviços integrados podem
              utilizar cookies e mecanismos de
              armazenamento local do navegador para
              viabilizar a autenticação, manter sessões
              e garantir o funcionamento das
              funcionalidades.
            </p>

            <p>
              O usuário pode gerenciar essas informações
              nas configurações do navegador. A remoção
              de determinados dados de armazenamento
              poderá encerrar sessões ou limitar
              funcionalidades do site.
            </p>
          </section>

          <section id="retencao">
            <h2>8. Retenção e exclusão de dados</h2>

            <p>
              Os dados pessoais devem ser mantidos pelo
              período necessário ao cumprimento das
              finalidades para as quais foram coletados,
              observadas as obrigações legais aplicáveis.
            </p>

            <p>
              Os usuários autenticados podem editar ou
              excluir seus próprios comentários por meio
              das funcionalidades disponíveis no blog.
            </p>

            <p>
              A exclusão da conta e de outros dados
              pessoais poderá ser solicitada por meio
              do canal de contato indicado nesta política.
            </p>

            <p>
              Revogar o acesso pela conta Google não
              implica automaticamente a exclusão dos
              dados anteriormente armazenados pelo site.
            </p>
          </section>

          <section id="direitos">
            <h2>9. Direitos do titular</h2>

            <p>
              Nos termos da LGPD, o titular dos dados
              pessoais pode exercer, conforme aplicável,
              os seguintes direitos:
            </p>

            <ul>
              <li>Confirmação da existência de tratamento;</li>
              <li>Acesso aos dados pessoais;</li>
              <li>Correção de dados incompletos ou incorretos;</li>
              <li>Anonimização, bloqueio ou eliminação de dados nas hipóteses legais;</li>
              <li>Portabilidade dos dados, quando aplicável;</li>
              <li>Informações sobre o compartilhamento de dados;</li>
              <li>Revogação do consentimento, quando aplicável;</li>
              <li>Oposição ao tratamento nas hipóteses previstas em lei.</li>
            </ul>
          </section>

          <section id="contato">
            <h2>10. Contato</h2>

            <p>
              Em caso de dúvidas sobre esta Política de
              Privacidade ou para solicitar o exercício
              de seus direitos, entre em contato com
              a Expand Jr. pelo endereço:
            </p>

            <div className="privacidade-contato">
              <strong>Expand Jr.</strong>

              <span>
                Empresa Júnior de Relações Internacionais
                da UFRJ
              </span>

              <a href="mailto:comercial.expandjr.ufrj@gmail.com">
                comercial.expandjr.ufrj@gmail.com
              </a>
            </div>
          </section>

          <section id="atualizacoes">
            <h2>11. Atualizações desta política</h2>

            <p>
              Esta Política de Privacidade poderá ser
              atualizada para refletir alterações nas
              funcionalidades do site, nos serviços
              utilizados ou na legislação aplicável.
            </p>

            <p>
              A versão vigente estará disponível
              permanentemente nesta página.
            </p>
          </section>

        </article>
      </div>
    </main>
  );
}