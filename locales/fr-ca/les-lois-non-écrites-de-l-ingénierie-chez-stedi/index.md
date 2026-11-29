# Les lois non écrites de l'ingénierie chez Stedi

Ce document rassemble les pierres angulaires de la culture d'ingénierie de Stedi. En
suivant ce cadre, le développement produit peut parfois s'arrêter
brutalement. Le travail lui-même peut être fastidieux et frustrant. Les progrès peuvent
prendre plusieurs fois le temps qu'ils prendraient avec d'autres méthodes.

Cet impact est de court terme, sans importance et, au bout du compte, hors de propos. Le cadre
est cohérent avec nos ambitions à long terme ; rien n'est plus important que de maintenir
un niveau d'exigence élevé sur toutes ces dimensions.

C'est la différence entre principes et préférences : les principes sont ce que
vous faites quel qu'en soit le coût ; tout le reste n'est qu'une préférence.

### Préceptes clés

* Réduire au minimum la pénibilité opérationnelle à long terme.

* Éliminer le gaspillage.

### Pratiques

Les pratiques suivantes représentent le strict minimum attendu de toutes les équipes :

* La sécurité est la tâche zéro.

  * Rien n'est plus important que de sécuriser nos systèmes.

* Donnez la priorité à l'astreinte.

  * Mettez en place des alertes et des alarmes complètes et pragmatiques.

  * Le niveau de référence des alertes et des alarmes doit être zéro.

  * Donnez la priorité au travail qui supprime les causes des appels d'astreinte avant tout le reste, sauf
    la sécurité.

* Définissez toute l'infrastructure sous forme de code.

  * Définissez toute l'infrastructure de production sous forme de code, des pipelines de build et de
    déploiement jusqu'aux tableaux de bord opérationnels.

  * Automatisez les mises à jour des dépendances et les déploiements en production.

  * Gardez toutes les dépendances à jour dans tous les dépôts non archivés.

  * Les dépendances peuvent être mises à jour individuellement ou par lots, en temps réel ou
    avec un certain délai (pour des raisons de sécurité ou de commodité), mais le processus doit être
    automatisé.

* Examinez les métriques des services, les temps de build et les coûts d'infrastructure.

  * Passez en revue les métriques des services, les temps de build et les coûts d'infrastructure (à la fois
    par requête et en dépense totale).

  * Le but n'est pas de réduire strictement ces métriques par un investissement illimité
    aux rendements décroissants, mais plutôt de faire apparaître les défauts de configuration
    ou de mise en œuvre qui causent un gaspillage inutile.

* Avancez la douleur.

  * Quand l'avenir d'un service est assuré (c'est-à-dire quand il atteint ou atteindra bientôt
    la disponibilité générale, GA), traitez en avance les problèmes techniques qui s'aggravent avec le temps (par ex.
    les changements incompatibles avec les versions précédentes ; les lacunes architecturales majeures).

### Pratiques pour les pratiques

Le « faire de son mieux » est inefficace : si « faire de son mieux » suffisait, tout
serait déjà en place !

Mettez plutôt en place des mécanismes d'amélioration continue, en général :
des contrôles préventifs et/ou des contrôles de détection partout où c'est possible, avec un
processus d'analyse des causes profondes pour toute exception.

## Choix des composants

Dans la lutte contre l'entropie, nous utilisons le cadre de priorisation suivant pour
les types de composants :

* Les primitives gérées, « serverless ».

  * Utilisez des primitives gérées et serverless (définies comme « tarification à l'usage, avec peu ou pas
    de planification de capacité nécessaire ») partout où c'est possible, même au prix
    de fonctionnalités.

  * Parmi ces services gérés, utilisez la primitive du plus haut niveau qui
    convient à un cas d'usage donné.

* Les bibliothèques open source et les standards ouverts.

  * Quand aucun service géré adapté n'existe, utilisez des bibliothèques open source
    et adoptez des standards ouverts partout où c'est possible.

* Notre propre code et nos propres formats.

  * Quand toutes les autres options ont été épuisées, construisez-le nous-mêmes.

### Cadre de choix des sources de composants

* Privilégiez un ensemble cohérent de composants plutôt que de choisir le meilleur
  de chaque catégorie, même quand il existe des alternatives plus séduisantes ou plus populaires.

* Quand vous choisissez un ensemble de composants, investissez dans des écosystèmes
  qui se renforcent continuellement, construits par des organisations très rapides et philosophiquement
  alignées avec Stedi. Les écosystèmes actuels sont AWS (infrastructure) et GitHub
  (gestion des sources, build et déploiement).

