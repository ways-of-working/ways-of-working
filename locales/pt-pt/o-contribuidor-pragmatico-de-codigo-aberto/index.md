# O contribuidor pragmático de código aberto

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Excerto e editado para maior foco.

Conteúdo:

* Passo 0: Falar com o departamento jurídico
* Passo 1: Perceber o terreno
* Passo 2: Obter o apoio dos responsáveis pela manutenção
* Passo 3: Fazer o trabalho
* Passo 4: Fazer o outro trabalho
* Passo 5: Reta final
* Passo 6: Concluir

Por vezes tenho a sensação de que os programadores assalariados evitam corrigir ou estender código aberto devido a alguma combinação dos seguintes fatores:

* Não consideram que faça parte do seu trabalho.

* A entidade patronal não considera que faça parte do trabalho deles e/ou não tem a infraestrutura jurídica nem a vontade necessárias.

* Já ficaram frustrados no passado com pedidos de alteração rejeitados ou ignorados.

* Preocupam-se com o tempo que todo o processo exige.

Estas são barreiras compreensíveis que gostaria de derrubar. De forma mais geral, tenho dois objetivos para este guia.

Primeiro, espero incentivar o cultivo do conhecimento partilhado que o software de código aberto representa. Especialmente se trabalha em ambientes de maior escala ou se adota cedo tecnologias novas e promissoras, tem uma excelente oportunidade de detetar problemas e áreas de melhoria que podem beneficiar todos.

Segundo, pretendo fornecer um manual sobre como fazer este tipo de trabalho com sucesso e definir expectativas sobre o que pode esperar e o que será esperado de si. Fiz contribuições para muitos projetos ao longo dos anos, geralmente seguindo um padrão: identificar código que resolve 95% do meu problema e devolver à comunidade os 5% de diferença. Trabalhei também de forma mais extensa numa única comunidade de código aberto, a OpenStack, onde as contribuições públicas e a coordenação distribuída são a norma.


## Passo 0: Falar com o departamento jurídico

**Antes de fazer qualquer outra coisa, obtenha a aprovação do seu departamento jurídico.** Mesmo que contribua para um projeto que não tenha um Contrato de Licença de Contribuidor (CLA), tem o dever de garantir que não está a acrescentar risco à sua empresa nem a si próprio. Idealmente, esta conversa resulta na aprovação para assinar quaisquer CLA analisados; os CLA de empresa (CCLA), se o projeto os suportar, podem permitir o licenciamento autónomo para novos membros da sua equipa e são muito mais duradouros do que os CLA individuais associados a um único colaborador.

Pode ser uma batalha difícil, mas, na minha experiência, é sobretudo uma batalha de tempo. Pode ser preciso alguma paciência para explicar a todas as partes interessadas a justificação empresarial para contribuir de volta para o código aberto, e os possíveis riscos. Costumo recorrer ao seguinte argumento:

* Atualmente usamos o sistema de código aberto X, que dá valor ao negócio através das suas capacidades e da sua eficiência de custos, ou seja, é normalmente gratuito — “as in beer”.

* No entanto, não consegue lidar com um novo caso de uso do negócio sem modificações.

* O esforço de modificação é pequeno em comparação com contornar a limitação.

* Não precisamos de expor código proprietário e não o faremos.

* Adaptar o código em privado (fork) introduz um encargo de manutenção a longo prazo e acrescenta risco. É provável que o X venha a ser alterado no futuro de uma forma que exija um retrabalho significativo das nossas adaptações e, assim, nos impeça de efetuar atualizações de segurança.

* Adaptar o código publicamente reduz este risco e (especialmente se o X for bem conhecido no setor) pode até servir para atrair novos talentos, ao aumentar a visibilidade da empresa.

* Contribuir para o X é, assim, do melhor interesse do negócio.

**Nunca vi este argumento falhar, havendo motivação suficiente.** Mas tenho a certeza de que existem exceções. Convém lembrar que não está a argumentar a favor de realizar o trabalho, nem de estimar o esforço ou o retorno do investimento; está a defender a opção. Deve, no entanto, estar preparado para dar exemplos concretos do tipo de contribuições que poderá fazer.

## Passo 1: Perceber o terreno

