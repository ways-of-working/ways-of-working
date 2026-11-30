# As leis não escritas da engenharia na Stedi

Este documento reúne os pilares da cultura de engenharia da Stedi. Como resultado de seguir o framework, o desenvolvimento de produto pode, às vezes, parar completamente. O trabalho em si pode ser tedioso e frustrante. O progresso pode levar muitas vezes o tempo que levaria com outros métodos.

Esse impacto é de curto prazo, imaterial e, em última análise, irrelevante. O framework está alinhado com as nossas ambições de longo prazo; nada é mais importante do que manter um padrão elevado nessas dimensões.

Essa é a diferença entre princípios e preferências: princípios são o que você faz independentemente do custo – todo o resto é apenas uma preferência.

### Principais premissas

* Minimizar o trabalho operacional repetitivo de longo prazo.

* Eliminar o desperdício.

### Práticas

As práticas a seguir representam a expectativa mínima de todas as equipes:

* Segurança é o trabalho zero.

  * Nada é mais importante do que proteger os nossos sistemas.

* Priorizar o plantão (on-call).

  * Implementar alertas e alarmes completos e pragmáticos.

  * A linha de base esperada para alertas e alarmes é zero.

  * Priorizar o trabalho para mitigar as causas dos chamados acima de tudo, exceto segurança.

* Definir toda a infraestrutura como código.

  * Definir toda a infraestrutura de produção como código, dos pipelines de build e deploy aos painéis operacionais.

  * Automatizar as atualizações de dependências e os deploys em produção.

  * Manter todas as dependências atualizadas em todos os repositórios não arquivados.

  * As dependências podem ser atualizadas individualmente ou em lote, em tempo real ou com algum atraso (por segurança ou conveniência), mas o processo deve ser automatizado.

* Investigar métricas de serviço, tempos de build e custos de infraestrutura.

  * Revisar métricas de serviço, tempos de build e custos de infraestrutura (tanto por requisição quanto o gasto total).

  * O objetivo não é minimizar rigorosamente essas métricas por meio de investimento ilimitado com retornos decrescentes, mas sim trazer à tona falhas de configuração ou de implementação que causam desperdício desnecessário.

* Antecipar a dor.

  * Quando o futuro de um serviço está assegurado (isto é, quando ele chega ou logo chegará à disponibilidade geral, a GA), antecipar os problemas técnicos que ficam mais difíceis com o tempo (por exemplo, mudanças incompatíveis com versões anteriores; grandes deficiências de arquitetura).

### Práticas para as práticas

"Melhor esforço" é ineficaz – se "melhor esforço" bastasse, tudo já estaria em vigor!

Em vez disso, implemente mecanismos de melhoria contínua – em geral: controles preventivos e/ou detectivos sempre que possível, com um processo de análise de causa raiz para quaisquer exceções.

## Seleção de componentes

Na luta contra a entropia, usamos o seguinte framework de priorização para os tipos de componentes:

* Primitivos gerenciados e "serverless".

  * Usar primitivos gerenciados e serverless (definidos como "preço baseado em uso, com pouco ou nenhum planejamento de capacidade necessário") sempre que possível, mesmo ao custo de funcionalidade.

  * Dentro dessas opções de serviços gerenciados, usar o primitivo de mais alto nível que atenda a um determinado caso de uso.

* Bibliotecas de código aberto e padrões abertos.

  * Onde não for possível encontrar um serviço gerenciado adequado, usar bibliotecas de código aberto e adotar padrões abertos sempre que possível.

* Nosso próprio código e formatos.

  * Quando todas as outras opções se esgotarem, construir nós mesmos.

### Framework de seleção para origens de componentes

* Otimizar para um conjunto coeso de componentes, em vez de selecionar as melhores opções de cada categoria, mesmo quando existirem alternativas mais atraentes ou populares.

* Ao escolher um conjunto de componentes, investir em ecossistemas de crescimento composto contínuo, construídos por organizações de alta velocidade que estejam filosoficamente alinhadas com a Stedi. Os ecossistemas atuais incluem a AWS (infraestrutura) e o GitHub (controle de versão, build e deploy).

* Introduzir novos ecossistemas em uma fronteira clara (por exemplo, GitHub para controle de versão, build e deploy do código; AWS para executar o código), em vez de no meio de um sistema. Por exemplo, não usaríamos um banco de dados hospedado na PlanetScale em um backend que, de resto, é todo na AWS.

