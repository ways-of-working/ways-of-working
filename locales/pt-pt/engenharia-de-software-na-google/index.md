# Engenharia de software na Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Catalogamos e descrevemos as principais práticas de engenharia de software da Google.

O repositório de código-fonte:

* A maior parte do código da Google está armazenada num único repositório unificado de código-fonte e é acessível a todos os engenheiros.

* Quase todo o desenvolvimento ocorre no "head" do repositório, não em branches.

* Sistemas automatizados executam testes com frequência.

* As árvores de código têm responsáveis, e quaisquer alterações ao código numa árvore têm de ser aprovadas por um responsável.

O sistema de build:

* Cada passo de build tem de ser "hermético": depende apenas das suas entradas declaradas.

* Cada passo de build é determinístico, pelo que os resultados podem ser guardados em cache "na nuvem" e as reconstruções são rápidas.

* Cada subárvore pode ter verificações de pré-submissão.

Revisão de código:

* A Google construiu excelentes ferramentas de revisão de código baseadas na web.​

* Todas as alterações ao repositório principal de código-fonte TÊM de ser revistas por, pelo menos, outro engenheiro.

* As discussões de revisão de código de cada projeto são copiadas automaticamente para uma lista de correio do projeto.

* Existe uma secção "experimental" do repositório onde os requisitos normais de revisão de código não são aplicados.

* Os engenheiros são incentivados a manter cada alteração individual pequena.

* Os desafios maiores são, de preferência, divididos em alterações menores que possam ser facilmente revistas de uma só vez.

Testes:

* Os testes unitários são fortemente incentivados e amplamente praticados.

* Os testes de integração e os testes de regressão também são amplamente praticados.

* As verificações de pré-submissão podem ser aplicadas automaticamente como parte do processo de revisão de código e de commit.

* Os testes de carga antes da implementação também são de rigor na Google.

* A Google tem ferramentas automatizadas para medir a cobertura de testes.

Acompanhamento de bugs:

* Acompanhamos bugs, pedidos de funcionalidades, problemas de clientes e processos (como lançamentos ou esforços de limpeza).