**Vejo muitas vezes programadores a saltar este passo e a submeter logo uma alteração.** Isto pode causar frustração tanto a si como aos responsáveis pela manutenção. Verificar rapidamente qualquer processo de contribuição definido e colocar-se no lugar dos responsáveis pela manutenção costuma evitar estes problemas.

**Qual é o processo de contribuição?** Precisa de assinar primeiro um CLA? São bem-vindos pull requests no repositório? Consegue encontrar exemplos de contribuições vindas de fora? Como responderam os responsáveis pela manutenção ao pedido de contribuição? Há algo que possa aprender com isso?

**Quão ativos são os responsáveis pela manutenção?** Revêem alterações diariamente, ou parece mais esporádico? Consegue notar padrões na forma e no momento em que respondem a questões? Existe um modelo de manutenção partilhada ou um único responsável? Se for partilhado, quem parece ser a pessoa mais ativa recentemente?

**Quanto tempo vai realisticamente demorar?** Qual é a latência entre o momento em que um pull request é aberto e o momento em que é integrado? Quanto desse tempo é de espera pelo autor da alteração e quanto é de espera pelo feedback dos responsáveis pela manutenção? Quantas alterações acha que terá de fazer, e têm de ser feitas em série? Com isto, normalmente consegue-se uma estimativa aproximada, mas tenho também uma heurística: conte com duas semanas a um mês para a integração de uma correção de erro, e três meses a um ano para trabalho de funcionalidades de maior dimensão. Muito disto depende da atenção que dedica ao acompanhamento do processo.

## Passo 2: Obter o apoio dos responsáveis pela manutenção

**Para pequenas alterações, normalmente pode saltar este passo.** Mas se pensa fazer alterações significativas à base de código, investir tempo aqui tornará todo o processo muito mais suave. O seu objetivo é identificar pelo menos um responsável pela manutenção que ajude a defender a sua alteração.

**Encontre os responsáveis pela manutenção onde eles estão.** Têm um canal de Slack que usam para coordenar alterações e partilhar informação? Uma reunião quinzenal de um grupo de interesse especial (SIG)? Uma lista de correio? Descubra qual é o método de comunicação preferido deles e depois apresente-se. Diga um pouco sobre quem é e porque está interessado em contribuir para o projeto, e que problema está a tentar resolver.

**Siga o processo formal de propostas.** Se o projeto usa um sistema de propostas (por exemplo, o Kubernetes Enhancement Proposal [KEP]), aprenda como submeter uma proposta. Pode falar com os responsáveis pela manutenção antes de fazer uma proposta, ou notificá-los depois de a ter submetido. Continuo a achar importante um “contacto caloroso”: contactar pessoalmente os responsáveis pela manutenção para lhes dizer que está aberto à discussão e que leva a sério o início do processo de uma contribuição significativa.

**Acorde o âmbito e mantenha um registo.** Se, nas conversas com os responsáveis pela manutenção, chegar a acordo sobre qual será o âmbito da sua contribuição e, importante, o que pode ser considerado fora do âmbito, certifique-se de que o regista por escrito num local público. Isto pode ser útil para dar contexto a outros responsáveis pela manutenção que venham a rever o trabalho mais tarde. Em geral, esta informação deve constar também de um documento de proposta, se esse processo existir, mas continua a ser útil ter outros registos.

## Passo 3: Fazer o trabalho

**Não tenha medo de fazer fork.** Algumas pessoas recuam perante a palavra “fork”. Pessoalmente, quando trabalho em contribuições de código aberto, faço sempre fork do projeto, faço as alterações aí e uso esse fork internamente durante algum tempo. Está a fazer uma escolha entre a rapidez de entrega (aproveitar a sua alteração de imediato) e o encargo de manutenção (manter o seu fork nas atualizações); nos meus locais de trabalho, o primeiro costuma prevalecer sobre o segundo, consoante a frequência com que espera incorporar alterações da origem. Fazer fork internamente permite também testar as suas alterações em condições reais antes de as submeter à origem. Muitas vezes encontro erros desta forma, ou consigo corrigir pressupostos errados sobre como algo funciona na prática.

**Trabalhe a partir do resultado específico que pretende.** Procure um mecanismo genérico que ajude a alcançar esse resultado (e talvez outros). Por exemplo, neste antigo patch do webpack, o que eu queria era uma forma de colocar o SHA de um commit do Git no nome dos ficheiros gerados pelo webpack. Em vez de programar este caso explicitamente, propus uma forma de permitir que os plugins suportassem novos marcadores de padrões de nomes de ficheiro. Isto permitiu-me tratar da minha necessidade num plugin separado, e parece ter sido útil a outras pessoas ao longo dos anos.

