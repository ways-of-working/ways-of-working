# O contribuidor pragmático de código aberto

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Trecho selecionado e editado para dar foco.

Conteúdo:

* Passo 0: Converse com o jurídico
* Passo 1: Conheça o terreno
* Passo 2: Conquiste o apoio dos mantenedores
* Passo 3: Faça o trabalho
* Passo 4: Faça o outro trabalho
* Passo 5: Linha de chegada
* Passo 6: Finalize

Às vezes tenho a impressão de que programadores assalariados evitam corrigir ou estender código aberto por alguma combinação do seguinte:

* Não acham que isso faça parte do trabalho deles.

* O empregador não acha que isso faça parte do trabalho deles e/ou não tem a infraestrutura jurídica e a disposição necessárias.

* Já se frustraram no passado com pedidos de patch rejeitados ou ignorados.

* Preocupam-se com o tempo que todo o processo exige.

Essas são barreiras compreensíveis, e eu gostaria de derrubá-las. De forma mais ampla, tenho dois objetivos com este guia.

Primeiro, espero incentivar o cultivo do conhecimento compartilhado que o software de código aberto representa. Principalmente se você trabalha em ambientes de grande escala ou adota cedo tecnologias novas e promissoras, você tem uma ótima oportunidade de identificar problemas e pontos de melhoria que podem beneficiar todo mundo.

Segundo, pretendo oferecer um manual de como fazer esse tipo de trabalho com sucesso e definir expectativas sobre o que você pode esperar e o que será esperado de você. Contribuí com muitos projetos ao longo dos anos, geralmente seguindo o padrão de identificar um código que resolve 95% do meu problema e devolver os 5% de diferença. Também trabalhei de forma mais extensa em uma única comunidade de código aberto, o OpenStack, onde contribuições públicas e coordenação distribuída são o padrão.


## Passo 0: Converse com o jurídico

**Antes de qualquer outra coisa, obtenha a aprovação do seu departamento jurídico.** Mesmo que você esteja contribuindo com um projeto que não tem Contrato de Licença de Contribuidor (CLA), você tem o dever de garantir que não está adicionando risco à sua empresa ou a você mesmo. Idealmente, essa conversa resulta na aprovação para assinar CLAs já revisados; CLAs corporativos (CCLA), quando o projeto os aceita, permitem que novos membros da sua equipe obtenham licenças por conta própria e são muito mais preparados para o futuro do que CLAs individuais atrelados a um único funcionário.

Isso pode ser uma batalha difícil, mas, na minha experiência, é principalmente uma batalha de tempo. Você pode precisar de paciência para conduzir todas as partes interessadas pelo argumento de negócio para contribuir de volta com o código aberto e por quaisquer riscos possíveis. Costumo recorrer ao seguinte argumento:

* Hoje usamos o sistema de código aberto X, que gera valor para o negócio por meio de capacidades e eficiência de custo, ou seja, normalmente é gratuito, “como em cerveja grátis”.

* No entanto, ele não atende a algum caso de uso novo do negócio sem modificações.

* O esforço de modificação é pequeno em comparação com o de contornar a limitação.

* Não precisamos expor código proprietário e não o faremos.

* Adaptar o código de forma privada (fork) traz um custo de manutenção de longo prazo e aumenta o risco. É provável que o X mude no futuro de um jeito que exija retrabalho significativo das nossas adaptações e, assim, nos impeça de fazer atualizações de segurança.

* Adaptar o código publicamente reduz esse risco e (principalmente se o X for conhecido no setor) pode até atrair novos talentos ao aumentar a visibilidade da empresa.

* Contribuir com o X é, portanto, do melhor interesse do negócio.

**Nunca vi esse argumento falhar quando há motivação suficiente.** Mas tenho certeza de que existem exceções. Uma coisa a lembrar: você não está defendendo que o trabalho seja de fato feito, nem estimando o tempo necessário ou o retorno sobre o investimento; você está defendendo a opção. Mesmo assim, esteja preparado para dar exemplos concretos do tipo de contribuição que você poderia fazer.

## Passo 1: Conheça o terreno

