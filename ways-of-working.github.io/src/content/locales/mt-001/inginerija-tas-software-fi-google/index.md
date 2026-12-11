# Inġinerija tas-Software fi Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Aħna nikkatalogaw u niddeskrivu l-prattiki ewlenin ta' Google fl-inġinerija tas-software.

Ir-Repożitorju tas-Sors:

* Il-biċċa l-kbira tal-kodiċi ta' Google tinżamm f'repożitorju wieħed unifikat tal-kodiċi sors, u huwa aċċessibbli għall-inġiniera kollha.

* Kważi l-iżvilupp kollu jseħħ fir-"ras" (head) tar-repożitorju, mhux fuq fergħat.

* Sistemi awtomatiċi jmexxu t-testijiet ta' spiss.

* Is-swar tal-kodiċi għandhom sidien, u kwalunkwe bidla fil-kodiċi fis-sħaħ trid tkun approvata minn sid.

Is-Sistema tal-Bini (Build):

* Il-passi individwali tal-bini għandhom ikunu "ermetiċi": jiddependu biss fuq l-inputs iddikjarati tagħhom.

* Il-passi individwali tal-bini huma deterministiċi, għalhekk ir-riżultati jistgħu jinżammu fil-cache "fil-cloud", u l-bini mill-ġdid huwa mgħaġġel.

* Kull sottoxaġra tista' jkollha verifiki ta' presubmit.

Reviżjoni tal-Kodiċi:

* Google bniet għodod eċċellenti tal-web għar-reviżjoni tal-kodiċi.

* Il-bidliet kollha fir-repożitorju prinċipali tal-kodiċi sors GĦANDHOM jiġu riveduti minn inġinier ieħor tal-inqas.

* Id-diskussjonijiet tar-reviżjoni tal-kodiċi għal kull proġett jiġu kkupjati awtomatikament f'lista tal-posta tal-proġett.

* Hemm sezzjoni "sperimentali" tar-repożitorju fejn ir-rekwiżiti normali tar-reviżjoni tal-kodiċi ma jiġux infurzati.

* L-inġiniera huma mħeġġa jżommu kull bidla individwali żgħira.

* Sfidi akbar preferibbilment jinqasmu f'bidliet iżgħar li jistgħu jiġu riveduti faċilment f'daqqa.

Ittestjar:

* It-testijiet tal-unitajiet huma mħeġġa bil-qawwa u mwettqa b'mod wiesa'.

* L-ittestjar tal-integrazzjoni u tar-regressjoni huma wkoll imwettqa b'mod wiesa'.

* Il-Verifiki ta' Presubmit jistgħu jiġu infurzati awtomatikament bħala parti mill-proċess tar-reviżjoni u tal-commit tal-kodiċi.

* L-ittestjar tat-tagħbija qabel ir-rilaxx huwa wkoll de rigueur fi Google.

* Google għandha għodod awtomatiċi biex tkejjel il-kopertura tat-testijiet.

Traċċar tal-bugs:

* Insegwu l-bugs, it-talbiet għal karatteristiċi, il-kwistjonijiet tal-klijenti, u l-proċessi (bħar-rilaxxi jew l-isforzi ta' tindif).
