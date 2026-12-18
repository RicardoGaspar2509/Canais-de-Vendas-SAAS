// ============================================================
// CONTEÚDO DO PRODUTO — edite aqui (canais, textos, links das aulas)
// ============================================================

// Link de cada aula (YouTube, Vimeo, Panda, Hotmart...). Deixe "" enquanto a aula não estiver gravada.
const AULAS = {
  1: "", 2: "", 3: "", 4: "", 5: "", 6: "", 7: "", 8: "", 9: "", 10: "", 11: "", 12: "", 13: "", 14: "", 15: "", 16: "", 17: "", 18: "", 19: "", 20: "", 21: "", 22: "", 23: "", 24: "", 25: "", 26: "", 27: ""
};

// Link do e-book de cada canal (Google Drive, Dropbox, Notion, etc.). Deixe "" enquanto não estiver pronto.
const EBOOKS = {
  1: "", 2: "", 3: "", 4: "", 5: "", 6: "", 7: "", 8: "", 9: "", 10: "", 11: "", 12: "", 13: "", 14: "", 15: "", 16: "", 17: "", 18: "", 19: "", 20: "", 21: "", 22: "", 23: "", 24: "", 25: "", 26: "", 27: ""
};

const FASES = {
  1: { nome: "Fase 1 · Pré-lançamento", desc: "Antes de abrir as vendas" },
  2: { nome: "Fase 2 · Lançamento", desc: "Primeiras vendas" },
  3: { nome: "Fase 3 · Tração", desc: "A partir de 10 a 30 clientes ativos" },
  4: { nome: "Fase 4 · Escala", desc: "Produto e oferta validados" },
  5: { nome: "Fase 5 · Segundo momento", desc: "Marca consolidada" }
};