**Vejo desenvolvedores pularem este passo com frequência e irem direto para o envio de um patch.** Isso pode gerar frustração para você e para os mantenedores. Verificar rapidamente o processo de contribuição definido e se colocar no lugar dos mantenedores costuma evitar esses problemas.

**Qual é o processo de contribuição?** Você precisa assinar um CLA antes? Pull requests são bem-vindos no repositório? Você encontra exemplos de contribuições vindas de fora? Como os mantenedores responderam ao pedido de contribuição? Há algo que você possa aprender com isso?

**Quão ativos são os mantenedores?** Eles revisam patches diariamente ou de forma mais esporádica? Você nota algum padrão em como e quando eles respondem a perguntas? Existe um modelo de mantenedores compartilhado ou há um único dono? Se for compartilhado, quem parece ter sido o mais ativo recentemente?

**Quanto tempo isso vai levar, de forma realista?** Qual é a latência entre a abertura de um pull request e o merge? Quanto disso é espera pelo autor do patch e quanto é espera pelo feedback dos mantenedores? Quantos patches você acha que precisará fazer, e eles precisam ser feitos em sequência? Com isso, em geral dá para chegar a uma estimativa aproximada, mas eu também tenho uma regra prática: espere de duas semanas a um mês para a correção de um bug ser incorporada e de três meses a um ano para o trabalho em uma funcionalidade grande. Boa parte disso depende de quanta atenção você dedica ao processo.

## Passo 2: Conquiste o apoio dos mantenedores

**Para mudanças pequenas, normalmente você pode pular este passo.** Mas, se você pensa em fazer qualquer mudança significativa na base de código, investir tempo aqui tornará todo o processo muito mais tranquilo. Seu objetivo é identificar pelo menos um mantenedor que ajude a defender a sua mudança.

**Encontre os mantenedores onde eles estão.** Eles têm um canal no Slack para coordenar mudanças e compartilhar informações? Uma reunião quinzenal de grupo de interesse especial (SIG)? Uma lista de e-mails? Descubra qual é o método de comunicação preferido deles e então se apresente. Conte um pouco sobre quem você é, por que tem interesse em contribuir com o projeto e qual problema você está tentando resolver.

**Siga o processo formal de proposta.** Se o projeto usa um sistema de propostas (por exemplo, a Kubernetes Enhancement Proposal [KEP]), aprenda como enviar uma proposta. Você pode conversar com os mantenedores antes de fazer a proposta ou avisá-los depois de enviá-la. Ainda acho importante fazer uma “passagem de bastão calorosa”: entrar em contato pessoalmente com os mantenedores para dizer que você está aberto à discussão e leva a sério o processo de fazer uma contribuição significativa.

**Chegue a um acordo sobre o escopo e mantenha um registro.** Se, nas conversas com os mantenedores, vocês chegarem a um acordo sobre qual será o escopo da sua contribuição e, o que é importante, o que pode ser considerado fora do escopo, registre isso em algum lugar público. Isso pode ajudar a dar contexto a outros mantenedores que venham a revisar o trabalho mais adiante. Em geral, essa informação também deve constar em um documento de proposta, se esse processo existir, mas ainda assim é útil ter outros registros.

## Passo 3: Faça o trabalho

**Não tenha medo de fazer um fork.** Algumas pessoas se arrepiam com a palavra “fork”. Pessoalmente, quando trabalho em contribuições de código aberto, sempre faço um fork do projeto, aplico os patches nele e uso o fork internamente por um tempo. Você está fazendo uma troca entre velocidade de entrega (aproveitar seu patch imediatamente) e custo de manutenção (carregar seu fork através das atualizações); nos meus locais de trabalho, o primeiro geralmente vence o segundo, dependendo de com que frequência você espera incorporar mudanças do upstream. Fazer o fork internamente também permite testar suas mudanças em um ambiente real antes de enviar os patches ao upstream. Muitas vezes encontro bugs assim, ou corrijo suposições equivocadas sobre como algo funciona na prática.

