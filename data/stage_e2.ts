import { SalesScenario } from '../types';

export const STAGE_E2_DATA: SalesScenario[] = [
  {
    "id": "e2_01",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "O Fechamento por Suposição (Presuntivo).",
    "context_intro": "O ser humano tem medo de decidir. Se você pergunta \"Vai querer?\", você coloca o peso nele. A técnica presuntiva consiste em agir como se ele já tivesse dito sim. Pule a pergunta do \"se\" e vá direto para o \"como\".",
    "action_do_text": "· Perguntas burocráticas: Não pergunte se vai levar. Pergunte: \"Para a nota fiscal, prefere CPF ou CNPJ?\".\n\n· Logística: \"Prefere levar agora ou agendar a entrega para terça?\"\n\n· Ação física: Comece a caminhar em direção ao caixa suavemente. O movimento gera inércia de fechamento.",
    "action_dont_text": "· A pergunta do medo: \"E aí, vai levar?\". Isso planta a dúvida.\n\n· Parar de falar: Ficar olhando para o cliente esperando ele pegar o cartão.\n\n· Recuar: Se o cliente não interromper seu movimento, o um \"Sim\". Não pare."
  },
  {
    "id": "e2_02",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "O Fechamento por Alternativa (Ou/Ou).",
    "context_intro": "Ofereça duas opções onde ambas resultam em venda. Isso elimina a opção \"Não levar\" da mente do cliente, pois o cérebro foca em escolher entre A e B.",
    "action_do_text": "· A escolha de produto: \"Prefere o modelo preto clássico ou o azul moderno?\"\n\n· A escolha de pagamento: \"Fica melhor á vista com desconto ou em 10x sem juros?\"\n\n· A escolha de quantidade: \"Vai levar o kit com 3 para garantir ou só um para testar?\"",
    "action_dont_text": "· Perguntas de \"Sim/Não\": \"Gostou deste?\". (Resposta provável: Não).\n\n· Oferecer opções demais: \"Tenho azul, preto, amarelo...\". Isso causa paralisia.\n\n· Opção ruim: Oferecer uma alternativa inviável."
  },
  {
    "id": "e2_03",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "O Fechamento Experimental (Termômetro).",
    "context_intro": "Pedir a venda direto pode ser assustador. O Fechamento Experimental é uma \"vacina\". Você faz uma pergunta hipotética para testar a temperatura. Se for positiva, feche. Se negativa, volte a negociar.",
    "action_do_text": "· A hipótese: \"Daniel, se a gente conseguir ajustar a entrega, o pedido está fechado?\"\n\n· O teste da posse: \"Na sua sala onde exatamente você colocaria esse sofá?\" (Visualização da compra, você coloca o cliente imaginando a situação com o produto desejado).\n\n· Opinião: \"Na sua opinião, qual destes dois resolveria melhor seu problema?\"",
    "action_dont_text": "· Ignorar o sinal vermelho: Se ele responder \"Não sei...\", não force. Volte uma etapa.\n\n· Parecer ansioso: Fazer o teste experimental a cada 30 segundos."
  },
  {
    "id": "e2_04",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "Fechamentos Racionais (A Pergunta Direta).",
    "context_intro": "Clientes analíticos e pragmáticos detestam rodeios. Para eles, técnicas sutis parecem manipulação. A melhor técnica o a franqueza. Se você fez o trabalho, peça o pedido.",
    "action_do_text": "· O olhar no olho: Mantenha contato visual firme. Confiança vende.\n\n· A pergunta direta: \"Tirei suas dúvidas? O produto atende o que precisa? Então podemos formalizar o pedido agora?\"\n\n· Comando de ação: \"Vamos até o balcão para finalizar a papelada.\"",
    "action_dont_text": "· Gaguejar: Pedir a venda com voz trêmula.\n\n· Continuar vendendo: O cliente já está com a carteira na mão e você continua falando. Silencie e direcione para o pagamento."
  },
  {
    "id": "e2_05",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "Fechamento por resumo",
    "context_intro": "Antes de falar o preço final, você deve \"empilhar\" tudo o que ele está levando. Isso aumenta a percepção de valor e faz o preço parecer pequeno na hora da decisão.",
    "action_do_text": "· O checklist mental: \"Confirmando: Você leva o Modelo X, com garantia de 2 anos, na cor amarela, entrega gratuita chegando na sua casa até 5º feira, e kit de instalação.\"\n\n· Concordância em série: Faça ele dizer \"Sim\" para cada item.\n\n· O balanço final: \"Tudo isso por apenas R$ 500. Vamos fechar em que forma de pagamento?\"",
    "action_dont_text": "· Falar o preço de cara: Sem valorizar o que está sendo levado.\n\n· Ser vago: Não deixar claro o que está incluso no pacote."
  },
  {
    "id": "e2_06",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "Fechamento por Concessão (A Troca).",
    "context_intro": "Nunca dê desconto ou brinde sem algo em troca, eles são suas principais moedas de troca. O vendedor só entrega o benefício se o cliente fechar a venda naquele momento. O \"Se\" é a palavra mais poderosa aqui.",
    "action_do_text": "· O condicional de ouro: \"Daniel, se eu conseguir liberar esse desconto, nós assinamos o pedido agora?\". (Espere o \"Sim\" antes de buscar o desconto).\n\n· A troca justa: \"Consigo a entrega antecipada, mas para isso preciso do faturamento hoje. Podemos passar o cartão?\"\n\n· Feche a porta: Assim que ele concordar, a venda está feita. Não continue negociando.",
    "action_dont_text": "· Dar de graça: \"Vou te dar 5% para fechar\". Você desvalorizou seu atendimento sem garantir a venda.\n\n· Concessão sem fechamento: Dar o desconto e deixar o cliente \"pensar\". Ele vai levar seu preço no concorrente.\n\n· Prometer o impossível: Usar uma concessão que você não pode cumprir."
  },
  {
    "id": "e2_07",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "Fechamento da Pergunta Direta (O Pedido de Confiança).",
    "context_intro": "Às vezes, o cliente já comprou na cabeça dele, mas espera um comando, uma direção por parte do vendedor. O Fechamento Direto o olhar no olho e direcionar a venda. Funciona bem com clientes dominantes.",
    "action_do_text": "· A pergunta clara: \"O produto é este e a condição é esta. Posso emitir a nota fiscal?\"\n\n· A transição para o pagamento: \"Como você prefere realizar o investimento: no cartão ou no Pix?\" (Encerra a dúvida).\n\n· Parabenize: \"Parabéns, você fez uma ótima escolha. Vamos até o caixa enquanto já peço para pegarem no estoque o seu produto, novo e na caixa.\"",
    "action_dont_text": "· Rodear o assunto: \"O que achou?\". Isso volta para o início da venda.\n\n· Medo do \"Não\": Falar baixo ou desviar o olhar na hora de pedir o cartão.\n\n· Continuar argumentando: O cliente já está com a carteira na mão e você continua falando. Silencie e direcione para o pagamento."
  },
  {
    "id": "e2_08",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "O Fechamento por Detalhe",
    "context_intro": "Decidir gastar muito é pesado. Decidir \"qual cor\" é leve. A técnica consiste em focar num detalhe pequeno. Ao decidir o detalhe, a decisão maior (a compra) é arrastada junto.",
    "action_do_text": "· Jogue o foco para detalhes que não falem do preço e sim de formalizações da compra: \"Você prefere que a nota saia no seu nome ou no nome da empresa?\"\n\n· Foco na logística: \"O melhor endereço para entrega é este aqui mesmo ou tem outro?\"\n\n· Foco na uso: \"Quer que eu já deixe configurado em português ou inglês?\"",
    "action_dont_text": "· Focar no valor quando estiver fechando a venda: \"Vai valer cada centavos dos R$1.000?\". Isso ativa a dor.\n\n· Perguntar \"Se\": \"Se você for levar, quer embrulhado?\". O \"Se\" planta a dúvida.\n\n· Detalhes irrelevantes: Perguntar sobre qualquer coisa que não seja para o fechamento da venda."
  },
  {
    "id": "e2_09",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "Fechamento de Oportunidade (O Ganho Imediato).",
    "context_intro": "Foca na vantagem exclusiva de fechar agora. É mostrar que o \"momento\" da compra é o melhor momento, seja por uma promoção, escassez ou condição especial. O objetivo é criar uma urgência legítima para evitar a procrastinação.",
    "action_do_text": "· Gancho da Escassez: 'Essa é a última unidade que temos no estoque, e a reposição pode demorar.'\n\n· Gancho da Urgência (Promoção): 'Essa condição especial de parcelamento termina hoje às 18h. Amanhã, volta ao preço normal.'\n\n· Gancho do Bônus: 'Apenas para os clientes que fecharem hoje, estamos incluindo o acessório X como um presente.'",
    "action_dont_text": "· Urgência Falsa: Mentir sobre o estoque ou sobre uma promoção que não existe. A credibilidade vale mais que uma venda.\n\n· Pressionar sem Motivo: Dizer 'Tem que ser agora' sem dar uma razão concreta e vantajosa para o cliente.\n\n· Foco no Medo: Em vez de focar no que ele ganha, focar apenas no que ele perde. O tom deve ser de oportunidade, não de ameaça."
  },
  {
    "id": "e2_10",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "Fechamento Prós e Contras",
    "context_intro": "Para o cliente analítico, a emoção não funciona. Liste visualmente o que ele ganha fechando agora versus o que ele perde (ou arrisca) não fechando. Quando os ganhos são maiores, a decisão da compra aumenta.",
    "action_do_text": "· A lista visual: Pegue um papel e escreva na frente do cliente. \"Fechando agora, você ganha: 1. O produto modelo mais novo que saiu, 2. A garantia estendida, 3. O preço antigo. 4. A entrega grátis 5. Montagem por conta da loja. Quais são os contras de não fechar agora: 1. Perde a extensão da garantia.  2. Não consigo deixar de cobrar o frete. 3. A entrega fica só para semana que vem. 4. O parcelamento sem juros aí terá um acréscimo de 2%.\n\nEle precisa visualmente ver toda vantagem em comprar na hora e toda desvantagem.\n\n· O checklist mental: Faça ele dizer \"Sim\" para cada item. \"Entrega grátis o importante para você? \"Parcelar sem juros fica melhor?\" (liste todos os benefícios e faça as perguntas direcionando o sim)\n\n· A pergunta lógica: \"Olhando para essa lista, qual motivo te impede de aproveitar hoje?\"",
    "action_dont_text": "· Listar contras reais: \"O contra é que o produto é frágil\". Liste apenas o investimento financeiro.\n\n· Fazer de cabeça: Esta técnica exige papel. O cliente precisa ver a lista.\n\n· Discutir: Se ele adicionar um \"Contra\", apenas adicione um \"Pró\" compensatório."
  },
  {
    "id": "e2_11",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "A Iniciativa do Fechamento (Lidere a venda).",
    "context_intro": "Quando o cliente parecer ter medo de decidir, você tomar uma decisão por ele pode ser a melhor opção. Se os dois ficarem esperando, a venda não acontece. A regra é clara: quem conduz a venda é o vendedor.",
    "action_do_text": "· O passo à frente: Fisicamente, dê um passo em direção ao caixa. O corpo fala \"vamos finalizar\".\n\n· Assuma o comando: Use imperativos suaves: \"Vem comigo\", \"Passa aqui\", \"Vamos preencher\".\n\n· Aja naturalmente: Trate o fechamento como a parte mais normal do processo. Se você ficar tenso, o cliente trava.",
    "action_dont_text": "· A \"ansiedade\" da venda: Ficar andando em círculos esperando o cliente falar \"eu quero\".\n\n· Perguntar \"E aí?\": Jogar a responsabilidade de volta para o cliente indeciso.\n\n· Medo de incomodar: Achar que pedir o fechamento o ser chato."
  },
  {
    "id": "e2_12",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "Identificando Sinais de Compra (O Semáforo Verde).",
    "context_intro": "O cliente raramente diz \"Eu vou levar\". Ele emite sinais sutis. Se você não ler esses sinais e continuar argumentando, você comete o erro de poder perder a venda.",
    "action_do_text": "· O sinal de posse: Perguntas futuras como \"Tem garantia?\", \"Cabe no carro?\". Ele já comprou mentalmente. Responda e feche.\n\n· O sinal físico: Balançar a cabeça concordando, coçar o queixo ou pegar a carteira.\n\n· O sinal de silêncio: O cliente para de fazer objeções e fica quieto olhando. Conduza o fechamento falando \"Vi que gostou desse, eu vou pegar uma peça nova no estoque, pode ir por favor até o caixa que a ordem de compra eu já lanço também\"",
    "action_dont_text": "· Continuar falando: O cliente deu o sinal e você continua mostrando outros modelos. Gera dúvida.\n\n· Ignorar a pergunta: Responder uma pergunta de fechamento com mais argumentos de venda.\n\n· Não olhar para o rosto do cliente para ler as microexpressões."
  },
  {
    "id": "e2_13",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "Persistência vs. Insistência (A Linha Tênue).",
    "context_intro": "Insistência é repetir o mesmo argumento (chato). Persistência é apresentar novos argumentos para quem ainda está em dúvida. O cliente respeita o persistente, mas foge do insistente.",
    "action_do_text": "· Intercale o ângulo: Se não fechou pelo preço, tente pela qualidade. Cada \"não\" exige um argumento novo.\n\n· O ciclo de 3 tentativas: A estatística diz que a venda sai após o terceiro \"não\". Tenha 3 fechamentos na manga.\n\n· Respeite o \"Não\" definitivo: Se tentou 3 vezes e a resposta é firme, recue com elegância.",
    "action_dont_text": "· O disco riscado: Repetir \"Leva vai, ajuda aí\". Isso o mendicância, não venda.\n\n· Demonstrar cansaço: Bufar ou revirar os olhos quando o cliente resiste.\n\n· Tom de cobrança: \"Mas você disse que tinha gostado!\". No cobre coerência, ofereça soluções."
  },
  {
    "id": "e2_14",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "Celebração ou Captura (O Ritual Final).",
    "context_intro": "O fechamento tem dois desfechos: Venda ou Não Venda. Se vendeu, blinde a decisão. Se não vendeu, plante a semente. Você nunca sai de mãos vazias: ou leva o dinheiro, ou leva o contato.",
    "action_do_text": "· Venda realizada: \"Parabéns pela escolha. Você fez o melhor negócio que poderia.\" Valide o ego do comprador.\n\n· Venda não realizada: \"Entendo. Deixa eu pegar seu WhatsApp para te avisar quando chegar a nova coleção.\" ou \"Vou pegar seu telefone e te ligo mais tarde para ver qual foi sua decisão\"\n\n· A porta aberta: Sorria do mesmo jeito na saída. O cliente bem tratado no \"não\" volta para o \"sim\".",
    "action_dont_text": "· O \"Obrigado\" frio: Pegar o cartão e virar as costas imediatamente.\n\n· Cara de enterro: Fechar a cara quando o cliente não leva.\n\n· Esquecer de pegar o contato: Deixar o cliente ir embora sem anotar o contato. Um \"não\" hoje é um \"sim\" amanhã."
  },
  {
    "id": "e2_15",
    "stage": "E – Encaminhe para o Fechamento",
    "scenario_title": "Leitura de Sinais: O Corpo e a Fala (Verbais vs. Não Verbais).",
    "context_intro": "O cliente \"compra\" emocionalmente (sinal não verbal) antes de racionalizar (sinal verbal). Se você esperar ele dizer \"eu quero\", pode perder o tempo certo da venda. Você precisa fechar quando o corpo dele diz \"sim\".",
    "action_do_text": "· Sinais não verbais: Fique atento à inclinação do tronco para frente,  manuseio de posse (segurar com as duas mãos) e o aceno de cabeça lento (concordância).\n\n· Sinais verbais (Perguntas de Futuro): Perguntas como \"Qual a garantia?\", \"Aceita tal cartão?\" ou \"Cabe no elevador?\" indicam que ele já está simulando a posse.\n\n· O gatilho: Ao identificar o sinal, pare de argumentar e feche: \"Pela sua pergunta, vejo que o prazo é importante. Se eu agendar para amanhã, fechamos?\"",
    "action_dont_text": "· Não passe do ponto: Continuar listando benefícios depois que o cliente deu o sinal. Você pode gerar uma dúvida nova.\n\n· Interromper o \"encantamento\": Quando o cliente fica em silêncio manuseando o produto, ele está imaginando o uso. Não fale nada.\n\n· Confundir simpatia com compra: Sorrisos constantes podem ser apenas educação. Busque sinais de posse."
  }
];