// nível: "agora" (prioridade), "depois" (entra na hora certa), "opcional" (só se sobrar braço)
// p: { A: [nível, texto], B: [...], C: [...] }
const CANAIS = [
 {
  "id": 1,
  "fase": 1,
  "nome": "Conteúdo em vídeo curto (TikTok, Reels, Shorts)",
  "resumo": "Você publica vídeos curtos que mostram a dor do cliente e o sistema resolvendo. O algoritmo entrega para quem ainda não te conhece.",
  "passos": [
   "Liste 20 dores do seu cliente e transforme cada uma em um vídeo de 20 a 40 segundos.",
   "Grave direto na tela do sistema, mostrando o antes (bagunça) e o depois (organizado).",
   "Poste todos os dias por 30 dias antes de avaliar o canal.",
   "Em todo vídeo, uma chamada única: link na bio para o diagnóstico, a demo ou a lista de espera."
  ],
  "metrica": "Visualizações por vídeo, cliques no link da bio e cadastros gerados por semana.",
  "p": {
   "A": [
    "agora",
    "É o seu motor de demanda barata: o cliente vê, entende e compra sozinho. Poste todo dia e leve para a página de venda."
   ],
   "B": [
    "agora",
    "Use para esquentar o público e levar para um webinar ou para o teste com implantação."
   ],
   "C": [
    "depois",
    "Em ticket alto, o vídeo não fecha, mas dá credibilidade para quem recebe sua prospecção. Poste 3x por semana."
   ]
  }
 },
 {
  "id": 2,
  "fase": 1,
  "nome": "Conteúdo do fundador",
  "resumo": "O fundador vira a cara do produto no LinkedIn, Instagram ou YouTube: conta a história, os bastidores e as lições do nicho.",
  "passos": [
   "Defina 3 temas fixos: a dor do cliente, os bastidores do sistema e resultados de clientes.",
   "Poste de 3 a 5 vezes por semana, em texto ou em vídeo.",
   "Responda todos os comentários nos primeiros 60 minutos.",
   "Salve as perguntas que aparecem: elas viram os próximos conteúdos e as páginas do site."
  ],
  "metrica": "Alcance, comentários, mensagens recebidas e pedidos de demo vindos do perfil.",
  "p": {
   "A": [
    "depois",
    "Ajuda, mas o vídeo curto e os anúncios vendem mais rápido neste modelo."
   ],
   "B": [
    "agora",
    "O fundador é a confiança que falta para a pessoa aceitar fazer a implantação."
   ],
   "C": [
    "agora",
    "Em ticket alto, quem compra pesquisa o fundador antes de responder o seu contato. Perfil forte abre portas."
   ]
  }
 },
 {
  "id": 3,
  "fase": 1,
  "nome": "Construção de comunidade",
  "resumo": "Um grupo (WhatsApp, Telegram, Discord) que reúne interessados e clientes. Começa como grupo de lançamento e vira comunidade.",
  "passos": [
   "Abra um grupo de lançamento e use como lista de espera.",
   "Depois do lançamento, convide quem comprou para a comunidade de clientes e mantenha os não compradores num grupo separado.",
   "Siga a regra de 80% de conteúdo e troca e 20% de oferta.",
   "Defina uma rotina fixa: dica da semana, live mensal e espaço para dúvidas."
  ],
  "metrica": "Membros ativos por semana, mensagens trocadas e vendas vindas do grupo.",
  "p": {
   "A": [
    "depois",
    "Comece pela comunidade de clientes: ela reduz cancelamento e gera indicação."
   ],
   "B": [
    "agora",
    "Aqui a comunidade tira dúvidas de implantação e mostra que existe gente usando."
   ],
   "C": [
    "opcional",
    "Prefira um grupo pequeno e fechado de clientes-chave, com encontros periódicos, em vez de uma comunidade aberta."
   ]
  }
 },
 {
  "id": 4,
  "fase": 1,
  "nome": "Sites de avaliação e reputação",
  "resumo": "Perfis no Reclame Aqui, Google, Capterra e comparadores. A avaliação dos clientes pesa na decisão de compra e nas respostas das IAs.",
  "passos": [
   "Crie ou reivindique os perfis antes de ter clientes e preencha tudo.",
   "Peça a avaliação logo depois de o cliente ter um resultado ou um atendimento bem resolvido.",
   "Responda toda avaliação, elogio ou reclamação.",
   "Mostre as estrelas na página, nos anúncios e nas propostas. Nunca compre avaliações."
  ],
  "metrica": "Número de avaliações, nota média e tempo de resposta.",
  "p": {
   "A": [
    "agora",
    "Reduz o medo de comprar sozinho. Poucas avaliações boas já ajudam na conversão."
   ],
   "B": [
    "agora",
    "Quem vai investir tempo na implantação confere a reputação antes."
   ],
   "C": [
    "agora",
    "No ticket alto o comprador exige referência. Use as avaliações junto com cases e depoimentos em vídeo."
   ]
  }
 },
 {
  "fase": 1,
  "nome": "Página de vendas aberta",
  "resumo": "Uma página pública, no seu domínio, com a oferta, o preço e um botão claro de compra ou de teste. É a base de todo o tráfego pago e orgânico.",
  "passos": [
   "Estrutura: dor, solução, como funciona, prova social, preço e perguntas frequentes.",
   "Um único botão de ação repetido ao longo da página (comprar, testar ou agendar).",
   "Rápida no celular, com prints reais do sistema e depoimentos.",
   "Instale o pixel e meça: visitas, cliques no botão e compras."
  ],
  "metrica": "Taxa de conversão da página (visitas que viram compra ou cadastro) e tempo de carregamento.",
  "p": {
   "A": [
    "agora",
    "É onde o cliente decide sozinho. Preço visível e botão de compra direto."
   ],
   "B": [
    "agora",
    "Troque o botão de compra por 'agendar a call de implantação gratuita'."
   ],
   "C": [
    "depois",
    "Serve de vitrine e prova de credibilidade. A venda acontece na reunião, não na página."
   ]
  },
  "id": 5
 },
 {
  "fase": 1,
  "nome": "Página de vendas fechada com VSL",
  "resumo": "Uma página com um vídeo de vendas (VSL) que explica a dor, a solução e a oferta. O preço ou o botão só aparece depois de assistir, ou depois de um cadastro.",
  "passos": [
   "Roteiro do vídeo: dor, consequência de ignorar, solução, prova, oferta e chamada para ação.",
   "Vídeo de 5 a 12 minutos, direto, mostrando o sistema na tela.",
   "Libere o botão ou o formulário só depois de parte do vídeo, para filtrar curiosos.",
   "Teste duas versões do início do vídeo, que é onde a maioria sai."
  ],
  "metrica": "Taxa de retenção do vídeo, cliques no botão depois do vídeo e conversão da página.",
  "p": {
   "A": [
    "opcional",
    "Pode aumentar a conversão do tráfego pago, mas dá trabalho e não é o primeiro passo."
   ],
   "B": [
    "agora",
    "Explica a implantação e o resultado em vídeo e já pré-qualifica quem agenda a call."
   ],
   "C": [
    "depois",
    "Use como material de apoio no e-mail e no WhatsApp da prospecção."
   ]
  },
  "id": 6
 },
 {
  "fase": 1,
  "nome": "Página de vendas em formato quiz",
  "resumo": "Em vez de uma página longa, a pessoa responde um quiz curto e recebe uma recomendação. Qualifica o lead e conduz para o próximo passo certo.",
  "passos": [
   "De 5 a 8 perguntas sobre nicho, tamanho e a maior dor.",
   "Resultado personalizado: qual plano, qual caminho ou qual diagnóstico.",
   "Peça o WhatsApp antes de mostrar o resultado completo.",
   "Use as respostas para priorizar quem recebe a ligação primeiro."
  ],
  "metrica": "Taxa de conclusão do quiz, leads qualificados e custo por lead.",
  "p": {
   "A": [
    "opcional",
    "Funciona, mas a página aberta costuma vender mais rápido nesse modelo."
   ],
   "B": [
    "agora",
    "Filtra quem precisa de implantação e leva direto para a call."
   ],
   "C": [
    "agora",
    "Qualifica o lead por ticket e tamanho antes de gastar tempo do comercial."
   ]
  },
  "id": 7
 },
 {
  "id": 8,
  "fase": 2,
  "nome": "Anúncios em redes sociais",
  "resumo": "Anúncios no Meta (Instagram e Facebook), TikTok, LinkedIn e YouTube para gerar demanda e testar mensagens.",
  "passos": [
   "Comece com orçamento pequeno e 3 mensagens diferentes (dor, resultado e prova social).",
   "Use como criativo os vídeos que já funcionaram no orgânico.",
   "Leve para uma página de venda rápida, ou para um formulário de cadastro no WhatsApp.",
   "Avalie o custo por cadastro e por cliente depois de 7 a 14 dias e corte o que não funciona."
  ],
  "metrica": "Custo por lead, custo por cliente (CAC) e taxa de conversão da página.",
  "p": {
   "A": [
    "agora",
    "Principal canal de aquisição neste modelo. O ticket baixo exige volume e custo por cliente baixo."
   ],
   "B": [
    "agora",
    "Use para trazer gente para o webinar ou para a demo, não para vender direto."
   ],
   "C": [
    "opcional",
    "Use LinkedIn com segmentação por cargo para gerar reuniões, e só se o CAC compensar o ticket."
   ]
  }
 },
 {
  "id": 9,
  "fase": 2,
  "nome": "Anúncios em buscadores",
  "resumo": "Anúncios no Google para quem já está procurando a solução. A intenção de compra é alta.",
  "passos": [
   "Escolha de 10 a 20 buscas de fundo de funil: “sistema para [nicho]”, “software de [função]”.",
   "Crie uma página específica para cada grupo de busca, com título igual à busca.",
   "Bloqueie palavras que não servem (grátis, curso, planilha) desde o início.",
   "Acompanhe as buscas reais que geraram clique e ajuste toda semana."
  ],
  "metrica": "Custo por clique, custo por lead e % de cadastros que viram demo.",
  "p": {
   "A": [
    "agora",
    "Pega quem já quer comprar. Combine com anúncio social para ter demanda e captura."
   ],
   "B": [
    "agora",
    "Boa fonte de leads prontos para a call de implantação."
   ],
   "C": [
    "depois",
    "O volume de buscas costuma ser baixo em nichos de ticket alto. Teste com verba pequena."
   ]
  }
 },
 {
  "id": 10,
  "fase": 2,
  "nome": "Prospecção ativa (IA e WhatsApp)",
  "resumo": "Você vai atrás do cliente: e-mail frio, LinkedIn e WhatsApp com mensagens personalizadas e respeito às regras de cada canal.",
  "passos": [
   "Monte uma lista de 100 empresas ou profissionais que se encaixam no seu cliente ideal.",
   "Use IA para personalizar a primeira mensagem com um dado real de cada pessoa.",
   "Mensagem curta, uma dor e uma pergunta, sem texto longo nem PDF.",
   "Faça de 3 a 5 toques espaçados e pare quando a pessoa pedir."
  ],
  "metrica": "Mensagens enviadas, taxa de resposta, reuniões marcadas e clientes fechados.",
  "p": {
   "A": [
    "opcional",
    "Só faz sentido para os maiores clientes. Em ticket baixo o custo por contato pesa."
   ],
   "B": [
    "agora",
    "Acelera os primeiros 10 clientes. Convide direto para a call de implantação."
   ],
   "C": [
    "agora",
    "É o canal principal. Estruture uma rotina diária de prospecção e um processo de reuniões, com CRM."
   ]
  }
 },
 {
  "id": 11,
  "fase": 2,
  "nome": "Webinars e demos ao vivo",
  "resumo": "Demonstração ao vivo para várias pessoas de uma vez. Qualifica, tira dúvidas e converte em escala.",
  "passos": [
   "Escolha um tema ligado a uma dor, não à funcionalidade (ex.: “como parar de perder dinheiro na obra”).",
   "Divulgue por anúncios, comunidade e e-mail e faça uma inscrição por WhatsApp.",
   "Estrutura: 15 min de ensino, 15 min de demo e 10 min de oferta com condição especial.",
   "Envie a gravação e faça follow-up em até 48 horas."
  ],
  "metrica": "Inscritos, % de presença, % de pedidos de demo e vendas por webinar.",
  "p": {
   "A": [
    "opcional",
    "Funciona como lançamento mensal, mas o fechamento principal continua na página."
   ],
   "B": [
    "agora",
    "Resolve o gargalo de tempo: você mostra o sistema para 30 pessoas e agenda as chamadas de implantação."
   ],
   "C": [
    "depois",
    "Prefira demos individuais ou para a diretoria. Webinar serve para aquecer a base, não para fechar."
   ]
  }
 },
 {
  "id": 12,
  "fase": 2,
  "nome": "Call de implantação gratuita oferecida todos os dias",
  "resumo": "Você abre horários fixos todos os dias para ajudar quem quer testar a implantar: filtra quem entra, configura o sistema junto e leva a pessoa até o primeiro resultado.",
  "passos": [
   "Abra de 1 a 2 horários fixos por dia e deixe a agenda visível em todas as páginas.",
   "Filtre no agendamento: nome, WhatsApp, empresa, tamanho e a maior dor.",
   "Na call, configure o sistema com os dados reais e leve a pessoa ao momento “uau”.",
   "Acompanhe com cadência (dias 1, 3, 5, 7, 10 e 14) e feche com uma conversa de venda."
  ],
  "metrica": "Cadastros que viram chamada, chegam ao “uau” e fecham.",
  "p": {
   "A": [
    "depois",
    "Em venda direta, ofereça a call como apoio a quem trava, em horário fixo e em grupo."
   ],
   "B": [
    "agora",
    "É o centro do seu modelo: a call leva o lead até o primeiro resultado."
   ],
   "C": [
    "agora",
    "Vira piloto ou prova de conceito com o cliente-chave, acompanhado de perto."
   ]
  }
 },
 {
  "id": 13,
  "fase": 3,
  "nome": "Influenciadores e UGC",
  "resumo": "Criadores de nicho divulgam o sistema e produzem vídeos no estilo depoimento, que também viram criativo de anúncio.",
  "passos": [
   "Procure criadores pequenos do seu nicho (de 5 a 50 mil seguidores), que costumam converter mais.",
   "Ofereça o sistema grátis mais uma comissão por cliente.",
   "Peça vídeos curtos de uso real e depoimento.",
   "Reutilize os vídeos nos anúncios, com autorização por escrito."
  ],
  "metrica": "Cadastros por criador, custo por cliente e criativos aprovados para anúncio.",
  "p": {
   "A": [
    "agora",
    "Boa combinação com anúncios: o depoimento de criador aumenta a conversão da página."
   ],
   "B": [
    "depois",
    "Ajuda a formar autoridade e a levar gente para o webinar."
   ],
   "C": [
    "opcional",
    "Troque por especialistas e líderes do setor, que dão credibilidade a quem compra de alto valor."
   ]
  }
 },
 {
  "id": 14,
  "fase": 3,
  "nome": "SEO e busca em IAs",
  "resumo": "Seu site aparece no Google e nas respostas de ChatGPT, Gemini e Perplexity para quem busca a solução. Resultado em meses, não em dias.",
  "passos": [
   "Deixe o site no seu domínio, rápido no celular e cadastrado no Google Search Console.",
   "Crie uma página de venda para cada busca: solução, nicho e comparativos.",
   "Escreva artigos de “como fazer” no blog com links para as páginas de solução.",
   "Inclua perguntas frequentes com respostas curtas e diretas, o formato que as IAs mais citam."
  ],
  "metrica": "Páginas indexadas, posição nas buscas, cliques orgânicos e cadastros vindos do site.",
  "p": {
   "A": [
    "agora",
    "Para quem vende sozinho, o orgânico é a base a longo prazo. Comece com 5 páginas de solução."
   ],
   "B": [
    "agora",
    "Quem pesquisa “sistema para [nicho]” já está quase pronto para uma demo."
   ],
   "C": [
    "depois",
    "O site precisa existir e passar confiança, mas não é a fonte principal. Foque em páginas de comparativo e de casos."
   ]
  }
 },
 {
  "id": 15,
  "fase": 3,
  "nome": "E-mail marketing",
  "resumo": "Sequências automáticas para nutrir leads, ativar quem se cadastrou, reter clientes e reengajar quem sumiu.",
  "passos": [
   "Use uma ferramenta de e-mail (não o Gmail) e separe a lista por estágio.",
   "Monte 3 sequências: boas-vindas, ativação do teste e reativação.",
   "Todo ponto de contato precisa ter um campo de e-mail, com opção de descadastro.",
   "Não compre listas: é contra a LGPD e derruba a entrega."
  ],
  "metrica": "Taxa de abertura, cliques, ativações e vendas atribuídas ao e-mail.",
  "p": {
   "A": [
    "agora",
    "Recupera carrinhos e testes abandonados, e é onde o ticket baixo ganha margem."
   ],
   "B": [
    "agora",
    "Mantém o lead aquecido entre o webinar e a call de implantação."
   ],
   "C": [
    "depois",
    "Use para conteúdo de relacionamento e convites para eventos, sem automação agressiva."
   ]
  }
 },
 {
  "id": 16,
  "fase": 3,
  "nome": "Programa de indicação de clientes",
  "resumo": "O cliente ganha desconto ou crédito quando indica alguém. Cruza o boca a boca com um incentivo.",
  "passos": [
   "Lance só quando os primeiros clientes estiverem satisfeitos (peça uma nota de 0 a 10 antes).",
   "Ofereça um benefício claro para quem indica e para quem é indicado.",
   "Facilite: link único e mensagem pronta para WhatsApp.",
   "Peça a indicação logo após um resultado do cliente."
  ],
  "metrica": "% de clientes que indicam, indicações que fecham e custo por cliente indicado.",
  "p": {
   "A": [
    "agora",
    "Ticket baixo e muitos clientes: um bom incentivo gera crescimento barato."
   ],
   "B": [
    "agora",
    "Quem foi implantado e teve resultado indica com confiança."
   ],
   "C": [
    "depois",
    "A indicação acontece de forma pessoal: peça para os clientes satisfeitos apresentarem outros decisores."
   ]
  }
 },
 {
  "id": 17,
  "fase": 3,
  "nome": "Programa de afiliados",
  "resumo": "Terceiros divulgam o sistema para a audiência deles e ganham comissão por venda.",
  "passos": [
   "Lance quando a oferta e a conversão já estiverem validadas.",
   "Defina a comissão (recorrente costuma atrair mais) e use uma plataforma de afiliados.",
   "Entregue materiais prontos: links rastreados, vídeos e textos.",
   "Acompanhe os melhores e dê bônus por meta."
  ],
  "metrica": "Afiliados ativos, vendas por afiliado e custo por venda.",
  "p": {
   "A": [
    "agora",
    "Combina com venda direta: o afiliado leva o público até a página."
   ],
   "B": [
    "depois",
    "Exige que o afiliado entenda a implantação. Funciona melhor com parceiros de canal."
   ],
   "C": [
    "ignorar",
    "Em venda consultiva de ticket alto, afiliado traz leads de baixa qualidade. Prefira parceiros e indicação."
   ]
  }
 },
 {
  "id": 18,
  "fase": 3,
  "nome": "Ferramentas grátis (calculadoras, planilhas, simuladores)",
  "resumo": "Uma ferramenta útil que a pessoa usa sozinha em troca do contato. Você cria uma vez e ela gera leads sem parar.",
  "passos": [
   "Descubra qual conta ou cálculo é a maior dor do seu cliente.",
   "Crie uma calculadora ou planilha simples que dê um resultado na hora.",
   "Peça nome, e-mail e WhatsApp para entregar o resultado completo.",
   "Divulgue no site (ranqueia bem no Google), nos vídeos e na comunidade."
  ],
  "metrica": "Visitantes da ferramenta, % que deixa contato e % que vira lead qualificado.",
  "p": {
   "A": [
    "agora",
    "Gera lead barato e alimenta a lista de e-mail e o teste grátis."
   ],
   "B": [
    "agora",
    "O resultado da ferramenta já abre a conversa de implantação."
   ],
   "C": [
    "depois",
    "Use um diagnóstico ou simulador de retorno (ROI) que mostre ao decisor quanto ele perde hoje."
   ]
  }
 },
 {
  "id": 19,
  "fase": 3,
  "nome": "Marketing viral",
  "resumo": "O próprio uso do produto traz novos clientes: convites, compartilhamentos e a marca em relatórios enviados.",
  "passos": [
   "Mapeie onde o cliente mostra o sistema a outras pessoas (relatório, orçamento, convite de equipe).",
   "Coloque a sua marca e um link discreto nesses pontos.",
   "Facilite o convite de sócio ou equipe dentro do sistema.",
   "Meça quantos novos cadastros vêm desses pontos."
  ],
  "metrica": "Convites enviados, cadastros vindos de links do produto e coeficiente viral.",
  "p": {
   "A": [
    "agora",
    "Quanto mais barato o ticket, mais vale cada ponto de divulgação dentro do produto."
   ],
   "B": [
    "depois",
    "Funciona quando o sistema envia documentos a terceiros (clientes, fornecedores)."
   ],
   "C": [
    "opcional",
    "Raramente é o motor do ticket alto, mas relatórios com a sua marca ajudam na percepção."
   ]
  }
 },
 {
  "id": 20,
  "fase": 3,
  "nome": "Expansão e retenção (upsell, planos maiores, renovação)",
  "resumo": "Quem já é cliente vira canal de receita: planos maiores, módulos extras e renovação.",
  "passos": [
   "Acompanhe o uso: quem usa muito é candidato a um plano maior.",
   "Crie 2 ou 3 planos com um caminho claro de crescimento.",
   "Faça contato proativo antes da renovação.",
   "Entenda o motivo de cada cancelamento e corrija."
  ],
  "metrica": "Churn, receita por cliente (ARPA) e expansão de receita.",
  "p": {
   "A": [
    "agora",
    "Em ticket baixo, o que paga o CAC é a permanência e o plano maior."
   ],
   "B": [
    "agora",
    "O cliente implantado fica. Ofereça módulos e serviços adicionais."
   ],
   "C": [
    "agora",
    "É o centro da receita: a conta cresce com o relacionamento. Faça reuniões periódicas de resultado."
   ]
  }
 },
 {
  "id": 21,
  "fase": 4,
  "nome": "Parceiros de canal e revendas",
  "resumo": "Profissionais e empresas que já atendem o seu cliente indicam, revendem ou implantam o sistema.",
  "passos": [
   "Responda: quem já atende o meu cliente antes de mim?",
   "Liste de 10 a 20 parceiros em potencial e faça um piloto com 2 ou 3.",
   "Ofereça comissão recorrente ou fee de implantação, mais um sistema para uso próprio.",
   "Entregue material pronto e faça uma reunião mensal."
  ],
  "metrica": "Parceiros ativos, clientes por parceiro e receita vinda de parceiros.",
  "p": {
   "A": [
    "depois",
    "Pode virar um bom volume extra, mas só depois de a venda direta estar rodando."
   ],
   "B": [
    "agora",
    "Parceiros implantadores resolvem o gargalo da implantação e escalam o modelo."
   ],
   "C": [
    "agora",
    "Parceiros de confiança abrem portas que a prospecção fria não abre."
   ]
  }
 },
 {
  "id": 22,
  "fase": 4,
  "nome": "Feiras do setor",
  "resumo": "Presença em feiras e congressos do seu nicho para gerar contatos e fechar negócios.",
  "passos": [
   "Escolha 1 ou 2 feiras em que o seu cliente de fato está.",
   "Defina a meta (leads qualificados e reuniões marcadas) e os custos antes de reservar.",
   "Marque reuniões antes do evento e prepare uma demo curta.",
   "Faça o follow-up em até 48 horas, com QR code para capturar contatos."
  ],
  "metrica": "Leads qualificados, reuniões marcadas e custo por cliente da feira.",
  "p": {
   "A": [
    "ignorar",
    "O custo não compensa o ticket baixo."
   ],
   "B": [
    "opcional",
    "Só se for uma feira em que seu cliente-alvo compra."
   ],
   "C": [
    "agora",
    "É onde o decisor está e aceita conversar. Combine com prospecção antes e depois."
   ]
  }
 },
 {
  "id": 23,
  "fase": 4,
  "nome": "Eventos próprios e workshops",
  "resumo": "Encontros ou workshops que você organiza para o seu nicho, presenciais ou online.",
  "passos": [
   "Comece pequeno: um workshop de 2 horas para 20 pessoas.",
   "Escolha um tema útil, que ensine e mostre o sistema na prática.",
   "Convide pela comunidade, pelos clientes e pelos parceiros.",
   "Feche com uma oferta para quem estiver presente."
  ],
  "metrica": "Presentes, % que agenda reunião e vendas por evento.",
  "p": {
   "A": [
    "opcional",
    "Prefira versões online e gravadas."
   ],
   "B": [
    "depois",
    "Um workshop de implantação em grupo reduz o seu tempo por cliente."
   ],
   "C": [
    "agora",
    "Jantares e encontros com poucos decisores são ótimos para fechar contratos altos."
   ]
  }
 },
 {
  "id": 24,
  "fase": 4,
  "nome": "Palestras",
  "resumo": "Falar em eventos do seu nicho para ganhar autoridade e atrair clientes.",
  "passos": [
   "Defina 2 ou 3 temas em que você é referência.",
   "Procure eventos, associações e podcasts do setor para propor a palestra.",
   "Entregue conteúdo de verdade, sem vender, e chame para um próximo passo (diagnóstico ou demo).",
   "Peça o contato dos presentes e grave a palestra para reutilizar."
  ],
  "metrica": "Palestras feitas, contatos captados e reuniões marcadas.",
  "p": {
   "A": [
    "opcional",
    "Dê preferência a lives e podcasts, que têm alcance maior."
   ],
   "B": [
    "depois",
    "Boa para gerar autoridade e leads para o webinar."
   ],
   "C": [
    "agora",
    "Palestras para decisores geram confiança e abrem agendas."
   ]
  }
 },
 {
  "id": 25,
  "fase": 5,
  "nome": "Marketplaces de integrações e lojas de apps",
  "resumo": "O sistema aparece dentro de plataformas que o cliente já usa (lojas de apps, marketplaces de CRM, ERP, e-commerce).",
  "passos": [
   "Pergunte: qual sistema o meu cliente já usa todo dia?",
   "Construa a integração (ou comece pelo Zapier ou Make).",
   "Cadastre-se no programa de parceiros da plataforma e publique a página do app.",
   "Junte avaliações e peça destaque à plataforma."
  ],
  "metrica": "Instalações, avaliações e clientes vindos da loja.",
  "p": {
   "A": [
    "depois",
    "Excelente quando a plataforma tem milhares de usuários do seu nicho."
   ],
   "B": [
    "depois",
    "A integração reduz o trabalho de implantação e aumenta a retenção."
   ],
   "C": [
    "depois",
    "Integrações com os sistemas do cliente são, muitas vezes, requisito de compra."
   ]
  }
 },
 {
  "id": 26,
  "fase": 5,
  "nome": "Assessoria de imprensa e RP",
  "resumo": "Você conta uma história para jornalistas e consegue matérias na mídia.",
  "passos": [
   "Reúna números, marcos ou uma história forte.",
   "Mire na mídia do seu nicho, não na grande imprensa.",
   "Envie um release curto e uma proposta de pauta com dados.",
   "Reaproveite as matérias nas páginas, nas propostas e nas redes."
  ],
  "metrica": "Matérias publicadas, visitas e cadastros vindos de menções.",
  "p": {
   "A": [
    "opcional",
    "Ajuda a marca, mas não é prioridade para quem vende barato."
   ],
   "B": [
    "opcional",
    "Use para ganhar credibilidade quando tiver números."
   ],
   "C": [
    "depois",
    "Matérias em veículos do setor reforçam a confiança de quem compra de alto valor."
   ]
  }
 },
 {
  "id": 27,
  "fase": 5,
  "nome": "Anúncios offline (TV, rádio, outdoor, impressos)",
  "resumo": "Mídia tradicional para públicos pouco presentes no digital.",
  "passos": [
   "Só entre com o canal digital validado e verba sobrando.",
   "Comece por rádio local ou revistas do setor, que custam menos.",
   "Use um endereço ou QR code único para medir a resposta.",
   "Compare o custo por cliente com o digital antes de repetir."
  ],
  "metrica": "Contatos atribuídos à campanha e custo por cliente.",
  "p": {
   "A": [
    "ignorar",
    "Não faz sentido nessa fase do ticket baixo."
   ],
   "B": [
    "ignorar",
    "Priorize os canais digitais e de parceria."
   ],
   "C": [
    "opcional",
    "Revistas e publicações do setor podem apoiar a marca, mas não geram reuniões."
   ]
  }
 }
];

