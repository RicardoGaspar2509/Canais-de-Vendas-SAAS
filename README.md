# Canais de Vendas SaaS

> [!NOTE]
> **Este repositório guarda o protótipo original, em HTML e JavaScript puro, e não é mais atualizado.**
> A versão atual do produto está em **[saas-sales-channels](https://github.com/RicardoGaspar2509/saas-sales-channels)** (React + TanStack Start, conectado ao Lovable). Continue por lá.

Área de membros para quem vende sistemas (SaaS) e quer lançar com os canais de venda certos. A pessoa faz login, responde um quiz de diagnóstico e recebe um playbook (A, B ou C) organizado em 27 módulos, um por canal de venda. Cada módulo tem texto, uma aula e um e-book para baixar.

Baseado nos 19 canais do livro *Tração* (Gabriel Weinberg e Justin Mares) e atualizado para o mercado atual de SaaS.

## Como funciona

1. **Login:** e-mail e senha.
2. **Quiz:** 9 perguntas, uma por tela. Ao responder a última, a área de membros abre.
3. **Playbook:** o quiz escolhe um dos três modelos de venda.

| Playbook | Modelo de venda | Para quem |
|---|---|---|
| A | Venda direta (autosserviço) | Ticket baixo, implantação simples |
| B | Venda híbrida (com implantação) | Ticket médio, ou sistema que exige configuração |
| C | Venda consultiva (time comercial) | Ticket alto, ciclo de venda mais longo |

4. **Módulos:** em cada um, o bloco "No seu modelo" mostra se o canal é prioridade agora, se vem na hora certa, se é opcional ou se deve ser ignorado naquele playbook.

## Regra que decide o playbook

Soma das três primeiras respostas do quiz (cada uma vale de 1 a 3 pontos):

- **Ticket:** até R$ 200 (1) · R$ 200 a R$ 1.000 (2) · acima disso ou contrato (3)
- **Implantação:** sozinho (1) · com ajuda (2) · exige implantação e treinamento (3)
- **Quem vende:** o cliente sozinho (1) · fundador ou uma pessoa (2) · time comercial (3)

| Soma | Playbook |
|---|---|
| 3 a 4 | A |
| 5 a 7 | B |
| 8 a 9 | C |

Exceções: com time comercial (3 na pergunta 3), vai sempre para o **C**. Se a implantação for 3 e o resultado seria A, sobe para o **B**.

As outras perguntas (nicho, público, estágio, verba, vídeo, dificuldade) adaptam o conteúdo e qualificam o lead. Exemplos: sem verba para anúncios, os canais de anúncio passam para "na hora certa"; sem aparecer em vídeo, os criadores de conteúdo sobem de prioridade.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Estrutura e visual da página |
| `data.js` | **Todo o conteúdo:** canais, fases, playbooks, quiz, links de aulas e e-books |
| `app.js` | Lógica: login, quiz, regras e telas do playbook |

Não há build nem dependências. Abra o `index.html` no navegador.

## Como editar o conteúdo

Tudo fica em `data.js`.

**Aulas e e-books.** Cole o link de cada módulo (de 1 a 27) em `AULAS` e `EBOOKS`:

```js
const AULAS  = { 1: "https://youtube.com/...", 2: "", /* ... */ };
const EBOOKS = { 1: "https://drive.google.com/...", 2: "", /* ... */ };
```

Enquanto o link estiver vazio, o módulo mostra "Aula em gravação" e "E-book em produção". Os links abrem em outra aba, então hospede em Google Drive, Dropbox, Notion, YouTube, Vimeo ou similar.

**Canais.** Cada item de `CANAIS` tem `nome`, `fase`, `resumo`, `passos`, `metrica` e `p`. O campo `p` traz o nível e o texto de cada playbook:

```js
p: { A: ["agora", "texto..."], B: ["depois", "texto..."], C: ["ignorar", "texto..."] }
```

Níveis: `agora`, `depois`, `opcional` e `ignorar`. A ordem dos módulos é a ordem da lista, e os `id` devem seguir de 1 a 27 sem repetir. Se adicionar ou remover um canal, ajuste também `AULAS`, `EBOOKS` e os `top3` de cada playbook.

**Playbooks, plano de 30/60/90 dias e quiz.** Estão em `PLAYBOOKS`, `ESTAGIOS` e `QUIZ`. As regras de pontuação ficam na função `calcular` e as adaptações por resposta, em `nivelDo`, no `app.js`.

**WhatsApp do botão de implantação.** Em `CONFIG.whatsapp`, no `app.js`, coloque o número com DDI e DDD (ex.: `5511999999999`).

## Atenção: o login é só de demonstração

O login atual confere a senha no navegador (`aluno@demo.com` / `tracao2026`). Isso **não protege o conteúdo**: qualquer pessoa que abrir o código passa por ele. As respostas do quiz também ficam só no navegador de quem respondeu.

Para entregar só a quem pagou, falta um servidor:

1. A Kiwify envia um webhook de compra aprovada para uma função sua.
2. A função confere a assinatura do webhook, cria o usuário e envia o e-mail de acesso. Em reembolso, bloqueia o acesso.
3. O login passa a ser feito por um serviço de autenticação (por exemplo, Supabase) e as respostas do quiz são gravadas no banco.

Confira na documentação da Kiwify o formato do webhook e a validação da assinatura antes de colocar no ar.

## Próximos passos

- [ ] Login real e liberação de acesso por webhook da Kiwify
- [ ] Gravar as respostas do quiz (leads) em um banco ou CRM
- [ ] Gravar as aulas e produzir os e-books dos 27 módulos
- [ ] Revisar os textos dos playbooks, principalmente os dos módulos novos
- [ ] Configurar o WhatsApp de implantação
