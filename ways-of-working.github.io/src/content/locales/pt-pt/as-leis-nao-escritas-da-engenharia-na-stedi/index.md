# As leis não escritas da engenharia na Stedi

Este documento reúne os pilares da cultura de engenharia da Stedi. Como resultado de seguir este enquadramento, o desenvolvimento de produto pode, por vezes, parar de forma abrupta. O próprio trabalho pode ser fastidioso e frustrante. O progresso pode demorar muitas vezes mais do que demoraria com outros métodos.

Este impacto é de curto prazo, imaterial e, em última análise, irrelevante. O enquadramento está alinhado com as nossas ambições de longo prazo; nada é mais importante do que manter um padrão elevado nestas dimensões.

Essa é a diferença entre princípios e preferências: os princípios são aquilo que se faz independentemente do custo – tudo o resto é apenas uma preferência.

### Princípios fundamentais

* Minimizar o trabalho operacional penoso a longo prazo.

* Eliminar o desperdício.

### Práticas

As práticas seguintes representam a expectativa mínima de todas as equipas:

* A segurança é o trabalho zero.

  * Nada é mais importante do que proteger os nossos sistemas.

* Dar prioridade ao serviço de prevenção (on-call).

  * Implementar alertas e alarmes rigorosos e pragmáticos.

  * A referência para alertas e alarmes é, por norma, zero.

  * Dar prioridade ao trabalho de mitigação das causas dos alertas acima de tudo o resto, exceto a segurança.

* Definir toda a infraestrutura como código.

  * Definir toda a infraestrutura de produção como código, desde os pipelines de compilação e implementação até aos painéis operacionais.

  * Automatizar as atualizações de dependências e as implementações em produção.

  * Manter todas as dependências atualizadas em todos os repositórios não arquivados.

  * As dependências podem ser atualizadas individualmente ou em lote, em tempo real ou com algum atraso (por segurança ou conveniência), mas o processo tem de ser automatizado.

* Investigar as métricas dos serviços, os tempos de compilação e os custos de infraestrutura.

  * Rever as métricas dos serviços, os tempos de compilação e os custos de infraestrutura (tanto por pedido como a despesa total).

  * O objetivo não é minimizar estritamente estas métricas através de um investimento ilimitado com retornos decrescentes, mas sim detetar falhas de configuração ou de implementação que estejam a causar desperdício desnecessário.

* Antecipar a dor.

  * Quando o futuro de um serviço está assegurado (isto é, quando atinge ou está prestes a atingir a disponibilidade geral, GA), antecipar os problemas técnicos que se tornam mais difíceis com o tempo (por exemplo, alterações incompatíveis com versões anteriores; grandes falhas de arquitetura).

### Práticas para as práticas

O "melhor esforço" é ineficaz – se o "melhor esforço" bastasse, tudo já estaria no lugar!

Em vez disso, implementar mecanismos de melhoria contínua – em geral: controlos preventivos e/ou controlos de deteção sempre que possível, com um processo de análise da causa raiz para quaisquer exceções.

## Seleção de componentes

Na luta contra a entropia, usamos o seguinte enquadramento de prioridades para os tipos de componentes:

* Primitivas geridas, "serverless".

  * Usar primitivas geridas e serverless (definidas como "preços baseados na utilização, com pouco ou nenhum planeamento de capacidade") sempre que possível, mesmo à custa de funcionalidades.

  * Dentro dessas opções de serviços geridos, usar a primitiva de mais alto nível que se adeque a um determinado caso de utilização.

* Bibliotecas de código aberto e normas abertas.

  * Quando não for possível encontrar um serviço gerido adequado, usar bibliotecas de código aberto e adotar normas abertas sempre que possível.

* O nosso próprio código e formatos.

  * Quando todas as outras opções estiverem esgotadas, construí-lo nós próprios.

### Enquadramento de seleção para as origens dos componentes

* Otimizar para um conjunto coeso de componentes, em vez de selecionar as melhores opções de cada categoria, mesmo quando existem alternativas mais apelativas ou populares.

* Ao escolher um conjunto de componentes, investir em ecossistemas de crescimento composto contínuo, construídos por organizações de elevada velocidade e filosoficamente alinhadas com a Stedi. Os ecossistemas atuais incluem a AWS (infraestrutura) e o GitHub (controlo de versões, compilação e implementação).

