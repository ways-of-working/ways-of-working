# Práticas de gerenciamento de projetos - por participantes do Hacker News

https://news.ycombinator.com/item?id=16377523

Resumos de comentários:

* Já passei por cascata, ágil, scrum, "ágil", "scrum", kanban e listas de tarefas. Ainda assim, não consigo apontar um único estilo de gerenciamento de projetos como solução mágica. No entanto, cheguei à conclusão de que as seguintes condições aumentam a probabilidade de sucesso: equipes pequenas formadas por pessoas assustadoramente inteligentes e responsáveis, que recebem um objetivo bem articulado (não uma solução) e são deixadas em paz, sem distrações. Fora disso, quase sempre se cai na armadilha da microgestão.

* Ágil ainda é o caminho, e embora muitas organizações tenham começado a ficar mais ágeis, ainda estão longe de ser ágeis. Na minha opinião, o Scrum é parte do problema e o pior de todos os métodos ágeis. Sua força é, certamente, que está muito bem definido o que você precisa implementar para "fazer" Scrum, mas, como diz o manifesto ágil, ser ágil significa valorizar "Indivíduos e interações mais que processos e ferramentas".

* Não faça "projetos" de forma alguma. Em vez disso, tudo é um "aprimoramento" ou um "defeito", dividido no menor pedaço implantável possível. Eles podem ter temas (épicos), rótulos e dependências. Priorize em consulta com o negócio, mas não planeje com mais de poucos meses de antecedência.

* O SAFe tanto incorpora diretamente a avaliação e a melhoria de processos *quanto* reconhece que o ponto de partida de processo apropriado difere entre organizações e tarefas e, mesmo dentro do seu framework, não dita o processo de baixo nível da equipe, embora descreva quais combinações de processos são comuns. Por isso parece ser, tanto quanto um processo inicial pronto pode ser, uma implementação concreta bastante robusta dos valores do Manifesto Ágil.

* Gosto da abordagem do WhatsApp. Contrate pessoas inteligentes. Se um bug for encontrado, investigue e corrija na hora. Tenha um backlog com 0 bugs. Pegada mínima de software: não coloque na sua stack software de que você não precisa. Sem equipe de QA, sem cascata, sem kanbans, sem scrums. Muitos deploys pequenos e simples.

* Eu uso uma abordagem parecida com Kanban, ampliada por uma ferramenta que vai além do Trello. O Clubhouse é o meu favorito pessoal. Além disso, uma tendência/mentalidade que deveria ter se imposto (mas ainda não) é http://asyncmanifesto.org/ . Em geral, é indispensável se qualquer percentual da sua equipe de desenvolvimento trabalha remotamente.

* Para um cliente corporativo, como um banco, ou para um ambiente misto de hardware/software, você pode ver Kanban/Ágil em pequenas subequipes, mas o projeto em si será conduzido sob o Prince2. O Prince2 é bastante flexível ao deixar você executar tarefas individuais como quiser; só não espere poder remodelar os requisitos na hora sem ter de justificar como isso afeta o "caso de negócio".

* Comecei a praticar Getting Things Done (GTD) e achei ótimo até agora. Recomendo que você leia os dois livros de David Allen. Leva um fim de semana para percorrê-los direito e mais alguns dias para mudar de abordagem.

* Kanban. Bem feito, permite que o product owner ou gerente reorganize as prioridades dinamicamente enquanto elas não estiverem em andamento, mostra onde problemas de recursos ou de processo estão causando gargalo e não há tanta cerimônia. ... Kanban é definitivamente muito melhor que Scrum. ... Uma das etapas do processo Kanban, antes de o software ir para produção, é o UAT. Se o limite de WIP do UAT passar de um limite definido, é hora de fazer uma demonstração e cobrar as pessoas que precisam dar a aprovação final.

* Agile e Scrum (com A/S maiúsculos) se transformaram em agile e scrum (com a/s minúsculos). O "Único Processo Verdadeiro e Sagrado" se transformou em um conjunto de processos que a organização itera. O processo deve se adequar à equipe/organização. A equipe/organização não deve se adequar ao processo. Pessoalmente, tive boa sorte com uma mistura de kanban, com estimativa em várias partes e simulações de Monte Carlo para projetar datas de conclusão. Até agora funcionou bem, gerenciando mudanças e ainda sendo capaz de prever prazos de conclusão.

*  Conheça os OKRs para ligar o planejamento de longo prazo às entregas de curto prazo: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Para grandes iniciativas, sempre adotei o "defina em cascata, construa em ágil". Se você não se dedicar de verdade, logo no início, a todos os caminhos possíveis que as partes interessadas querem explorar em um produto final, e não os listar e validar por completo antes mesmo de a primeira linha de código ser escrita, então a parte "ágil" deve ser simplesmente mudar de direção sobre quais dessas coisas são consideradas mais críticas para entregar um produto mínimo viável, com base em onde você está no esforço como um todo.

* Para projetos como serviço (como consultoria), use kanban, mas incorpore épicos e sprints, em que os épicos são comunicados ao cliente apenas como "fases" e os sprints são internos à equipe de desenvolvimento. Seu gerente de projetos (PM) também deve ser capaz de fazer pelo menos algum trabalho de solução. Os melhores projetos em que trabalhei foram aqueles em que o PM também era o arquiteto de soluções (SA). Todo projeto recebe um líder técnico (TL). Ele é o braço direito, a pessoa de confiança do PM/SA. O TL cuida do design e da implementação da visão do SA. Também gerencia a delegação de tarefas à equipe de desenvolvimento e é o ponto de escalação dela. O TL precisa ser capaz de se apresentar diante do cliente e explicar o jargão técnico de uma forma que o cliente entenda. Já vi o modelo acima funcionar muito bem em consultoria para projetos na faixa de orçamento de US$ 2 a 3 milhões.

* Perguntas importantes são: você tem equipes distribuídas ou equipes no mesmo local? Qual a maturidade dos membros da equipe, os anos de experiência em TI, trabalhando juntos? Quais são os desafios atuais de colaboração e comunicação entre os membros da equipe, entre equipes, e entre equipes e a gerência? Se você dedicar tempo a analisar essas perguntas, terá boa chance de sucesso.
