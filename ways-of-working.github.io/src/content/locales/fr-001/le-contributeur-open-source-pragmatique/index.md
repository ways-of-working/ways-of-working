# Le contributeur open source pragmatique

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Extraits, retravaillés pour aller à l'essentiel.

Sommaire :

* Étape 0 : parlez au service juridique
* Étape 1 : faites un état des lieux
* Étape 2 : obtenez l'adhésion des mainteneurs
* Étape 3 : faites le travail
* Étape 4 : faites l'autre travail
* Étape 5 : la ligne d'arrivée
* Étape 6 : bouclez la boucle

J'ai parfois l'impression que les programmeurs salariés hésitent à corriger ou à étendre du code open source, pour un mélange des raisons suivantes :

* Ils ne pensent pas que cela fasse partie de leur travail.

* Leur employeur ne pense pas que cela fasse partie de leur travail, et/ou n'a pas l'infrastructure juridique et la volonté nécessaires.

* Ils ont déjà été frustrés par des propositions de correctifs rejetées ou ignorées.

* Ils s'inquiètent du temps que demande l'ensemble du processus.

Ce sont des obstacles compréhensibles, que j'aimerais lever. Plus largement, ce guide a deux objectifs.

D'abord, j'espère encourager le développement du savoir partagé que représentent les logiciels open source. Surtout si vous travaillez dans des environnements à grande échelle ou si vous adoptez tôt de nouvelles technologies prometteuses, vous avez une excellente occasion de repérer des problèmes et des axes d'amélioration qui peuvent profiter à tous.

Ensuite, je veux fournir une méthode pour mener à bien ce genre de travail, et préciser à quoi vous pouvez vous attendre et ce que l'on attendra de vous. J'ai contribué à de nombreux projets au fil des années, généralement selon le même schéma : trouver du code qui résout 95 % de mon problème et contribuer en retour les 5 % qui manquent. J'ai aussi travaillé plus en profondeur dans une seule communauté open source, OpenStack, où les contributions publiques et la coordination distribuée sont la norme.


## Étape 0 : parlez au service juridique

**Avant toute chose, obtenez l'accord de votre service juridique.** Même si vous contribuez à un projet qui n'a pas d'accord de licence de contributeur (Contributor License Agreement, CLA), vous avez le devoir de vous assurer que vous ne faites pas courir de risque à votre entreprise ou à vous-même. Idéalement, cette conversation aboutit à l'autorisation de signer les CLA examinés ; les CLA d'entreprise (CCLA), si le projet les prend en charge, permettent aux nouveaux membres de votre équipe d'obtenir eux-mêmes leur licence, et résistent bien mieux au temps que les CLA individuels liés à un seul employé.

Cela peut être un peu laborieux, mais d'après mon expérience, c'est surtout une affaire de temps. Il vous faudra peut-être un peu de patience pour présenter à toutes les parties prenantes l'intérêt économique de contribuer à l'open source, et les risques éventuels. Je m'appuie généralement sur l'argument suivant :

* Nous utilisons actuellement le système open source X, et il apporte de la valeur à l'entreprise par ses capacités et sa rentabilité : il est généralement gratuit, « comme une bière gratuite ».

* Pourtant, il ne peut pas répondre à un nouveau besoin métier sans modification.

* L'effort de modification est faible comparé à celui de contourner la contrainte.

* Nous n'avons pas besoin d'exposer de code propriétaire, et nous ne le ferons pas.

* Adapter le code en privé (fork) crée une charge de maintenance à long terme et ajoute du risque. Il est probable que X évolue à l'avenir d'une façon qui demandera de reprendre en profondeur nos adaptations, ce qui nous empêchera d'appliquer les mises à jour de sécurité.

* Adapter le code publiquement réduit ce risque et (surtout si X est bien connu dans le secteur) peut même aider à attirer de nouveaux talents en augmentant la visibilité de l'entreprise.

* Contribuer à X est donc dans l'intérêt de l'entreprise.

**Je n'ai jamais vu cet argument échouer quand la motivation est suffisante.** Mais je suis sûr qu'il existe des exceptions. Gardez à l'esprit que vous ne plaidez pas pour faire réellement le travail, ni pour estimer le temps nécessaire ou le retour sur investissement ; vous plaidez pour avoir la possibilité de le faire. Vous devez cependant être prêt à donner des exemples concrets du type de contributions que vous pourriez faire.

## Étape 1 : faites un état des lieux