**Acrescente testes.** Se encontrou um erro em algum código, provavelmente significa que não existia um teste suficientemente bom para esse comportamento. Acrescente um teste que falhe sem a sua alteração e passe com ela. Se estiver a acrescentar funcionalidade nova, garanta uma boa cobertura. Os responsáveis pela manutenção serão, em última análise, quem responde pelos erros no seu código, e o seu trabalho é reduzir esse encargo o mais possível. Por vezes não existe infraestrutura de testes adequada para expressar os testes de que precisa. Nesse caso, contacte os responsáveis pela manutenção para pedir a opinião deles sobre como proceder; muitas vezes aceitam menos cobertura de testes, pois estão a trabalhar numa solução genérica para testar esse aspeto do código.

**Mantenha cada alteração como uma mudança atómica.** A definição de “mudança” aqui está sujeita a interpretação. Se trabalha extensivamente num projeto de código aberto e está a implementar uma funcionalidade grande que toca em muitas áreas do código, deve provavelmente dividir cada parte da implementação numa alteração única que incida sobre um subconjunto da base de código. Isto funciona melhor se o contexto mais amplo do seu trabalho for conhecido e acompanhado formalmente; nem todos os projetos têm esta infraestrutura. Gosto de manter as minhas alterações com âmbito reduzido, para minimizar a sobrecarga de contexto para quem revê. Por exemplo, ao trabalhar numa funcionalidade maior, identifiquei primeiro uma refatorização (bastante grande) que tornaria mais fácil implementar a funcionalidade. Submeti uma alteração para essa mudança e, depois, outra para a implementação mínima da funcionalidade.

**Se a sua mudança atómica continuar a ser grande, divida-a em commits iterativos.** No último exemplo, dividi-a em vários commits para facilitar a revisão e permitir ver o raciocínio. Poderia ter dividido esses commits em pull requests separados, mas pareceu-me que reduzia a carga cognitiva (de quem revê) ter tudo num único pull request ao qual se pudesse fazer referência e que se pudesse iterar. Pode sempre dividi-lo em pedidos separados mais tarde, se tiver os commits estruturados desta forma.

**Reduza a refatorização ao mínimo.** Pode sentir-se tentado a “limpar” outras áreas do código que não estão especificamente relacionadas com o seu código. Pode ser difícil, mas deve tentar não ceder a estes impulsos. Qualquer refatorização desnecessária, especialmente quando diz respeito à legibilidade ou ao estilo do código, aumenta o trabalho de quem revê e perturba a mensagem do que realmente pretende alcançar com a sua alteração. Reduza a refatorização apenas ao que é necessário para tornar a sua mudança possível. Mais tarde, pode voltar atrás e fazer a refatorização, se quiser. Os pedidos de alteração são também uma boa oportunidade para perguntar aos responsáveis pela manutenção o que pensariam de uma refatorização dessas no futuro, obtendo assim algum apoio antecipado.

**Preserve a retrocompatibilidade.** Os projetos de código aberto são amplamente utilizados e não é possível conhecer todas as formas como estão a ser usados hoje. Provavelmente já foi surpreendido, em algum momento, por uma biblioteca que mudou o comportamento por omissão ou a sua superfície de API sem uma alteração de versão principal. As versões principais são grandes passos para uma base de código aberto e, se ligar a sua alteração a uma versão que quebra compatibilidade, aumentará drasticamente o tempo até ela estar disponível. Por isso, trabalhe para garantir que o que fizer não quebra o comportamento existente.

## Passo 4: Fazer o outro trabalho

**Escreva boa documentação.** Deve escrever documentação para quaisquer novas capacidades que acrescente ao projeto. Por vezes é preciso acrescentar uma secção de documentação inteiramente nova! Não creio que seja necessário argumentar a favor dos benefícios da documentação, nem o quão frustrante pode ser quando a documentação é seriamente deficiente. Se esta tarefa lhe for particularmente difícil, calculo que os LLM sejam hoje bastante bons a escrever documentação e possam ser uma boa ferramenta para resumir como funciona uma funcionalidade num formato mais fácil de consumir. Ainda não experimentei isto e continuo a escrever toda a documentação à mão.