**Trabalhe de trás para frente, a partir do resultado específico que você deseja.** Procure um mecanismo genérico que ajude a alcançar esse resultado (e talvez outros). Por exemplo, neste patch antigo do webpack, o que eu queria era uma forma de colocar o SHA de um commit do Git no nome dos arquivos gerados pelo webpack. Em vez de programar esse caso explicitamente, propus uma forma de permitir que plugins ofereçam suporte a novos marcadores de padrão de nome de arquivo. Isso me permitiu atender minha necessidade em um plugin separado e parece ter sido útil para outras pessoas ao longo dos anos.

**Adicione testes.** Se você encontrou um bug em algum código, provavelmente isso significa que não havia um teste bom o bastante para aquele comportamento. Adicione um teste que falhe sem o seu patch e passe com ele. Se você está adicionando uma funcionalidade nova, garanta uma boa cobertura. Os mantenedores serão, no fim das contas, os responsáveis pelos bugs no seu código, e o seu trabalho é reduzir esse peso o máximo possível. Às vezes não existe infraestrutura de testes adequada para expressar os testes de que você precisa. Nesse caso, procure os mantenedores para pedir a opinião deles sobre como proceder; muitas vezes eles aceitam menos cobertura de testes, pois estão trabalhando para encontrar uma solução genérica para testar aquele aspecto do código.

**Mantenha cada patch como uma única mudança atômica.** A definição de “mudança” aqui está aberta a interpretação. Se você trabalha bastante em um projeto de código aberto e está implementando uma funcionalidade grande que toca muitas áreas do código, provavelmente deve dividir cada parte da implementação em um patch único que mire um subconjunto da base de código. Isso funciona melhor se o contexto mais amplo do seu trabalho for conhecido e acompanhado formalmente; nem todo projeto tem essa infraestrutura. Gosto de manter meus patches com escopo restrito para minimizar a sobrecarga de contexto de quem revisa. Por exemplo, ao trabalhar em uma funcionalidade maior, primeiro identifiquei uma refatoração (bem grande) que tornaria a implementação da funcionalidade mais fácil. Enviei um patch para essa mudança e depois um patch para a implementação mínima da funcionalidade.

**Se a sua mudança atômica ainda for grande, divida-a em commits iterativos.** No último exemplo de patch, dividi o trabalho em vários commits para facilitar a revisão e deixar o raciocínio visível. Eu poderia ter dividido esses commits em pull requests separados, mas me pareceu que reduzia a carga cognitiva (para quem revisa) ter tudo em um único pull request ao qual se pudesse fazer referência e que pudesse ser iterado. Você sempre pode dividi-lo em pedidos separados depois, se os commits estiverem estruturados assim.

**Mantenha a refatoração no mínimo.** Você pode ficar tentado a “limpar” outras áreas do código que não têm relação específica com a sua mudança. Pode ser difícil, mas tente não ceder a esses impulsos. Qualquer refatoração desnecessária, especialmente quanto à legibilidade ou ao estilo do código, aumenta o trabalho do revisor e atrapalha a mensagem do que você realmente está tentando alcançar com o seu patch. Reduza a refatoração ao que for necessário para tornar a sua mudança possível. Depois, se quiser, você pode voltar e fazer a refatoração. Pedidos de patch também são uma boa oportunidade para perguntar aos mantenedores o que eles achariam de uma refatoração assim no futuro, o que lhe dá um apoio antecipado.

**Preserve a compatibilidade retroativa.** Projetos de código aberto são amplamente consumidos e você não tem como saber todas as formas pelas quais ele é usado hoje. Você provavelmente já se deu mal alguma vez com uma biblioteca que mudou o comportamento padrão ou a superfície da sua API sem aumentar a versão principal. Versões principais são passos grandes para uma base de código aberta e, se você atrelar sua mudança a uma versão com quebra de compatibilidade, a latência até que ela fique disponível aumentará drasticamente. Por isso, trabalhe para garantir que o que você fizer não quebre o comportamento existente.

## Passo 4: Faça o outro trabalho

**Escreva boa documentação.** Você deve escrever documentação para toda nova capacidade que adicionar ao projeto. Às vezes é preciso adicionar uma seção inteira de documentação! Acho que não preciso defender os benefícios da documentação, nem o quanto é frustrante quando ela é muito deficiente. Se essa tarefa é particularmente difícil para você, imagino que hoje os LLMs sejam bastante bons em escrever documentação e possam ser uma boa ferramenta para resumir como uma funcionalidade funciona em um formato mais fácil de consumir. Ainda não testei isso e continuo escrevendo toda a documentação à mão.