## Refatorações

Com frequência identificamos formas mais adequadas de construir algo (isto é, mais adequadas segundo o framework listado acima) depois de começarmos, ou depois de terminarmos. Por exemplo, podemos começar escrevendo nosso próprio código, apenas para depois perceber que o que escrevemos é parecido com alguma biblioteca de código aberto.

Quando a refatoração:

* ficará mais fácil com o tempo, esperaremos até que fique mais fácil.

* ficará mais difícil com o tempo, a faremos sem demora.

Em geral, o framework ao considerar uma refatoração é perguntar: se estivéssemos começando de novo hoje, sabendo tudo o que sabemos agora, construiríamos da nova forma que estamos considerando? Se sim, ficará mais fácil ou mais difícil com o tempo? Se você construiria da nova forma e isso ficará mais difícil com o tempo, faça agora.

Dito isso, migrações laterais em larga escala (lift-and-shift que resultam em uma experiência de cliente funcionalmente equivalente) são extremamente custosas. Tentamos evitá-las sempre que possível.


## Comunicação


### Discutindo trade-offs

Como todas as abordagens para construir software, a abordagem da Stedi traz muitos trade-offs – incluindo, mas certamente não se limitando a:

* Serviços gerenciados, bibliotecas de código aberto e padrões abertos costumam ter curvas de aprendizado íngremes e documentação ruim; costumam ser inflexíveis e carecer de funcionalidades.

* Serviços gerenciados são mais difíceis de testar, mais lentos para iterar e mais difíceis de diagnosticar; são caros e têm roadmaps imprevisíveis.

* Manter a infraestrutura como código é tedioso e doloroso.

* Atualizações automatizadas de dependências distraem e são propensas a erros.

Esses mesmos trade-offs vão aparecer repetidamente; enumerá-los a cada ocasião distrai e desmotiva. Em vez disso, concentre as discussões na mitigação. Por exemplo:

* "Dado que este serviço gerenciado será difícil de testar com testes unitários, vamos elaborar um plano para entregar com confiança."

* "Como o ciclo de feedback do deploy na nuvem é mais lento do que o do desenvolvimento local, devemos investir em ferramentas para acelerá-lo."

* "A documentação desta biblioteca da AWS é escassa e desatualizada, então vamos garantir que contribuamos de volta cedo e com frequência, antes de perdermos o contexto."

* "Este serviço da AWS não oferece suporte a este recurso de que vamos precisar mais adiante, então vamos marcar uma reunião com o PM da AWS para ver se ele está no roadmap deles antes de construí-lo nós mesmos."

### Discutindo obstáculos

A tecnologia evolui rapidamente. Todos os recursos e funcionalidades que usamos hoje já não existiram um dia; recursos e funcionalidades que não existem hoje podem existir amanhã. O mais importante: recursos e funcionalidades que você acha que não existem hoje podem já existir.

Ao encontrar um obstáculo ou um aparente beco sem saída – por exemplo, quando parece que determinado serviço gerenciado ou biblioteca não consegue fazer algo – faça uma distinção entre quando você determinou de forma definitiva que algo não é suportado e quando você esgotou as ideias que teve, mas não provou de forma definitiva que não é possível.

Em outras palavras: "ausência de evidência" não é "evidência de ausência". Determinações falsas de impossibilidade são extremamente custosas para nós, sobretudo porque a determinação falsa em um canto da Stedi se espalha por toda a Stedi.

Algo é definitivo quando você consegue fornecer um link para a documentação oficial confirmando que não é possível.

* Aceitável: "Uma Lambda não pode executar por mais de 15 minutos – veja a documentação: Function timeout – 900 seconds (15 minutes)."

* Inaceitável: "O X-ray não suporta traces entre contas [sem citação]."

Quando você tentou várias coisas, mas não conseguiu fazer funcionar, isso não é definitivo.

* Aceitável: "Não consegui restringir este recurso da AWS por meio de uma role com escopo por tenant. Aqui está o que tentei..."

* Inaceitável: "O acesso IAM com escopo por tenant não vai funcionar para isso."

Se você tentou várias coisas e não conseguiu fazer algo funcionar, publique em algum lugar: "Não consegui fazer isto funcionar e estou ficando sem ideias/tempo. Aqui está o que tentei..." A forma mais rápida de perder credibilidade aqui é proclamar de modo falso e autoritário que algo não é possível sem ter feito o trabalho para sustentar isso.