* Introduisez les nouveaux écosystèmes à une frontière claire (par ex. GitHub pour la gestion des sources,
  le build et le déploiement du code ; AWS pour l'exécution du code), plutôt qu'au
  milieu d'un système. Par exemple, nous n'utiliserions pas une base de données hébergée chez
  PlanetScale dans un backend entièrement AWS par ailleurs.

## Refactorisations

Nous découvrons souvent des façons plus adaptées de construire quelque chose (c'est-à-dire plus
adaptées selon le cadre ci-dessus) après avoir commencé, ou après
avoir fini. Par exemple, nous pouvons commencer par écrire notre propre code, pour
nous rendre compte plus tard que ce que nous avons écrit ressemble plutôt à une bibliothèque open source.

Quand la refactorisation :

* deviendra plus facile avec le temps, nous attendrons qu'elle devienne plus facile.

* deviendra plus difficile avec le temps, nous la ferons sans tarder.

En général, le cadre pour envisager une refactorisation est de se demander : si nous
recommencions aujourd'hui en sachant tout ce que nous savons maintenant, le construirions-nous de cette nouvelle
façon que nous envisageons ? Si oui, cela deviendra-t-il plus facile ou plus difficile avec le temps ? Si
vous le construiriez de la nouvelle façon et que cela deviendra plus difficile avec le temps, faites-le maintenant.

Cela dit, les migrations latérales à grande échelle (des déplacements à l'identique qui aboutissent à
une expérience client fonctionnellement équivalente) sont extrêmement coûteuses. Nous essayons de
les éviter quand c'est possible.


## Communication


### Discuter des compromis

Comme toutes les approches de construction de logiciels, l'approche de Stedi comporte de nombreux
compromis, notamment, mais certainement pas seulement :

* Les services gérés, les bibliothèques open source et les standards ouverts ont souvent des courbes
  d'apprentissage raides et une documentation médiocre ; ils sont souvent rigides et manquent de
  fonctionnalités.

* Les services gérés sont plus difficiles à tester, plus lents à itérer et plus difficiles à
  diagnostiquer ; ils sont chers et leurs feuilles de route sont imprévisibles.

* Maintenir l'infrastructure sous forme de code est fastidieux et pénible.

* Les mises à jour automatiques des dépendances sont une source de distraction et d'erreurs.

Ces mêmes compromis reviendront encore et encore ; les énumérer à chaque
étape est distrayant et démoralisant. Concentrez plutôt les discussions sur
l'atténuation. Par exemple :

* « Étant donné que ce service géré sera difficile à tester unitairement, élaborons
  un plan pour pouvoir livrer en toute confiance. »

* « Comme la boucle de retour du déploiement dans le cloud est plus lente que le développement local, nous
  devrions investir dans des outils pour l'accélérer. »

* « La documentation de cette bibliothèque AWS est maigre et obsolète, alors veillons
  à contribuer en retour tôt et souvent avant de perdre le contexte. »

* « Ce service AWS ne prend pas en charge cette fonctionnalité dont nous aurons besoin plus tard, alors
  organisons une réunion avec le PM d'AWS pour voir si elle est sur leur feuille de route
  avant de la construire nous-mêmes. »

### Discuter des obstacles

La technologie évolue rapidement. Toutes les fonctionnalités que nous utilisons aujourd'hui n'ont pas
toujours existé ; des fonctionnalités qui n'existent pas aujourd'hui pourraient
exister demain. Plus important encore, des fonctionnalités dont vous pensez qu'elles n'existent pas aujourd'hui
existent peut-être déjà.

Quand vous rencontrez un obstacle ou une apparente impasse (par exemple, quand il semble
qu'un service géré ou une bibliothèque ne peut pas faire quelque chose), faites la
distinction entre le cas où vous avez établi de façon définitive que quelque chose n'est pas
pris en charge, et le cas où vous avez épuisé les idées qui vous sont venues sans avoir
prouvé de façon définitive que ce n'est pas possible.

Autrement dit : « l'absence de preuve » n'est pas « la preuve de l'absence ». Les fausses
conclusions d'impossibilité nous coûtent extrêmement cher, notamment
parce qu'une fausse conclusion dans un coin de Stedi se propage à tout Stedi.

Quelque chose est définitif quand vous pouvez fournir un lien vers la documentation source
qui confirme que ce n'est pas possible.

* Acceptable : « Une Lambda ne peut pas s'exécuter plus de 15 minutes ; voir la documentation :
  Function timeout - 900 seconds (15 minutes). »

* Inacceptable : « X-Ray ne prend pas en charge les traces entre comptes [aucune source]. »

Quand vous avez essayé un certain nombre de choses sans réussir à les faire fonctionner,
ce n'est pas définitif.

* Acceptable : « Je n'ai pas réussi à verrouiller cette ressource AWS avec un
  rôle limité au locataire. Voici ce que j'ai essayé... »

* Inacceptable : « L'accès IAM limité au locataire ne fonctionnera pas pour ça. »

Si vous avez essayé un certain nombre de choses sans réussir à faire fonctionner quelque chose,
publiez quelque part : « Je n'ai pas réussi à faire fonctionner ça, et je suis à court
d'idées ou de temps. Voici ce que j'ai essayé... » La façon la plus rapide de perdre sa crédibilité
ici est de proclamer faussement et avec autorité que quelque chose n'est pas possible
sans avoir fait le travail pour l'étayer.

À l'inverse, si vous voyez quelque chose déclaré impossible sans la
documentation à l'appui, demandez la documentation. Si vous voyez cela se produire
et ne demandez pas le travail qui l'étaye, vous avez abaissé notre niveau d'exigence en matière de
rigueur technique.

### Communication écrite

Notre principe « Mettez par écrit les choses importantes » ne signifie pas « consigner les actions
déjà réalisées ».

La fonction la plus importante de l'écriture est d'être un outil de réflexion. Il s'ensuit
que l'écriture doit presque toujours précéder l'action, en particulier dans le développement
logiciel.

Paul Graham l'a bien expliqué dans un essai dont j'ai extrait des passages
ci-dessous :

« Écrire sur quelque chose, même quelque chose que vous connaissez bien, vous montre généralement que
vous ne le connaissiez pas aussi bien que vous le pensiez. Mettre des idées en mots est une épreuve
sévère.

Une fois que vous publiez quelque chose, la convention veut que ce que vous avez écrit soit ce que
vous pensiez avant de l'écrire. C'étaient vos idées, et maintenant vous les avez exprimées.
Mais vous savez que ce n'est pas vrai.

Ce n'est pas seulement le fait de devoir fixer vos idées dans des mots précis qui rend l'écriture
si exigeante. La vraie épreuve, c'est de relire ce que vous avez écrit. Vous devez faire semblant
d'être un lecteur neutre qui ne sait rien de ce qu'il y a dans votre tête, seulement de ce que vous
avez écrit.

Il existe peut-être des gens dont les pensées sont si parfaitement formées qu'elles
coulent directement en mots. Mais je n'ai jamais connu personne capable de le faire, et si
je rencontrais quelqu'un qui disait en être capable, cela me semblerait révéler ses limites
plutôt que ses capacités. C'est d'ailleurs un cliché des films : le type qui prétend
avoir un plan pour faire une chose difficile et qui, quand on le questionne davantage,
se tapote la tempe et dit : "Tout est là-dedans." Tous ceux qui regardent le film savent
ce que cela signifie. Au mieux, le plan est vague et incomplet. Très probablement, il contient
un défaut non découvert qui l'invalide complètement.

Dans des domaines définis avec précision, il est possible de former des idées complètes dans sa tête.
Les gens peuvent jouer aux échecs de tête, par exemple. Et les mathématiciens peuvent faire
une certaine quantité de mathématiques de tête, même s'ils ne semblent pas sûrs d'une
démonstration au-delà d'une certaine longueur tant qu'ils ne l'ont pas écrite. Mais cela ne semble
possible qu'avec des idées que l'on peut exprimer dans un langage formel.

Si j'ai passé autant de temps à établir ce point assez évident, c'est qu'il
mène à un autre que beaucoup de gens trouveront choquant. Si mettre vos idées par écrit
les rend toujours plus précises et plus complètes, alors personne qui n'a pas écrit
sur un sujet n'a d'idées pleinement formées à son propos. Et quelqu'un qui n'écrit jamais n'a
d'idées pleinement formées sur rien de non trivial.

Ils ont l'impression du contraire, surtout s'ils n'ont pas l'habitude
d'examiner leur propre pensée de façon critique. Les idées peuvent sembler complètes. Ce n'est que quand
vous essayez de les mettre en mots que vous découvrez qu'elles ne le sont pas. Donc si vous ne
soumettez jamais vos idées à cette épreuve, non seulement vous n'aurez jamais d'idées pleinement formées,
mais vous ne vous en rendrez jamais compte.

Mettre des idées en mots ne garantit certainement pas qu'elles seront justes. Loin
de là. Mais si ce n'est pas une condition suffisante, c'est une condition nécessaire. »

Rédiger un document n'est pas un geste de pure forme, et demander à quelqu'un un document sur
un sujet n'est ni une punition ni un mécanisme de contrôle. Rédiger un document est une façon :

* de faire apparaître les exigences et les hypothèses, et

* de rendre clair le raisonnement qui découle de ces exigences et hypothèses.

Sans cette étape, notre logiciel a peu de chances de produire les résultats que nous
voulons à long terme.

Notez qu'un document ne prend pas forcément la forme d'un texte rédigé : dans certains
cas, le bon format pour un document peut être une proposition de spécification d'API accompagnée de listes à puces
de contraintes, de principes ou d'exigences. Le but d'un document est de concrétiser
votre réflexion et de la partager avec d'autres.

Pour finir, tout le monde n'est pas obligé de rédiger des documents ici. Certaines personnes veulent simplement
exécuter, et il y a aussi beaucoup de place pour cela ; mais si vous voulez simplement
exécuter, vous exécuterez le plan, l'architecture ou la mise en œuvre
décrits dans le document de quelqu'un d'autre. Notre domaine est trop complexe, et nos ambitions
sont trop grandes, pour construire des logiciels n'importe comment.