**Exemplos também são documentação.** Normalmente, a documentação técnica de código aberto é do tipo “referência técnica”. Porém, esse é apenas um tipo de documentação. Exemplos acrescentam um sabor mais de “como fazer”, e às vezes mostrar realmente é melhor do que explicar. Se você está adicionando mais uma funcionalidade ao código, deve fornecer alguns exemplos de como usá-la.

## Passo 5: Linha de chegada

**Procure os mantenedores de forma proativa.** Use os canais e as conexões que você estabeleceu no Passo 2, se for uma mudança maior. Os mantenedores podem querer discutir sua mudança formalmente como parte dos próprios processos, e avisá-los de que seu patch está pronto para revisão pode ajudá-los a definir como priorizá-lo. Para mudanças menores, normalmente não faço isso, pois acho um pouco chato chamar os mantenedores por algo de que eles já foram essencialmente notificados pelo próprio pedido de patch.

**Faça acompanhamentos periódicos, com educação, para aumentar a visibilidade.** Se estou tendo dificuldade para conseguir olhos em um pedido de patch, costumo esperar uma ou duas semanas e então chamar gentilmente alguns mantenedores, pedindo que deem uma olhada no patch ou digam se há mais alguma coisa que eu deva fazer. Se isso não funcionar da primeira vez, faço de novo em mais ou menos uma semana. Se passar cerca de um mês, começo a ser mais criativo e vejo se consigo contatá-los em outro canal social público apropriado. Seja sempre educado e nunca insistente; mesmo que você ache que está ajudando o projeto, você também está tomando o tempo e a atenção dos mantenedores.

**Assim que receber a atenção dos mantenedores, entre em ação.** Especialmente em pedidos maiores, se você receber uma primeira revisão do seu código, tente responder ao feedback em cerca de um dia. Isso mantém a conversa sobre o patch fresca para todos. O mantenedor acabou de gastar tempo construindo contexto sobre o seu trabalho ao revisar o código e, na minha experiência, eles apreciam o acompanhamento rápido dos comentários. Pode ser difícil equilibrar isso, dependendo dos seus próprios compromissos de trabalho. Procuro alinhar expectativas de que, quando um patch está nas etapas finais, eu deveria ter algum tempo de trabalho reservado como margem.

## Passo 6: Finalize

**Se você chegou até aqui, seu patch foi aceito!** Sempre dá uma ótima sensação (de alívio?) ver aquele merge concluído com sucesso. Isso nem sempre acontece: tenho alguns pull requests parados há anos, juntando um fio de tristes comentários “+1”. Para um contribuidor pragmático, isso não é tão grave, pois geralmente indica que o código evolui pouco e, portanto, não dá tanto trabalho manter o seu próprio fork.

**Agradeça aos mantenedores que revisaram seu código.** Ser mantenedor costuma ser uma tarefa ingrata, então acho que um agradecimento sincero faz muita diferença. Muitas vezes aprendo bastante com revisões de código feitas por mantenedores de código aberto e vejo isso como um presente. Você pode simplesmente deixar um agradecimento na conversa do patch ou entrar em contato diretamente, o que parecer mais apropriado dada a sua comunicação anterior com eles.

**Reduza o seu fator ônibus.** Você começou o trabalho em um conjunto maior de funcionalidades relacionadas? Se sim, garanta que os próximos passos do trabalho estejam claramente documentados em algum lugar. Muitas coisas podem acontecer. Você pode se envolver em outros compromissos de trabalho que tomem toda a sua atenção, pode ser demitido, a sua empresa pode parar de usar o software que você corrigiu. Ainda assim, alguém pode querer chegar depois para terminar o que você começou. Deveria ser possível fazer isso sem o seu envolvimento.

**Traga seus patches de volta para dentro da empresa.** Se você vinha trabalhando em um fork privado do código, trabalhe para trazer suas mudanças de volta para o seu fork. Talvez você até tenha tornado possível deixar de usar o seu fork por completo!