* Introduzir novos ecossistemas numa fronteira clara (por exemplo, o GitHub para controlo de versões, compilação e implementação do código; a AWS para executar o código), em vez de no meio de um sistema. Por exemplo, não usaríamos uma base de dados alojada na PlanetScale num backend que, de resto, fosse totalmente AWS.

## Refatorizações

Muitas vezes identificamos formas mais adequadas de construir algo (isto é, mais adequadas segundo o enquadramento acima) depois de termos começado, ou depois de termos terminado. Por exemplo, podemos começar por escrever o nosso próprio código, apenas para mais tarde percebermos que o que escrevemos é semelhante a alguma biblioteca de código aberto.

Quando a refatorização:

* se tornar mais fácil com o tempo, esperaremos até ficar mais fácil.

* se tornar mais difícil com o tempo, fá-la-emos sem demora.

Em geral, o enquadramento ao ponderar uma refatorização é perguntar: se começássemos hoje de novo, sabendo tudo o que sabemos agora, construiríamos desta nova forma que estamos a considerar? Se sim, ficará mais fácil ou mais difícil com o tempo? Se a construiria da nova forma e ficará mais difícil com o tempo, faça-o já.

Dito isto, as migrações laterais de grande escala (transposições que resultam numa experiência de cliente funcionalmente equivalente) são extremamente dispendiosas. Tentamos evitá-las sempre que possível.


## Comunicação


### Discutir compromissos

Como todas as abordagens à construção de software, a abordagem da Stedi acarreta muitos compromissos – incluindo, mas certamente não se limitando a:

* Os serviços geridos, as bibliotecas de código aberto e as normas abertas têm muitas vezes curvas de aprendizagem íngremes e documentação pobre; são frequentemente inflexíveis e carecem de funcionalidades.

* Os serviços geridos são mais difíceis de testar, mais lentos de iterar e mais difíceis de diagnosticar; são caros e têm roteiros imprevisíveis.

* Manter a infraestrutura como código é fastidioso e penoso.

* As atualizações automáticas de dependências são uma distração e propensas a erros.

Estes mesmos compromissos surgirão uma e outra vez; enumerá-los em cada ocasião é uma distração e desmoralizante. Em vez disso, concentre as discussões na mitigação. Por exemplo:

* "Dado que este serviço gerido será difícil de testar unitariamente, vamos definir um plano para podermos entregar com confiança."

* "Como o ciclo de feedback da implementação na nuvem é mais lento do que o desenvolvimento local, devemos investir em ferramentas para o acelerar."

* "A documentação desta biblioteca da AWS é escassa e desatualizada, por isso vamos garantir que contribuímos cedo e com frequência, antes de perdermos o contexto."

* "Este serviço da AWS não suporta uma funcionalidade que vamos querer mais à frente, por isso vamos agendar uma reunião com o PM da AWS para ver se consta do roteiro deles antes de a construirmos nós próprios."

### Discutir obstáculos

A tecnologia evolui rapidamente. Todas as funcionalidades que usamos hoje já não existiram num dado momento; as funcionalidades que hoje não existem podem existir amanhã. E, mais importante ainda, as funcionalidades que pensa que hoje não existem podem já existir.

Ao deparar-se com um obstáculo ou um aparente beco sem saída – por exemplo, quando parece que um determinado serviço gerido ou biblioteca não consegue fazer algo – distinga entre o momento em que determinou de forma definitiva que algo não é suportado e o momento em que esgotou as ideias que teve, mas não provou de forma definitiva que não é possível.

Por outras palavras: "A ausência de provas" não é "prova de ausência". As falsas conclusões de impossibilidade são extremamente dispendiosas para nós, em particular porque a falsa conclusão num canto da Stedi se espalha por toda a Stedi.

Algo é definitivo quando pode fornecer uma ligação para a documentação de origem que confirma que não é possível.

* Aceitável: "Uma Lambda não pode executar durante mais de 15 minutos – ver documentação: Function timeout – 900 seconds (15 minutes)."

* Inaceitável: "O X-ray não suporta traces entre contas [sem citação]."

Quando tentou várias coisas, mas não conseguiu fazê-lo funcionar, isso não é definitivo.

* Aceitável: "Não consegui restringir este recurso da AWS através de uma função (role) com âmbito de inquilino. Eis o que tentei..."

* Inaceitável: "O acesso IAM com âmbito de inquilino não vai funcionar para isto."