Por outro lado, se você vir algo declarado como impossível sem a documentação que o sustente, peça a documentação. Se você vir isso acontecer e deixar de pedir o trabalho que o comprove, você baixou o nosso padrão de rigor técnico.

### Comunicação escrita

O nosso padrão de "Escreva as coisas importantes" não significa "registrar ações já realizadas".

A função mais importante da escrita é ser uma ferramenta para pensar. Daí decorre que a escrita deve quase sempre preceder a ação, especialmente no desenvolvimento de software.

Paul Graham explicou isso muito bem em um ensaio do qual extraí as passagens abaixo:

"Escrever sobre algo, mesmo algo que você conhece bem, geralmente mostra que você não o conhecia tão bem quanto pensava. Colocar ideias em palavras é um teste severo.

Quando você publica algo, a convenção é que o que você escreveu era o que você pensava antes de escrever. Essas eram as suas ideias, e agora você as expressou. Mas você sabe que isso não é verdade.

Não é apenas ter de comprometer as suas ideias com palavras específicas que torna a escrita tão exigente. O verdadeiro teste é ler o que você escreveu. Você precisa fingir ser um leitor neutro que nada sabe do que está na sua cabeça, apenas o que você escreveu.

Pode haver pessoas cujos pensamentos são tão perfeitamente formados que fluem direto para as palavras. Mas nunca conheci ninguém capaz disso, e se eu conhecesse alguém que dissesse que consegue, pareceria evidência das limitações dessa pessoa, e não da sua capacidade. De fato, isso é um clichê dos filmes: o sujeito que afirma ter um plano para fazer algo difícil e que, quando questionado mais a fundo, bate na cabeça e diz "Está tudo aqui". Todos que assistem ao filme sabem o que isso significa. No melhor dos casos, o plano é vago e incompleto. Muito provavelmente há alguma falha não descoberta que o invalida por completo.

Em domínios definidos com precisão, é possível formar ideias completas na cabeça. As pessoas podem jogar xadrez de cabeça, por exemplo. E matemáticos conseguem fazer certa quantidade de matemática de cabeça, embora não pareçam ter certeza de uma demonstração acima de certo tamanho até escrevê-la. Mas isso só parece possível com ideias que você consegue expressar em uma linguagem formal.

A razão pela qual passei tanto tempo estabelecendo este ponto bastante óbvio é que ele leva a outro que muitas pessoas considerarão chocante. Se escrever suas ideias sempre as torna mais precisas e mais completas, então ninguém que não tenha escrito sobre um assunto tem ideias plenamente formadas sobre ele. E quem nunca escreve não tem ideias plenamente formadas sobre nada não trivial.

Parece a eles que têm, especialmente se não têm o hábito de examinar criticamente o próprio pensamento. As ideias podem parecer completas. Só quando você tenta pô-las em palavras é que descobre que não são. Então, se você nunca submete as suas ideias a esse teste, não só nunca terá ideias plenamente formadas, como também nunca perceberá isso.

Pôr ideias em palavras certamente não é garantia de que estarão certas. Longe disso. Mas, embora não seja uma condição suficiente, é uma condição necessária."

Escrever um documento não é um gesto superficial, e pedir a alguém um documento sobre algo não é uma punição nem um mecanismo de controle. Escrever um documento é uma forma de:

* trazer à tona requisitos e premissas, e

* promover clareza de raciocínio a partir desses requisitos e premissas.

Sem essa etapa, o nosso software tem poucas esperanças de entregar os resultados que queremos no longo prazo.

Observe que um documento não precisa necessariamente tomar a forma de prosa – em alguns casos, o formato certo para um documento pode ser uma especificação de API proposta, com listas de marcadores de restrições, princípios ou requisitos. O objetivo de um documento é concretizar o seu pensamento e compartilhá-lo com os outros.

Como pensamento final, nem todos aqui precisam escrever documentos. Algumas pessoas só querem executar, e há bastante espaço para isso também – mas, se você só quer executar, estará executando o plano, a arquitetura ou a implementação descritos no documento de outra pessoa. O nosso domínio é complexo demais, e as nossas ambições são grandes demais, para construir software de qualquer jeito.
