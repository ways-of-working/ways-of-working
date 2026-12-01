# Práticas de gestão de projetos - por participantes do Hacker News

https://news.ycombinator.com/item?id=16377523

Resumos de comentários:

* Já passei por waterfall (cascata), agile, scrum, "agile", "scrum", kanban, listas de tarefas. Ainda assim, não consigo apontar um único estilo de gestão de projetos como solução milagrosa. No entanto, apercebi-me de que as seguintes condições aumentam a probabilidade de sucesso: equipas pequenas compostas por pessoas assustadoramente inteligentes e responsáveis, com um objetivo bem articulado (não uma solução) e que são deixadas em paz, sem distrações. Fora disto, quase sempre se cai na armadilha da microgestão.

* O agile continua a ser o caminho e, embora muitas organizações tenham começado a tornar-se mais ágeis, ainda estão longe de o ser. Na minha opinião, o Scrum faz parte do problema e é o pior de todos os métodos ágeis. A sua força é certamente estar muito bem definido o que é preciso implementar para "fazer" Scrum, mas, como afirma o manifesto ágil, ser ágil significa valorizar "Indivíduos e interações em vez de processos e ferramentas".

* Não faça "projetos" de todo. Em vez disso, tudo é um "aperfeiçoamento" ou um "defeito", decomposto no menor bloco possível de ser implementado. Estes podem ter temas (epics), etiquetas e dependências. Defina prioridades em consulta com o negócio, mas não planeie com mais do que alguns meses de antecedência.

* O SAFe incorpora diretamente a avaliação e a melhoria do processo *e* reconhece que o ponto de partida adequado do processo é diferente para organizações e tarefas diferentes, e mesmo dentro do seu enquadramento não dita o processo de equipa a baixo nível, embora descreva que combinações de processos são comuns; assim, parece ser, tanto quanto um processo de partida pré-fabricado pode ser, uma implementação concreta bastante robusta dos valores do Manifesto Ágil.

* Gosto da abordagem do WhatsApp. Contratar pessoas inteligentes. Se for encontrado um erro, investigá-lo e corrigi-lo logo ali. Ter um backlog com 0 erros. Pegada de software mínima: não pôr na stack software de que não precisa. Sem equipa de QA, sem waterfall, sem kanbans, sem scrums. Muitas implementações pequenas e simples.

* Opto por uma abordagem do tipo Kanban, complementada por uma ferramenta que seja mais do que o Trello. O Clubhouse é o meu favorito pessoal. Além disso, uma tendência/mentalidade que devia ter vingado (mas ainda não vingou) é http://asyncmanifesto.org/ . Em geral, é indispensável se qualquer percentagem da sua equipa de desenvolvimento trabalhar remotamente.

* Para um cliente empresarial como um banco, ou para um ambiente misto de hardware e software, pode ver-se Kanban/Agile em pequenas subequipas, mas o projeto propriamente dito será gerido segundo o Prince2. O Prince2 é bastante flexível quanto a deixar gerir cada tarefa como se quiser; só não espere poder remodelar os requisitos em andamento sem ter de justificar como isso afeta o "business case".

* Comecei a praticar Getting Things Done (GTD) e tenho achado ótimo até agora. Recomendo que adquira os dois livros de David Allen. Leva um fim de semana a percorrê-los como deve ser e mais alguns dias a mudar de abordagem.

* Kanban. Bem feito, permite ao product owner ou gestor reorganizar as prioridades dinamicamente, desde que não estejam em curso, mostra onde os problemas de recursos ou de processo estão a causar um estrangulamento e tem menos cerimónia. ... O Kanban é definitivamente muito melhor do que o Scrum. ... Um dos passos do processo Kanban, antes de o software ir para Produção, é o UAT. Se o limite de WIP do UAT ultrapassar um limiar definido, é altura de fazer uma demonstração e incomodar as pessoas que têm de dar a aprovação final.

* Agile e Scrum (com A/S maiúsculos) esbateram-se em agile e scrum (com a/s minúsculos). O "Único Processo Verdadeiro e Sagrado" esbateu-se num conjunto de processos que a organização vai iterando. O processo deve adaptar-se à equipa/organização. A equipa/organização não deve adaptar-se ao processo. Pessoalmente, tive boa sorte com uma mistura de kanban, com estimativa em várias partes e simulações de Monte Carlo para projetar datas de conclusão. Até agora tem funcionado bem, gerindo a mudança e conseguindo, ao mesmo tempo, prever os prazos de conclusão.

*  Veja os OKRs para ligar o planeamento a mais longo prazo às entregas a mais curto prazo: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Para grandes esforços, sempre subscrevi o "definir em waterfall, construir em agile". Se não se trabalhar a fundo, logo no início, todas as vias possíveis que as partes interessadas querem explorar num produto final, e não se as listar e validar por completo antes de escrever a primeira linha de código, então a parte "agile" deve ser simplesmente mudar de rumo quanto a qual dessas coisas é considerada mais crítica para entregar um produto mínimo viável, consoante o ponto em que se está no esforço global.

* Para projetos como serviço (como consultoria), use kanban, mas incorpore epics e sprints, em que os epics são comunicados ao cliente apenas como "fases" e os sprints são internos à equipa de desenvolvimento. O seu Gestor de Projeto (PM) também deve ser capaz de fazer pelo menos alguma definição de soluções. Os melhores projetos em que trabalhei foram aqueles em que o PM era também o Arquiteto de Soluções (SA). Cada projeto tem um líder técnico (TL). Este é o braço direito e pessoa de referência do PM/SA. O TL trata do desenho e da implementação da visão do SA. Gere também a delegação de tarefas na equipa de desenvolvimento e funciona como o seu ponto de escalonamento. O TL tem de ser capaz de se apresentar perante o cliente e explicar o jargão técnico de uma forma que o cliente compreenda. Já vi o que descrevi acima funcionar muito bem em consultoria para projetos com orçamentos na ordem dos 2 a 3 milhões de dólares.

* As perguntas importantes são: tem equipas distribuídas ou equipas no mesmo local? Qual a maturidade dos membros da equipa, os anos de experiência em TI, a experiência de trabalharem juntos? Quais são os atuais desafios de colaboração e comunicação entre os membros da equipa, dentro das equipas e entre equipas e a gestão? Se dedicar tempo a analisar estas questões, tem boas hipóteses de sucesso.
