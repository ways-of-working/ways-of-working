# Engenharia de software no Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Catalogamos e descrevemos as principais práticas de engenharia de software do Google.

O repositório de código-fonte:

* A maior parte do código do Google é armazenada em um único repositório unificado de código-fonte, acessível a todos os engenheiros.

* Quase todo o desenvolvimento acontece no "head" do repositório, não em branches.

* Sistemas automatizados executam testes com frequência.

* Árvores de código têm responsáveis, e qualquer mudança no código da árvore deve ser aprovada por um responsável.

O sistema de build:

* Cada etapa de build deve ser "hermética": depende apenas das entradas que declara.

* Cada etapa de build é determinística; assim, os resultados podem ser colocados em cache "na nuvem" e os rebuilds são rápidos.

* Cada subárvore pode ter verificações de pré-submissão.

Revisão de código:

* O Google construiu excelentes ferramentas de revisão de código baseadas na web.​

* Todas as mudanças no repositório principal de código-fonte DEVEM ser revisadas por pelo menos outro engenheiro.

* As discussões de revisão de código de cada projeto são copiadas automaticamente para a lista de e-mails do projeto.

* Existe uma seção "experimental" do repositório onde os requisitos normais de revisão de código não são exigidos.

* Os engenheiros são incentivados a manter cada mudança pequena.

* Desafios maiores são, de preferência, divididos em mudanças menores que possam ser facilmente revisadas de uma só vez.

Testes:

* Testes unitários são fortemente incentivados e amplamente praticados.

* Testes de integração e testes de regressão também são amplamente praticados.

* As verificações de pré-submissão podem ser aplicadas automaticamente como parte do processo de revisão de código e de commit.

* Testes de carga antes da implantação também são de praxe no Google.

* O Google possui ferramentas automatizadas para medir a cobertura de testes.

Rastreamento de bugs:

* Rastreamos bugs, solicitações de funcionalidades, problemas de clientes e processos (como releases ou esforços de limpeza).
