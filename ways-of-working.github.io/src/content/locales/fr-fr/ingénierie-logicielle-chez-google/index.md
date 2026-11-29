# L'ingénierie logicielle chez Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Nous recensons et décrivons les principales pratiques d'ingénierie logicielle de Google.

Le dépôt de sources :

* La majeure partie du code de Google est stockée dans un seul dépôt de code source unifié, accessible à tous les ingénieurs.

* Presque tout le développement se fait à la « tête » du dépôt, pas sur des branches.

* Des systèmes automatisés exécutent fréquemment les tests.

* Les arborescences de code ont des propriétaires, et toute modification du code de l'arborescence doit être approuvée par un propriétaire.

Le système de build :

* Chaque étape de build doit être « hermétique » : elle ne dépend que de ses entrées déclarées.

* Chaque étape de build est déterministe, donc les résultats peuvent être mis en cache « dans le cloud », et les rebuilds sont rapides.

* Chaque sous-arborescence peut avoir des vérifications avant soumission (presubmit).

La revue de code :

* Google a construit d'excellents outils web de revue de code.

* Toutes les modifications du dépôt de code source principal DOIVENT être revues par au moins un autre ingénieur.

* Les discussions de revue de code de chaque projet sont automatiquement copiées vers une liste de diffusion du projet.

* Il existe une section « expérimentale » du dépôt où les exigences habituelles de revue de code ne s'appliquent pas.

* Les ingénieurs sont encouragés à garder chaque modification petite.

* Les changements plus importants sont de préférence découpés en modifications plus petites qui peuvent facilement être revues d'un seul coup.

Les tests :

* Les tests unitaires sont fortement encouragés et largement pratiqués.

* Les tests d'intégration et les tests de non-régression sont aussi largement pratiqués.

* Les vérifications avant soumission peuvent être imposées automatiquement dans le cadre du processus de revue de code et de commit.

* Les tests de charge avant déploiement sont aussi de rigueur chez Google.

* Google dispose d'outils automatisés pour mesurer la couverture de tests.

Le suivi des bugs :

* Nous suivons les bugs, les demandes de fonctionnalités, les problèmes clients et les processus (comme les mises en production ou les efforts de nettoyage).