**Je vois souvent des développeurs sauter cette étape et passer directement à l'envoi d'un correctif.** Cela peut être source de frustration, pour vous comme pour les mainteneurs. Vérifier rapidement le processus de contribution, s'il en existe un, et vous mettre à la place des mainteneurs évite souvent ces problèmes.

**Quel est le processus de contribution ?** Devez-vous d'abord signer un CLA ? Les pull requests sont-elles les bienvenues sur le dépôt ? Trouvez-vous des exemples de contributions venues de l'extérieur ? Comment les mainteneurs ont-ils répondu à la proposition de contribution ? Pouvez-vous en tirer des leçons ?

**À quel point les mainteneurs sont-ils actifs ?** Relisent-ils des correctifs tous les jours, ou cela semble-t-il plus sporadique ? Remarquez-vous des tendances dans la façon et le moment où ils répondent aux demandes ? La maintenance est-elle partagée ou y a-t-il un seul propriétaire ? Si elle est partagée, qui semble le plus actif récemment ?

**Combien de temps cela prendra-t-il, de façon réaliste ?** Quel est le délai entre l'ouverture d'une pull request et sa fusion ? Quelle part de ce délai correspond à l'attente de l'auteur du correctif, et quelle part à l'attente des retours des mainteneurs ? Combien de correctifs pensez-vous devoir faire, et doivent-ils être faits les uns après les autres ? À partir de là, vous pouvez généralement obtenir une estimation approximative, mais j'ai aussi une règle empirique : comptez de deux semaines à un mois pour qu'une correction de bug soit intégrée, et de trois mois à un an pour une fonctionnalité majeure. Cela dépend beaucoup de l'attention que vous consacrez au suivi du processus.

## Étape 2 : obtenez l'adhésion des mainteneurs

**Pour les petites modifications, vous pouvez généralement sauter cette étape.** Mais si vous envisagez des modifications importantes du code, investir du temps ici rendra l'ensemble du processus beaucoup plus fluide. Votre objectif est de trouver au moins un mainteneur qui aidera à porter votre modification.

**Allez à la rencontre des mainteneurs là où ils sont.** Ont-ils un canal Slack qu'ils utilisent pour coordonner les modifications et partager des informations ? Une réunion bimensuelle de groupe d'intérêt (SIG) ? Une liste de diffusion ? Déterminez leur moyen de communication préféré, puis présentez-vous. Donnez quelques éléments sur qui vous êtes, pourquoi vous voulez contribuer au projet et quel problème vous essayez de résoudre.

**Suivez le processus formel de proposition.** Si le projet utilise un système de propositions (par ex. les Kubernetes Enhancement Proposals [KEP]), renseignez-vous sur la façon d'en soumettre une. Vous pouvez soit parler aux mainteneurs avant de faire une proposition, soit les prévenir après l'avoir soumise. Je pense quand même qu'une « passation chaleureuse » est importante ici : contactez réellement les mainteneurs en personne pour leur faire savoir que vous êtes ouvert à la discussion et que vous vous lancez sérieusement dans une contribution importante.

**Mettez-vous d'accord sur le périmètre et gardez une trace écrite.** Si, dans vos conversations avec les mainteneurs, vous vous accordez sur le périmètre de votre contribution et, surtout, sur ce qui peut être considéré comme hors périmètre, veillez à l'écrire quelque part publiquement. Cela peut aider à donner du contexte aux autres mainteneurs qui relèveront peut-être le travail plus tard. En général, ces informations doivent aussi figurer dans un document de proposition, si ce processus existe, mais il reste utile d'en avoir d'autres traces.

## Étape 3 : faites le travail

**N'ayez pas peur de faire un fork.** Certaines personnes ont un mouvement de recul devant le mot « fork ». Personnellement, quand je travaille sur des contributions open source, je fais toujours un fork du projet, j'y développe les correctifs et j'utilise le fork en interne pendant un certain temps. Vous faites un compromis entre la rapidité de livraison (profiter immédiatement de votre correctif) et la charge de maintenance (faire suivre votre fork lors des mises à jour) ; dans les entreprises où j'ai travaillé, la première l'emporte généralement sur la seconde, selon la fréquence à laquelle vous comptez récupérer les modifications en amont. Faire un fork en interne vous permet aussi d'éprouver vos modifications dans un environnement réel avant de soumettre les correctifs en amont. Je trouve souvent des bugs de cette façon, ou je peux corriger des hypothèses erronées sur le fonctionnement réel de quelque chose.