// ============================================================
// PLAYBOOKS A, B e C
// ============================================================
const PLAYBOOKS = {
  A: {
    nome: "Playbook A · Venda direta",
    modelo: "Venda direta (autosserviço)",
    para: "Ticket baixo e implantação simples. O cliente compra sozinho pela página.",
    top3: [8, 1, 9],
    foco: "Volume com custo baixo: página de venda, anúncios, conteúdo e indicação.",
    plano: {
      30: ["Página de venda no ar, com preço e botão de teste ou compra.", "Pixel e eventos de conversão instalados.", "30 vídeos curtos publicados (1 por dia).", "Primeiros anúncios com 3 mensagens e um orçamento pequeno."],
      60: ["Corte os anúncios que não trazem cliente e dobre o que funciona.", "E-mails de boas-vindas e de recuperação de testes ou carrinhos.", "Perfis de reputação criados e primeiras avaliações pedidas.", "Primeira ferramenta grátis ou isca digital publicada."],
      90: ["Programa de indicação lançado.", "5 páginas de solução para SEO publicadas.", "Programa de afiliados em piloto.", "Meta: CAC menor que 3 meses de mensalidade."]
    },
    metricas: ["CAC (custo para conquistar um cliente)", "Taxa de conversão da página", "Churn mensal", "Payback do CAC em meses"],
    implantacao: "Quer que a gente monte a máquina de aquisição com você: página, anúncios, conteúdo e automações?"
  },
  B: {
    nome: "Playbook B · Venda híbrida",
    modelo: "Venda híbrida (com implantação)",
    para: "Ticket médio, ou sistema que exige configuração. A pessoa precisa de ajuda para ver valor.",
    top3: [11, 12, 10],
    foco: "Levar o lead até o primeiro resultado com apoio: webinar, chamada de implantação e WhatsApp.",
    plano: {
      30: ["Formulário de cadastro com filtro (nicho, tamanho e dor).", "Chamada de implantação padronizada de 30 minutos e cadência de acompanhamento.", "Primeiro webinar de demonstração.", "Lista de 100 contatos para prospecção ativa."],
      60: ["Rotina semanal de webinar ou demo ao vivo.", "Anúncios levando para a inscrição do webinar.", "Conta de exemplo com dados prontos para quem não quiser fazer a chamada.", "Primeiros 10 clientes implantados e depoimentos em vídeo."],
      90: ["Perfis de reputação ativos, com avaliações dos clientes.", "Piloto com 2 ou 3 parceiros implantadores.", "E-mails de nutrição e reativação.", "Meta: 30% dos cadastros chegam à chamada de implantação e 25% dos implantados fecham."]
    },
    metricas: ["Cadastro → chamada de implantação", "Chamada → momento “uau”", "Teste → pagante", "Tempo médio de implantação"],
    implantacao: "O que mais trava nesse modelo é a implantação e o follow-up. Quer ajuda para estruturar o processo e o time?"
  },
  C: {
    nome: "Playbook C · Venda consultiva",
    modelo: "Venda consultiva (time comercial)",
    para: "Ticket alto, ciclo de venda mais longo e decisão com mais de uma pessoa.",
    top3: [10, 2, 21],
    foco: "Pipeline previsível: prospecção, parcerias, eventos e relacionamento com decisores.",
    plano: {
      30: ["Defina o perfil de cliente ideal (ICP) e a lista de 200 contas-alvo.", "Processo de vendas escrito: etapas, critérios e CRM.", "Sequências de prospecção (e-mail, LinkedIn e WhatsApp).", "Apresentação de vendas e 2 cases ou provas de conceito."],
      60: ["Reuniões semanais de pipeline e metas de reuniões marcadas.", "Piloto com 2 ou 3 parceiros de canal.", "Perfil do fundador ativo no LinkedIn.", "Proposta padrão com ROI calculado."],
      90: ["1 a 2 parcerias estratégicas em negociação.", "Primeiro evento ou presença em feira do setor.", "Plano de expansão para os primeiros clientes.", "Meta: pipeline com 3 vezes a meta de receita do trimestre."]
    },
    metricas: ["Reuniões marcadas por semana", "Taxa de fechamento", "Ciclo de venda em dias", "Tamanho do pipeline"],
    implantacao: "Venda consultiva exige processo e disciplina. Quer ajuda para montar o time comercial e o pipeline?"
  }
};