**Os exemplos também são documentação.** Normalmente, a documentação técnica do código aberto é do tipo “referência técnica”. No entanto, esse é apenas um tipo de documentação. Os exemplos acrescentam um sabor mais de “como fazer” e, por vezes, mostrar é realmente melhor do que explicar. Se está a acrescentar uma funcionalidade ao código, deve fornecer alguns exemplos de como a utilizar.

## Passo 5: Reta final

**Contacte proativamente os responsáveis pela manutenção.** Use os canais e as ligações que estabeleceu no Passo 2, se se tratar de uma alteração maior. Os responsáveis pela manutenção podem querer discutir formalmente a sua alteração como parte dos seus próprios processos, e avisá-los de que a sua alteração está pronta para revisão pode ajudá-los a decidir como a priorizar. Para alterações menores, normalmente não o faço, pois acho um pouco incómodo estar a chamar os responsáveis pela manutenção por algo de que já foram essencialmente notificados através do próprio pedido de alteração.

**Volte a perguntar periodicamente, com delicadeza, para aumentar a visibilidade.** Se estou com dificuldade em conseguir que alguém olhe para um pedido de alteração, costumo esperar uma ou duas semanas e depois contacto amavelmente alguns responsáveis pela manutenção, pedindo-lhes que deem uma vista de olhos à alteração, ou que me digam se há mais alguma coisa que deva fazer. Se isso não resultar à primeira, repito passada mais ou menos outra semana. Se passar cerca de um mês, começo a ser mais criativo e vejo se consigo contactá-los por outro canal social público adequado. Seja sempre cortês e nunca insistente; mesmo que pense que está a ajudar o projeto, também está a ocupar o tempo e a atenção dos responsáveis pela manutenção.

**Assim que obtiver a atenção dos responsáveis pela manutenção, passe à ação.** Especialmente em pedidos maiores, se obtiver uma primeira revisão do seu código, tente responder ao feedback num dia ou pouco mais. Isto mantém a conversa sobre a alteração bem presente para todos. O responsável pela manutenção acabou de gastar tempo a construir contexto sobre o seu trabalho ao rever o seu código e, na minha experiência, valoriza uma resposta rápida aos comentários. Pode ser difícil de equilibrar, consoante os seus próprios compromissos profissionais. Procuro definir expectativas de que, quando uma alteração está nas fases finais, devo ter algum tempo de trabalho reservado como margem.

## Passo 6: Concluir

**Se chegou aqui, a sua alteração foi aceite!** Há sempre uma sensação ótima (de alívio?) quando se vê a integração concluída com sucesso. Nem sempre acontece — tenho alguns pull requests parados há anos, a acumular um fio de tristes comentários “+1”. Como contribuidor pragmático, isto não é um grande problema, pois normalmente indica que o código tem uma baixa taxa de evolução e, por isso, não dá muito trabalho manter o seu próprio fork.

**Agradeça aos responsáveis pela manutenção que reviram o seu código.** Ser responsável pela manutenção é muitas vezes uma tarefa ingrata, por isso considero que um agradecimento sincero vale muito. Aprendo frequentemente muito com as revisões de código feitas por responsáveis pela manutenção de código aberto, e encaro isso como uma dádiva. Pode simplesmente deixar um agradecimento na conversa da alteração, ou contactá-los diretamente, consoante o que parecer mais adequado face à comunicação anterior com eles.

**Reduza o seu fator de autocarro (bus factor).** Começou a trabalhar num conjunto mais longo de funcionalidades relacionadas? Se sim, certifique-se de que documenta claramente, nalgum lugar, quais são os próximos passos do trabalho. Muita coisa pode acontecer. Pode envolver-se noutros compromissos profissionais que lhe ocupem toda a atenção, pode ser despedido, a sua empresa pode deixar de usar por completo o software que alterou. Ainda assim, alguém pode querer vir mais tarde terminar o que começou. Deve ser possível fazê-lo sem o seu envolvimento.

**Traga as suas alterações de volta para dentro da empresa.** Se tem trabalhado num fork privado do código, trabalhe para trazer as suas alterações de volta para o seu fork. Talvez até tenha tornado possível deixar de usar o seu fork por completo!