**Partez du résultat précis que vous voulez obtenir.** Cherchez un mécanisme générique qui aide à obtenir ce résultat (et peut-être d'autres). Par exemple, dans cet ancien correctif pour webpack, je voulais un moyen d'inclure le SHA d'un commit Git dans le nom des fichiers construits par webpack. Plutôt que de coder ce cas explicitement, j'ai proposé un moyen de permettre aux plugins de prendre en charge de nouveaux marqueurs dans les modèles de noms de fichiers. Cela m'a permis de répondre à mes besoins dans un plugin séparé, et cela semble avoir été utile à d'autres au fil des années.

**Ajoutez des tests.** Si vous avez trouvé un bug dans du code, cela veut probablement dire qu'il n'y avait pas de test assez bon pour ce comportement. Ajoutez un test qui échoue sans votre correctif et réussit avec. Si vous ajoutez une nouvelle fonctionnalité, assurez-vous d'avoir une bonne couverture. Ce sont les mainteneurs qui seront finalement responsables des bugs de votre code, et votre travail est de réduire cette charge autant que possible. Il arrive qu'il n'existe pas d'infrastructure de test adaptée pour exprimer les tests dont vous avez besoin. Dans ce cas, demandez aux mainteneurs leur avis sur la marche à suivre ; souvent, ils accepteront une couverture de tests moindre pendant qu'ils cherchent une solution générique pour tester cet aspect du code.

**Limitez chaque correctif à une seule modification atomique.** La définition de « modification » est ici sujette à interprétation. Si vous travaillez beaucoup dans un projet open source et que vous mettez en œuvre une grosse fonctionnalité qui touche de nombreuses parties du code, vous devriez probablement découper chaque élément de la mise en œuvre en un correctif qui vise une partie du code. Cela fonctionne mieux si le contexte général de votre travail est connu et suivi formellement ; tous les projets n'ont pas cette infrastructure. J'aime limiter la portée de mes correctifs pour réduire au minimum le contexte que le relecteur doit assimiler. Par exemple, en travaillant sur une fonctionnalité plus importante, j'ai d'abord identifié une refactorisation (assez grosse) qui faciliterait la mise en œuvre de la fonctionnalité. J'ai soumis un correctif pour cette modification, puis un correctif pour la mise en œuvre minimale de la fonctionnalité.

**Si votre modification atomique reste grosse, découpez-la en commits successifs.** Dans le dernier exemple de correctif, je l'ai découpé en plusieurs commits pour le rendre plus facile à relire et pour montrer le cheminement de ma réflexion. J'aurais pu découper ces commits en pull requests séparées, mais il m'a semblé que cela réduisait la charge cognitive (des relecteurs) d'avoir tout dans une seule pull request à laquelle on pouvait se référer et sur laquelle on pouvait itérer. Vous pouvez toujours la découper en demandes séparées plus tard si vos commits sont structurés ainsi.

**Limitez la refactorisation au minimum.** Vous serez peut-être tenté de « nettoyer » d'autres parties du code qui ne sont pas directement liées à votre code. C'est parfois difficile, mais essayez de ne pas céder à ces envies. Toute refactorisation inutile, surtout quand elle concerne la lisibilité ou le style du code, alourdit le travail du relecteur et brouille le message de ce que vous essayez réellement d'accomplir avec votre correctif. Limitez la refactorisation à ce qui est nécessaire pour rendre votre modification possible. Plus tard, vous pourrez revenir faire la refactorisation si vous le souhaitez. Les propositions de correctifs sont aussi une bonne occasion de demander aux mainteneurs ce qu'ils penseraient d'une telle refactorisation à l'avenir, ce qui vous permet d'obtenir leur adhésion tôt.

**Préservez la rétrocompatibilité.** Les projets open source sont très largement utilisés, et vous ne pouvez pas connaître toutes les façons dont ils sont utilisés aujourd'hui. Vous avez probablement déjà été échaudé par une bibliothèque qui changeait son comportement par défaut ou son API sans changer de version majeure. Les versions majeures sont de grandes étapes pour un code open source, et si vous liez votre modification à une version qui casse la compatibilité, cela augmentera considérablement le délai avant que votre modification soit disponible. Veillez donc à ce que ce que vous faites ne casse pas le comportement existant.

## Étape 4 : faites l'autre travail

**Rédigez une bonne documentation.** Vous devez documenter toute nouvelle capacité que vous ajoutez au projet. Parfois, il faut ajouter une section entièrement nouvelle à la documentation ! Je ne pense pas avoir besoin de défendre les avantages de la documentation, ni de rappeler à quel point il est frustrant qu'elle fasse cruellement défaut. Si c'est une tâche particulièrement difficile pour vous, je suppose que les LLM sont probablement assez bons pour rédiger de la documentation aujourd'hui, et pourraient être un bon outil pour résumer le fonctionnement d'une fonctionnalité dans un format plus digeste. Je ne l'ai pas encore essayé moi-même, et j'écris toujours toute la documentation à la main.

**Les exemples sont aussi de la documentation.** En général, la documentation technique du code open source est du type « référence technique ». Mais ce n'est qu'un type de documentation parmi d'autres. Les exemples apportent un côté plus « mode d'emploi », et parfois, montrer vaut vraiment mieux qu'expliquer. Si vous ajoutez une fonctionnalité au code, vous devez fournir quelques exemples d'utilisation.

## Étape 5 : la ligne d'arrivée

**Contactez les mainteneurs de façon proactive.** Utilisez les canaux et les liens que vous avez établis à l'étape 2 s'il s'agit d'une modification importante. Les mainteneurs voudront peut-être discuter formellement de votre modification dans le cadre de leurs propres processus, et les prévenir que votre correctif est prêt à être relu peut les aider à le prioriser. Pour les petites modifications, je ne le fais généralement pas, car je trouve un peu agaçant de relancer les mainteneurs pour quelque chose dont ils ont déjà été informés par la proposition de correctif elle-même.

**Relancez poliment de temps en temps pour gagner en visibilité.** Si j'ai du mal à faire regarder une proposition de correctif, j'attends généralement une semaine ou deux, puis je relance gentiment quelques mainteneurs pour leur demander de bien vouloir jeter un œil au correctif, ou s'il y a autre chose que je devrais faire. Si cela ne marche pas la première fois, je recommence une semaine plus tard environ. Si un mois environ s'écoule, je commence à être plus inventif et je vois si je peux les joindre sur un autre canal social public approprié. Soyez toujours poli, et surtout jamais insistant ; même si vous pensez aider le projet, vous prenez aussi du temps et de l'attention aux mainteneurs.

**Dès que les mainteneurs s'intéressent à vous, passez à l'action.** Surtout pour les demandes importantes, si vous recevez une première relecture de votre code, essayez de répondre aux retours en un jour environ. Cela garde la discussion sur le correctif bien vivante pour tout le monde. Le mainteneur vient de passer du temps à se construire un contexte sur votre travail en relisant votre code, et d'après mon expérience, il apprécie un suivi rapide des commentaires. Cela peut être difficile à concilier avec vos propres engagements professionnels. J'essaie de prévoir que, quand un correctif est dans sa phase finale, je garde du temps de travail en réserve.

## Étape 6 : bouclez la boucle

**Si vous êtes arrivé jusqu'ici, votre correctif a été accepté !** C'est toujours un sentiment formidable (de soulagement ?) de voir la fusion se terminer avec succès. Cela n'arrive pas toujours : j'ai des pull requests en attente depuis des années, qui recueillent au compte-gouttes de tristes commentaires « +1 ». Pour un contributeur pragmatique, ce n'est pas bien grave, car cela indique généralement que le code évolue peu, et qu'il n'est donc pas trop lourd de maintenir votre propre fork.

**Remerciez les mainteneurs qui ont relu votre code.** Être mainteneur est souvent une tâche ingrate, et je trouve qu'un remerciement sincère va loin. J'apprends souvent beaucoup des revues de code avec des mainteneurs open source, et je considère cela comme un cadeau. Vous pouvez simplement laisser un remerciement dans la discussion de votre correctif, ou les contacter directement, selon ce qui semble le plus approprié au vu de vos échanges passés.

**Réduisez votre facteur d'autobus.** Avez-vous commencé à travailler sur un ensemble plus long de fonctionnalités liées ? Si oui, veillez à documenter clairement quelque part les prochaines étapes du travail. Beaucoup de choses peuvent arriver. Vous pourriez être pris par d'autres engagements professionnels qui accaparent toute votre attention, vous pourriez être licencié, votre entreprise pourrait cesser complètement d'utiliser le logiciel que vous avez corrigé. Malgré tout, quelqu'un voudra peut-être plus tard terminer ce que vous avez commencé. Cela doit être possible sans vous.

**Réintégrez vos correctifs en interne.** Si vous travailliez sur un fork privé du code, réintégrez vos modifications dans votre fork. Vous avez peut-être même rendu possible l'abandon complet de votre fork !
