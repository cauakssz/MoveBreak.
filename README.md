# MoveBreak
 
Plataforma web de pausas ativas para rotinas de estudo e trabalho diante de telas.
Desenvolvida no projeto de extensão **Pausa Ativa** (*Do Problema ao Impacto*), do curso de Engenharia de Software do Centro Universitário Mario Pontes Jucá (UMJ).
 
**Acesso:** https://movebreak.vercel.app/
 
## Problema
 
Estudantes e trabalhadores passam longos períodos sentados sem pausas de movimento. Na pesquisa de campo do grupo (n = 10), 60% ficam mais de seis horas sentados sem se levantar e 100% já sentiram cansaço, dor ou dificuldade de concentração. As principais barreiras apontadas foram falta de tempo (60%) e esquecimento (40%).
 
## Solução
 
O MoveBreak ajuda o usuário a transformar a pausa em hábito, com pausas curtas de cerca de três minutos, lembretes configuráveis e acompanhamento do progresso. O projeto tem caráter educativo e não realiza diagnóstico nem prescreve tratamento.
 
## Funcionalidades
 
- Cadastro e login
- Configuração da rotina: horário, intervalo, duração da pausa e meta diária
- Tela inicial com cronômetro desde a última pausa, meta diária e sequência de dias
- Lembrete "Hora da Pausa Ativa!" com som, vibração e notificação do navegador
- Biblioteca de atividades organizadas por categoria
- Execução guiada da pausa, com registro automático ao término
- Histórico de progresso
- Ajustes de horários, som e vibração
- Painel administrativo, restrito a usuários com perfil de administrador (gestão de atividades)
- Instalável como aplicativo web (PWA)
## Validação
 
| Teste | Público | Resultado |
|---|---|---|
| Pesquisa de campo | 10 pessoas do público-alvo | 7 de 10 usariam a plataforma |
| Uso do MVP | 20 estudantes, 16 a 30 anos em média, celular e computador, 1 semana | Sem reclamações de uso; facilidade relatada |
 
Melhorias identificadas: reduzir o excesso de texto, incluir exercícios mais completos (recomendados por profissionais da área) e aprimorar o layout do perfil. O feedback do segundo teste foi verbal e informal; os resultados indicam usabilidade inicial, não adesão contínua.
 
## Roadmap
 
- [ ] Simplificar textos e melhorar o visual do perfil
- [ ] Ampliar a biblioteca com exercícios revisados por profissional da área
- [ ] Implantar com público real em instituição parceira
- [ ] Repetir o teste de uso com mais participantes e registro formal
- [ ] Gamificação avançada e aplicativo móvel
## Tecnologias
 
- HTML, CSS e JavaScript (sem framework e sem etapa de build)
- [Supabase](https://supabase.com/): autenticação e banco de dados (tabelas `profiles`, `routines`, `activities` e `pauses`)
- Web Notifications, vibração e Service Worker para os lembretes
- PWA (`manifest.webmanifest`)
- Hospedagem: Vercel
## Estrutura
 
```
index.html              página única e carregamento dos scripts
script.js               lógica da aplicação e integração com o Supabase
style.css               estilos
sw.js                   service worker (notificações)
manifest.webmanifest    configuração PWA
icon.svg                ícone
```
 
## Executando localmente
 
Não há dependências para instalar. Basta servir a pasta com qualquer servidor estático:
 
```bash
git clone [PREENCHER: URL do repositório]
cd MoveBreak
python3 -m http.server 8000
```
 
Acesse `http://localhost:8000`. As notificações e o service worker exigem `localhost` ou HTTPS.
 
### Configuração do Supabase
 
As credenciais ficam no início de `script.js`:
 
```js
const SUPABASE_URL = '<url-do-projeto>';
const SUPABASE_KEY = '<chave-publicável>';
```
 
Para usar um projeto próprio, crie as tabelas `profiles`, `routines`, `activities` e `pauses`, ative a autenticação por e-mail e substitua os valores acima. Use somente a chave publicável (anon) no cliente e proteja os dados com políticas de Row Level Security.
 
## Privacidade
 
O sistema coleta apenas os dados necessários ao funcionamento e produz indicadores agregados, em conformidade com a Lei nº 13.709/2018 (LGPD).
 
 
## Licença
 
Projeto de extensão sem finalidade comercial