Se tentou várias coisas e não conseguiu fazer algo funcionar, publique em algum lado: "Não consegui fazer isto funcionar e estou a ficar sem ideias/tempo. Eis o que tentei..." A forma mais rápida de perder credibilidade aqui é proclamar, de forma falsa e autoritária, que algo não é possível sem ter feito o trabalho que o sustente.

Por outro lado, se vir algo declarado como impossível sem a documentação de apoio, peça a documentação. Se vir isto acontecer e não pedir o trabalho que o sustente, baixou o nosso padrão de rigor técnico.

### Comunicação escrita

O nosso padrão de "Escrever as coisas importantes" não significa "registar ações já realizadas".

A função mais importante da escrita é ser uma ferramenta para pensar. Daí decorre que a escrita deve quase sempre preceder a ação, particularmente no desenvolvimento de software.

Paul Graham explicou isto muito bem num ensaio, do qual retirei as passagens abaixo:

"Escrever sobre algo, mesmo sobre algo que conhecemos bem, costuma mostrar-nos que não o conhecíamos tão bem quanto pensávamos. Pôr ideias em palavras é um teste severo.

Depois de publicarmos algo, a convenção é que o que escrevemos era o que pensávamos antes de escrever. Estas eram as nossas ideias, e agora expressámo-las. Mas sabemos que isto não é verdade.

Não é apenas ter de comprometer as ideias com palavras específicas que torna a escrita tão exigente. O verdadeiro teste é ler o que escrevemos. Temos de fingir ser um leitor neutro que nada sabe do que está na nossa cabeça, apenas do que escrevemos.

Podem existir pessoas cujos pensamentos são tão perfeitamente formados que fluem diretamente para palavras. Mas nunca conheci ninguém capaz disso e, se conhecesse alguém que dissesse que era, pareceria uma prova das suas limitações e não da sua capacidade. Aliás, é um lugar-comum nos filmes: o tipo que afirma ter um plano para fazer algo difícil e que, quando é questionado mais a fundo, bate com o dedo na cabeça e diz "Está tudo aqui". Todos os que veem o filme sabem o que isso significa. No melhor dos casos, o plano é vago e incompleto. Muito provavelmente, há alguma falha por descobrir que o invalida por completo.

Em domínios definidos com precisão, é possível formar ideias completas na cabeça. As pessoas conseguem jogar xadrez de cabeça, por exemplo. E os matemáticos conseguem fazer alguma matemática de cabeça, embora não pareçam sentir-se seguros de uma demonstração acima de uma certa extensão até a escreverem. Mas isto só parece possível com ideias que se possam exprimir numa linguagem formal.

A razão pela qual passei tanto tempo a estabelecer este ponto bastante óbvio é que ele leva a outro que muitas pessoas acharão chocante. Se escrever as nossas ideias as torna sempre mais precisas e mais completas, então ninguém que não tenha escrito sobre um tema tem ideias totalmente formadas sobre ele. E quem nunca escreve não tem ideias totalmente formadas sobre nada que não seja trivial.

Parece-lhes que têm, especialmente se não tiverem o hábito de examinar criticamente o seu próprio pensamento. As ideias podem parecer completas. É só quando tentamos pô-las em palavras que descobrimos que não são. Assim, se nunca submetermos as nossas ideias a esse teste, não só nunca teremos ideias totalmente formadas, como nunca nos aperceberemos disso.

Pôr ideias em palavras não é certamente garantia de que estarão certas. Longe disso. Mas, embora não seja uma condição suficiente, é uma condição necessária."

Escrever um documento não é um gesto superficial, e pedir a alguém um documento sobre algo não é um castigo nem um mecanismo de controlo. Escrever um documento é uma forma de:

* trazer à superfície requisitos e pressupostos, e

* conduzir à clareza de raciocínio decorrente desses requisitos e pressupostos.

Sem este passo, o nosso software tem poucas esperanças de produzir os resultados que queremos a longo prazo.

Note que um documento não tem necessariamente de assumir a forma de prosa – nalguns casos, o formato certo para um documento pode ser uma proposta de especificação de API com listas de marcadores de restrições, princípios ou requisitos. O objetivo de um documento é concretizar o seu pensamento e partilhá-lo com os outros.

Como pensamento final, nem todos têm de escrever documentos aqui. Algumas pessoas querem apenas executar, e também há muito espaço para isso – mas, se quer apenas executar, estará a executar o plano, a arquitetura ou a implementação descritos no documento de outra pessoa. O nosso domínio é demasiado complexo e as nossas ambições demasiado grandes para construir software de qualquer maneira.