const ESTAGIOS = {
  pre:  { nome: "Ainda não lançou", fase: 1, dica: "Comece pela Fase 1: audiência, site pronto e lista de espera. Só depois ligue os anúncios." },
  ate10: { nome: "Até 10 clientes", fase: 2, dica: "Comece pela Fase 2: feche os primeiros clientes no contato direto e aprenda com cada um." },
  de10a50: { nome: "De 10 a 50 clientes", fase: 3, dica: "Comece pela Fase 3: indicação, e-mail e retenção, para crescer sem depender só de anúncios." },
  mais50: { nome: "Mais de 50 clientes", fase: 4, dica: "Comece pela Fase 4: parcerias, canais de escala e expansão da receita por cliente." }
};

// ============================================================
// QUIZ
// ============================================================
const QUIZ = [
  { id: "ticket", tipo: "opcoes", pontua: true, titulo: "Qual o valor da mensalidade (ou do contrato) do seu sistema?",
    opcoes: [["Até R$ 200 por mês", 1], ["De R$ 200 a R$ 1.000 por mês", 2], ["Acima de R$ 1.000 por mês, ou contrato fechado", 3]] },
  { id: "impl", tipo: "opcoes", pontua: true, titulo: "Como o cliente começa a usar o sistema?",
    opcoes: [["Sozinho, em poucos minutos", 1], ["Precisa de uma configuração com ajuda", 2], ["Exige implantação e treinamento", 3]] },
  { id: "venda", tipo: "opcoes", pontua: true, titulo: "Quem fecha as vendas hoje?",
    opcoes: [["O cliente compra sozinho, pela página", 1], ["O fundador ou uma pessoa, por WhatsApp ou chamada", 2], ["Existe um time comercial (ou vou montar um)", 3]] },
  { id: "nicho", tipo: "texto", titulo: "Qual o nicho e o público do seu sistema?", placeholder: "Ex.: sistema para clínicas de psicologia" },
  { id: "publico", tipo: "opcoes", titulo: "Você vende para empresas ou para pessoas físicas?",
    opcoes: [["Para empresas (B2B)", "b2b"], ["Para pessoas físicas (B2C)", "b2c"], ["Para os dois", "ambos"]] },
  { id: "estagio", tipo: "opcoes", titulo: "Em que estágio você está?",
    opcoes: [["Ainda não lancei", "pre"], ["Até 10 clientes", "ate10"], ["De 10 a 50 clientes", "de10a50"], ["Mais de 50 clientes", "mais50"]] },
  { id: "verba", tipo: "opcoes", titulo: "Quanto investe por mês em anúncios?",
    opcoes: [["Nada por enquanto", "zero"], ["Até R$ 1.000", "baixa"], ["De R$ 1.000 a R$ 5.000", "media"], ["Mais de R$ 5.000", "alta"]] },
  { id: "video", tipo: "opcoes", titulo: "O fundador topa aparecer em vídeo?",
    opcoes: [["Sim, sem problema", "sim"], ["Só se for algo simples", "pouco"], ["Prefiro não aparecer", "nao"]] },
  { id: "dor", tipo: "opcoes", titulo: "Qual a sua maior dificuldade agora?",
    opcoes: [["Atrair leads", "atrair"], ["Converter os leads em clientes", "converter"], ["Reter e fazer os clientes crescerem", "reter"]] }
];
