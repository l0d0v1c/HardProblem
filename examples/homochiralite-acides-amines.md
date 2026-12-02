# Pourquoi les acides aminés sont-ils tous de même chiralité?

Exporté le 2026-12-02T16:30:37.397Z

## Tour 1 — question

Pourquoi les acides aminés sont-ils tous de même chiralité?

*Synthétiseur : `anthropic/claude-opus-5.5` · Panel : `anthropic/claude-opus-5.5`, `openai/gpt-5.6-sol`, `~google/gemini-pro-latest`, `x-ai/grok-4.7` · Web : oui · Sandbox : non · Coût : $2.8188*

### Réponses du panel

#### openai/gpt-5.6-sol

En réalité, les acides aminés ne sont **pas tous** de même chiralité :

- les protéines sont constituées presque exclusivement d’acides aminés de série **L** ;
- la **glycine** est achirale ;
- des acides aminés **D** existent notamment dans la paroi bactérienne et comme molécules de signalisation. ([pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6851308/?utm_source=openai))

### Pourquoi les protéines sont-elles homochirales ?

1. **Pour obtenir des structures régulières**  
   Une chaîne composée d’acides aminés ayant tous la même chiralité peut former de manière reproductible des hélices α, des feuillets β et une structure tridimensionnelle fonctionnelle. L’introduction aléatoire d’énantiomères D perturberait souvent cette géométrie et le repliement.

2. **Parce que la machinerie biologique est stéréospécifique**  
   Les enzymes, les aminoacyl-ARNt synthétases et le ribosome reconnaissent principalement les acides aminés L. Des mécanismes de contrôle éliminent même certains acides aminés D chargés par erreur sur les ARNt. Une fois ce système établi, changer de chiralité aurait exigé la transformation simultanée d’une grande partie de la machinerie cellulaire. ([pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC6851308/?utm_source=openai))

3. **Par verrouillage évolutif**  
   Au début de la vie, un léger déséquilibre en faveur d’un énantiomère aurait pu être amplifié par la cristallisation, des réactions autocatalytiques ou la sélection exercée par les premiers polymères autoreproducteurs. Dès qu’une lignée utilisant les acides aminés L est devenue dominante, toute sa biochimie a coévolué autour de ce choix.

### Pourquoi précisément L plutôt que D ?

Nous ne le savons pas avec certitude. Une vie entièrement fondée sur des acides aminés D aurait probablement été chimiquement possible, avec des protéines en miroir. Le choix initial de L pourrait avoir résulté :

- d’une fluctuation fortuite amplifiée par la sélection ;
- d’un petit excès énantiomérique produit par des processus physiques ou extraterrestres ;
- d’interactions avec des surfaces minérales, de la lumière polarisée ou les premiers ARN chiraux.

Aucune de ces hypothèses ne constitue encore une explication définitivement établie. L’homochiralité est vraisemblablement nécessaire à une biochimie structurée, mais le choix particulier de **L** demeure une question ouverte sur l’origine de la vie. ([pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC12403148/?utm_source=openai))

**Confiance : élevée** pour l’avantage structural et le verrouillage évolutif ; **faible à moyenne** concernant l’événement prébiotique ayant initialement sélectionné L.

<details><summary>Outils utilisés</summary>

- `web_search_call` — site:nature.com origin biological homochirality amino acids review L amino acids

</details>

Sources :
- [Chiral checkpoints during protein biosynthesis](https://pmc.ncbi.nlm.nih.gov/articles/PMC6851308/?utm_source=openai)
- [Life’s homochirality: Across a prebiotic network](https://pmc.ncbi.nlm.nih.gov/articles/PMC12403148/?utm_source=openai)

#### anthropic/claude-opus-5.5

**En bref :** il y a deux questions distinctes. Pourquoi une seule chiralité ? Là, on a une bonne explication : la biochimie a besoin de molécules toutes de la même main. Pourquoi la forme L plutôt que la forme D ? Personne ne le sait encore.

## 0. Quelques précisions d'abord (faits établis)
- Les acides aminés qui forment les protéines sont de forme **L**. La glycine fait exception : elle n'a pas de carbone asymétrique, donc pas de chiralité.
- « L » est une convention de dessin (projection de Fischer). Cela ne dit pas dans quel sens la molécule fait tourner la lumière. Dans l'autre système de notation (R/S), la L-cystéine est même classée R.
- Les formes **D** existent dans le vivant, mais elles sont rares et ne sont pas fabriquées par le ribosome. On en trouve dans la paroi des bactéries (D-alanine, D-glutamate), dans certains antibiotiques peptidiques, et dans le cerveau (la D-sérine y sert de signal chimique).

## 1. Pourquoi une seule chiralité ? (consensus solide, confiance élevée)
- **Repliement des protéines.** Les hélices α et les feuillets β ne tiennent que si tous les acides aminés ont la même chiralité. Un mélange aléatoire de L et de D donne des chaînes qui se replient mal et forment de mauvais sites actifs.
- **Reconnaissance moléculaire.** Les enzymes, les ARN de transfert (ARNt) et le ribosome distinguent les deux formes, un peu comme une main gauche ne rentre pas dans un gant droit. Un système où les deux formes coexisteraient serait plus coûteux et commettrait plus d'erreurs.
- **Inhibition croisée.** En 1984, Joyce et ses collègues ont montré que la copie chimique d'un brin d'ARN est bloquée si l'on ajoute le nucléotide de chiralité opposée. Un monde prébiotique mélangé (racémique) se « sabote » donc lui-même. Une seule chiralité était probablement nécessaire très tôt, voire avant la vie.
- **Verrouillage évolutif.** Une fois que le système L-protéines et D-sucres (ARN/ADN) est en place, en changer impliquerait de refaire toute la machinerie d'un coup. C'est un état figé.

## 2. Comment un léger déséquilibre devient-il total ? (démontré en laboratoire)
- **Modèle de Frank (1953).** Si une molécule catalyse sa propre formation et que les deux formes se neutralisent mutuellement, un déséquilibre infime s'amplifie de lui-même.
- **Réaction de Soai (1995).** C'est un exemple réel d'autocatalyse : partant d'un excès d'une forme de l'ordre de 10⁻⁵, elle aboutit à plus de 99 % de cette forme en quelques cycles.
- **Mûrissement de Viedma (2005).** En broyant en continu des cristaux dans une solution, on obtient des cristaux d'une seule chiralité.
- **Effets de solubilité.** Les travaux de Breslow et Blackmond sur le point eutectique montrent qu'en cristallisant, une solution peut s'enrichir fortement en une forme si elle en contient déjà un peu plus.
- **Couplage entre familles de molécules.** Certains L-acides aminés, comme la proline, favorisent la formation de D-sucres. Inversement, les ARN de forme D chargent préférentiellement des L-acides aminés (Tamura et Schimmel, 2004). Cela pourrait expliquer pourquoi on a précisément « L pour les protéines, D pour les sucres ».

Le problème de l'amplification est donc en grande partie résolu sur le principe. Reste à savoir quel mécanisme a réellement joué sur la Terre primitive, ce qui n'est pas établi.

## 3. Pourquoi L plutôt que D ? (question ouverte)
Deux grandes familles d'hypothèses s'opposent :

**a) Le hasard.** Une fluctuation aléatoire a été amplifiée, et les chances étaient de 50/50 au départ. Une vie apparue ailleurs pourrait alors être de forme D.

**b) Un biais physique déterministe :**
- **Lumière ultraviolette polarisée circulairement.** Elle a été observée dans des régions où se forment des étoiles, comme Orion. Elle détruit un peu plus une forme que l'autre, avec des excès de quelques pourcents mesurés en laboratoire.
- **Excès de forme L dans certaines météorites.** Par exemple dans la météorite de Murchison, l'isovaline présente un excès L allant jusqu'à environ 20 %. C'est un acide aminé peu sensible à la contamination terrestre.
- **Violation de la parité par l'interaction faible.** Cette force fondamentale ne traite pas la gauche et la droite de la même façon, mais la différence d'énergie entre les deux formes serait de l'ordre de 10⁻¹¹ J/mol. C'est probablement trop faible pour compter, et le sujet reste débattu.
- **Effet CISS.** Les électrons dont le spin est orienté interagissent différemment avec chacune des deux formes. Ozturk, Sasselov et leurs collègues (2023) ont obtenu une cristallisation d'un seul énantiomère d'un précurseur de l'ARN sur de la magnétite aimantée. C'est une piste prometteuse, mais seulement démontrée en laboratoire.

**Résultat récent important (2025) :** les échantillons de l'astéroïde Bennu, rapportés par la mission OSIRIS-REx, ont été analysés sans contamination terrestre. On y a trouvé des acides aminés (dont 14 des 20 utilisés en biologie terrestre), et tous les acides aminés chiraux non protéiques qui ont pu être séparés, dont l'isovaline, la norvaline et d'autres, étaient en mélange racémique ou quasi racémique. L'équipe n'a pas exclu l'hypothèse météoritique, mais conclut que la préférence de la vie pour la forme L ne viendrait peut-être pas d'un biais dans les molécules prébiotiques apportées par les impacts. Les auteurs avaient pourtant prédit un excès de L-isovaline, et leur absence a été inattendue ([Nature Astronomy, janv. 2025](https://www.nature.com/articles/s41550-024-02472-9)). Ce résultat ne réfute pas la piste météoritique, puisque les données de Murchison restent valables. Mais il montre que les excès de forme L ne sont pas universels dans le matériau livré par les astéroïdes.

## Synthèse et niveaux de confiance
| Affirmation | Confiance |
|---|---|
| La biochimie exige des molécules d'une seule chiralité (repliement, reconnaissance, inhibition croisée) | Élevée |
| Des mécanismes non biologiques peuvent amplifier un petit excès jusqu'à une forme quasi pure | Élevée (démontré en laboratoire) |
| Le choix du L vient d'un biais physique et non du hasard | Inconnue, le débat est ouvert |
| Les météorites ont apporté le biais initial | Plausible mais affaiblie par les données de Bennu (2025) |

Pour trancher entre hasard et biais physique, il faudrait trouver une seconde forme de vie indépendante, par exemple sur Mars, Europe ou Encelade, et regarder sa chiralité.

<details><summary>Outils utilisés</summary>

- `openrouter:web_search` — Bennu samples amino acids racemic chirality Glavin 2025

</details>

Sources :
- [Abundant ammonia and nitrogen-rich soluble organic matter in samples from asteroid (101955) Bennu | Nature Astronomy](https://www.nature.com/articles/s41550-024-02472-9)
- [Nature Astronomy nature astronomy https://doi.org/10.1038/s41550-024-02472-9](https://science.gsfc.nasa.gov/sed/content/uploadFiles/publication_files/Glavin%20Dworkin%202025.pdf)
- [Abundant ammonia and nitrogen-rich soluble organic matter in samples from asteroid (101955) Bennu (Journal Article) | OSTI.GOV](https://www.osti.gov/pages/biblio/2531215-abundant-ammonia-nitrogen-rich-soluble-organic-matter-samples-from-asteroid-bennu)
- [(PDF) Abundant ammonia and nitrogen-rich soluble organic matter in samples from asteroid (101955) Bennu](https://www.researchgate.net/publication/388496158_Abundant_ammonia_and_nitrogen-rich_soluble_organic_matter_in_samples_from_asteroid_101955_Bennu)

#### x-ai/grok-4.7

**Les acides aminés des protéines sont (presque) tous de configuration L parce que l’homochiralité est indispensable au fonctionnement des macromolécules biologiques, mais le choix spécifique de la série L plutôt que D, et le mécanisme précis qui l’a imposé, restent un problème ouvert de l’origine de la vie.**

### Ce qui est établi (faits)

Sur les 20 acides aminés standards des protéines, 19 possèdent un carbone α asymétrique (la glycine est achirale). Dans la synthèse ribosomique, ils sont incorporés exclusivement sous la forme L (convention de Fischer ; en nomenclature Cahn-Ingold-Prelog, la plupart sont S, la cystéine étant R). Des acides aminés D existent bien dans la nature (parois bactériennes, certains peptides non ribosomiques, acides aminés libres), mais ils ne sont pas utilisés par le ribosome pour les protéines ordinaires.

Cette homochiralité est une contrainte fonctionnelle forte, non un hasard cosmétique :

- Les structures secondaires régulières (hélices α, feuillets β) reposent sur une géométrie de liaisons hydrogène cohérente le long de la chaîne. Un mélange L/D casse cette régularité et déstabilise fortement le repliement.
- La reconnaissance moléculaire (enzymes, ribosome, aminoacyl-ARNt synthétases) est stéréospécifique. Un énantiomère « mauvais » ne s’insère pas correctement dans les sites actifs.
- Sans sélection chirale, une chaîne de *n* résidus donnerait 2ⁿ stéréoisomères possibles, rendant impossible une fonction reproductible.

Une fois le système de traduction verrouillé sur les L, tout basculement vers les D serait catastrophique : il faudrait réécrire simultanément ribosomes, ARNt, synthétases et toutes les protéines. C’est un verrouillage évolutif. Confiance élevée sur ce volet fonctionnel.

### Pourquoi L plutôt que D, et comment cela a commencé (inférences et hypothèses)

La chimie abiotique (synthèse de Strecker, expériences de type Miller-Urey) produit des mélanges racémiques (50/50). L’homochiralité biologique exige donc deux étapes distinctes, formulées notamment par Donna Blackmond et d’autres : (1) une **rupture de symétrie** créant un léger excès énantiomérique (ee), puis (2) une **amplification** jusqu’à une pureté quasi totale.

Aucune hypothèse n’est consensuellement établie. Les principales pistes :

- **Fluctuations aléatoires + amplification.** Un mélange racémique n’est jamais exactement 50/50. Le modèle autocatalytique de Frank (1953) montre qu’un petit déséquilibre peut s’amplifier si un énantiomère catalyse sa propre production et inhibe l’autre. Des mécanismes physiques (cristallisation préférentielle, « Viedma ripening », différences de solubilité, résolution cinétique) peuvent jouer le même rôle. Des travaux récents (Blackmond et coll., 2024) proposent des schémas prébiotiques de résolution cinétique applicables aux acides aminés et, potentiellement, aux sucres.
- **Violation de la parité (interaction faible).** La force nucléaire faible distingue légèrement les énantiomères. Les calculs donnent des différences d’énergie (PVED) de l’ordre de 10⁻¹⁴ J·mol⁻¹, soit environ 10⁻¹⁷ à 10⁻¹⁸ *kT* à température ambiante — extrêmement petites. Certains calculs favorisent les formes L, mais le signe dépend fortement de la conformation, et il n’est pas démontré que cet effet ait pu être amplifié de façon décisive avant la vie. C’est une hypothèse déterministe intéressante, mais controversée quant à son efficacité.
- **Lumière polarisée circulairement (CPL) dans l’espace.** Dans les régions de formation d’étoiles, une CPL ultraviolette peut photodétruire préférentiellement un énantiomère. Des modèles récents suggèrent que l’effet pourrait se manifester déjà au stade des précurseurs aminonitriles.
- **Apport extraterrestre.** Certaines météorites carbonées (Murchison, Orgueil) contiennent des acides aminés α-méthylés rares sur Terre (notamment l’isovaline) avec des excès L mesurés jusqu’à environ 15–18 % (Glavin & Dworkin, 2009, *PNAS*). Ces composés résistent mieux à la racémisation. Cependant, les analyses de 2024–2025 d’échantillons pristines ramenés des astéroïdes Ryugu (Hayabusa2) et Bennu (OSIRIS-REx) montrent des acides aminés chiraux racémiques ou quasi racémiques, sans excès L significatif confirmé d’origine extraterrestre. Cela affaiblit l’hypothèse d’un biais L généralisé du Système solaire primitif livré par les impacts, et remet en question une partie des excès antérieurs (possible contamination terrestre). Confiance modérée sur les données météoritiques anciennes ; les résultats Bennu/Ryugu sont plus robustes car les échantillons n’ont pas traversé l’atmosphère terrestre de façon incontrôlée.

D’autres idées (adsorption sur surfaces minérales chirales comme le quartz, rôle stéréosélectif précoce de l’ARN dans l’aminoacylation — modèle Tamura-Schimmel) existent aussi. Les sucres biologiques sont, eux, de série D : le problème de l’homochiralité est donc couplé entre acides aminés et acides nucléiques, et certains modèles récents font circuler l’information chirale des acides nucléiques vers les peptides.

### Synthèse

**Fait :** l’homochiralité L est une nécessité pour le repliement et la fonction des protéines, et elle est aujourd’hui verrouillée par la machinerie de traduction.  
**Inférence raisonnable :** un petit excès initial (quelle qu’en soit la source) a été amplifié par des processus chimiques ou physiques prébiotiques, puis figé par l’évolution.  
**Inconnu :** la cause exacte du premier déséquilibre, et pourquoi L plutôt que D. Le choix pourrait être en partie contingent (un « pile ou face » amplifié), en partie biaisé par un effet physique faible (parité, CPL). Les données les plus récentes sur les astéroïdes rendent moins probable un simple « ensemencement » L universel venu de l’espace.

Confiance globale : élevée sur la nécessité fonctionnelle et le caractère ouvert du problème d’origine ; faible à modérée sur toute hypothèse causale particulière. C’est l’un des grands problèmes non résolus de l’abiogenèse, noté déjà par Pasteur au XIXᵉ siècle.

<details><summary>Outils utilisés</summary>

- `web_search_call` — why are all amino acids homochiral L configuration origin of life

- `web_search_call` — homochiralité acides aminés explication origine

- `web_search_call` — amino acid homochirality hypotheses parity violation meteorites

- `web_search_call` — Bennu Ryugu amino acids enantiomeric excess homochirality 2024 2025

- `web_search_call` — parity violation energy difference L amino acids kJ/mol or kT

- `web_search_call` — Murchison meteorite isovaline enantiomeric excess percentage

</details>

Sources :
- [https://pmc.ncbi.nlm.nih.gov/articles/PMC6027462/](https://pmc.ncbi.nlm.nih.gov/articles/PMC6027462/)
- [https://www.researchgate.net/publication/225502642_Chirality_and_the_Origin_of_Homochirality](https://www.researchgate.net/publication/225502642_Chirality_and_the_Origin_of_Homochirality)
- [https://www.pnas.org/doi/10.1073/pnas.2505126122](https://www.pnas.org/doi/10.1073/pnas.2505126122)
- [https://astrobiology.com/2024/07/07/on-the-correlation-between-the-enantiomeric-excess-of-l-isovaline-and-the-level-of-aqueous-alteration-in-carbonaceous-meteorites/](https://astrobiology.com/2024/07/07/on-the-correlation-between-the-enantiomeric-excess-of-l-isovaline-and-the-level-of-aqueous-alteration-in-carbonaceous-meteorites/)
- [https://mashable.com/article/nasa-bennu-asteroid-amino-acids-surprise](https://mashable.com/article/nasa-bennu-asteroid-amino-acids-surprise)
- [https://documentsdelivered.com/source/003/027/003027225.php](https://documentsdelivered.com/source/003/027/003027225.php)
- [https://www.scripps.edu/news-events/news/20240228-blackmond-molecules/](https://www.scripps.edu/news-events/news/20240228-blackmond-molecules/)
- [https://pubs.acs.org/doi/10.1021/acs.jpclett.2c03862](https://pubs.acs.org/doi/10.1021/acs.jpclett.2c03862)
- [https://www.chemphys.fr/teach/originevie/Homochiralite-S.Bennhar-M.P.Bassez.pdf](https://www.chemphys.fr/teach/originevie/Homochiralite-S.Bennhar-M.P.Bassez.pdf)
- [https://www.nature.com/articles/s41550-024-02472-9](https://www.nature.com/articles/s41550-024-02472-9)
- [https://www.sciencedirect.com/science/article/abs/pii/S0022519386801965](https://www.sciencedirect.com/science/article/abs/pii/S0022519386801965)
- [https://www.sciencedirect.com/science/article/abs/pii/0009261485870196](https://www.sciencedirect.com/science/article/abs/pii/0009261485870196)
- [https://doi.org/10.1111/j.1945-5100.2010.01132.x](https://doi.org/10.1111/j.1945-5100.2010.01132.x)
- [https://ui.adsabs.harvard.edu/abs/2000OLEB...30..208K/abstract](https://ui.adsabs.harvard.edu/abs/2000OLEB...30..208K/abstract)
- [https://www.emergentmind.com/open-problems/origin-of-biomolecular-homochirality](https://www.emergentmind.com/open-problems/origin-of-biomolecular-homochirality)
- [https://www.universalis.fr/encyclopedie/origine-de-la-vie/5-l-origine-de-l-homochiralite/](https://www.universalis.fr/encyclopedie/origine-de-la-vie/5-l-origine-de-l-homochiralite/)
- [https://www.researchgate.net/publication/24204206_Enrichment_of_the_amino_acid_L-isovaline_by_aqueous_alteration_on_CI_and_CM_meteorite_parent_bodies](https://www.researchgate.net/publication/24204206_Enrichment_of_the_amino_acid_L-isovaline_by_aqueous_alteration_on_CI_and_CM_meteorite_parent_bodies)
- [https://cchyba.scholar.princeton.edu/sites/default/files/cchyba/files/cohenchyba_icarus_2000.pdf](https://cchyba.scholar.princeton.edu/sites/default/files/cchyba/files/cohenchyba_icarus_2000.pdf)
- [https://www.mdpi.com/2075-1729/9/1/29](https://www.mdpi.com/2075-1729/9/1/29)
- [https://link.springer.com/content/pdf/10.1007/s11084-009-9179-0.pdf](https://link.springer.com/content/pdf/10.1007/s11084-009-9179-0.pdf)
- [https://pubs.acs.org/chreay/article/120/11/4660/878321/The-Search-for-Chiral-Asymmetry-as-a-Potential](https://pubs.acs.org/chreay/article/120/11/4660/878321/The-Search-for-Chiral-Asymmetry-as-a-Potential)
- [https://imperialbiosciencereview.wordpress.com/2023/07/01/the-left-handed-bias-of-life-exploring-l-amino-acid-homochirality/](https://imperialbiosciencereview.wordpress.com/2023/07/01/the-left-handed-bias-of-life-exploring-l-amino-acid-homochirality/)
- [https://link.springer.com/content/pdf/10.1007/s11084-009-9162-9.pdf](https://link.springer.com/content/pdf/10.1007/s11084-009-9162-9.pdf)
- [https://pmc.ncbi.nlm.nih.gov/articles/PMC2857173/](https://pmc.ncbi.nlm.nih.gov/articles/PMC2857173/)
- [https://www.sciencedirect.com/science/article/pii/S2667325826004255](https://www.sciencedirect.com/science/article/pii/S2667325826004255)
- [https://wikiland.org/wiki/Homochirality](https://wikiland.org/wiki/Homochirality)
- [https://pubmed.ncbi.nlm.nih.gov/19289826/](https://pubmed.ncbi.nlm.nih.gov/19289826/)
- [https://aces.onlinelibrary.wiley.com/doi/10.1002/asia.202401074](https://aces.onlinelibrary.wiley.com/doi/10.1002/asia.202401074)
- [https://www.tandfonline.com/doi/abs/10.1080/00268978500102741](https://www.tandfonline.com/doi/abs/10.1080/00268978500102741)
- [http://ccspublishing.org.cn/article/doi/10.3866/PKU.WHXB20021002?pageType=en](http://ccspublishing.org.cn/article/doi/10.3866/PKU.WHXB20021002?pageType=en)
- [https://link.springer.com/article/10.1007/s11084-009-9161-x](https://link.springer.com/article/10.1007/s11084-009-9161-x)
- [https://doi.org/10.5194/epsc2024-773](https://doi.org/10.5194/epsc2024-773)
- [https://eos.org/articles/lifes-building-blocks-found-in-bennu-samples](https://eos.org/articles/lifes-building-blocks-found-in-bennu-samples)
- [https://fr.wikipedia.org/api/rest_v1/page/html/Asym%C3%A9trie_des_mol%C3%A9cules_biologiques](https://fr.wikipedia.org/api/rest_v1/page/html/Asym%C3%A9trie_des_mol%C3%A9cules_biologiques)
- [https://www.pnas.org/doi/10.1073/pnas.0709909105](https://www.pnas.org/doi/10.1073/pnas.0709909105)
- [https://biology.stackexchange.com/questions/594/why-are-amino-acids-in-biology-homochiral](https://biology.stackexchange.com/questions/594/why-are-amino-acids-in-biology-homochiral)
- [https://pmc.ncbi.nlm.nih.gov/articles/PMC6396334/](https://pmc.ncbi.nlm.nih.gov/articles/PMC6396334/)
- [https://www.mdpi.com/2073-8994/2/2/1022](https://www.mdpi.com/2073-8994/2/2/1022)
- [https://www.sciencedirect.com/science/article/pii/S0166128002000234](https://www.sciencedirect.com/science/article/pii/S0166128002000234)
- [https://en.wikipedia-on-ipfs.org/wiki/Homochirality](https://en.wikipedia-on-ipfs.org/wiki/Homochirality)
- [https://ntrs.nasa.gov/search.jsp?R=20040173025](https://ntrs.nasa.gov/search.jsp?R=20040173025)
- [https://link.springer.com/article/10.1007/s12038-025-00505-7](https://link.springer.com/article/10.1007/s12038-025-00505-7)
- [https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=39990238&rettype=abstract&retmode=text](https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=39990238&rettype=abstract&retmode=text)
- [https://www.sciencedirect.com/science/article/pii/S0040403911009178](https://www.sciencedirect.com/science/article/pii/S0040403911009178)
- [https://pubs.acs.org/doi/10.1021/acs.chemrev.9b00474](https://pubs.acs.org/doi/10.1021/acs.chemrev.9b00474)
- [https://pnas.org/doi/10.1073/pnas.2505126122](https://pnas.org/doi/10.1073/pnas.2505126122)
- [https://portlandpress.com/biochemist/article/43/1/4/227630/On-the-emergence-of-homochirality-and-life-itself](https://portlandpress.com/biochemist/article/43/1/4/227630/On-the-emergence-of-homochirality-and-life-itself)
- [https://www.ias.ac.in/article/fulltext/jbsc/050/0013](https://www.ias.ac.in/article/fulltext/jbsc/050/0013)
- [https://link.springer.com/article/10.1007/s11084-009-9162-9](https://link.springer.com/article/10.1007/s11084-009-9162-9)
- [https://www.sciencedirect.com/science/article/abs/pii/S0016703702012838](https://www.sciencedirect.com/science/article/abs/pii/S0016703702012838)
- [https://link.springer.com/article/10.1007/s11084-009-9179-0](https://link.springer.com/article/10.1007/s11084-009-9179-0)
- [https://scienceinsights.org/are-all-amino-acids-l-or-d/](https://scienceinsights.org/are-all-amino-acids-l-or-d/)
- [https://www.mdpi.com/2073-8994/13/12/2277](https://www.mdpi.com/2073-8994/13/12/2277)
- [https://www.pnas.org/doi/10.1073/pnas.0811618106](https://www.pnas.org/doi/10.1073/pnas.0811618106)
- [https://www.mdpi.com/2073-8994/10/12/749/pdf?version=1545128487](https://www.mdpi.com/2073-8994/10/12/749/pdf?version=1545128487)
- [https://www.sciencedirect.com/science/article/abs/pii/S0009261498001080](https://www.sciencedirect.com/science/article/abs/pii/S0009261498001080)
- [https://gna.it.com/amino-acid-l-configuration](https://gna.it.com/amino-acid-l-configuration)
- [https://www.researchgate.net/publication/389209626_Origin_of_homochirality_in_terrestrial_biology](https://www.researchgate.net/publication/389209626_Origin_of_homochirality_in_terrestrial_biology)
- [https://www.science.org/doi/10.1126/science.275.5302.951](https://www.science.org/doi/10.1126/science.275.5302.951)
- [https://pubs.acs.org/jpclcd/article/14/13/3243/362209/Enantiomeric-Excesses-of-Aminonitrile-Precursors](https://pubs.acs.org/jpclcd/article/14/13/3243/362209/Enantiomeric-Excesses-of-Aminonitrile-Precursors)

#### ~google/gemini-pro-latest

Cette propriété fondamentale du vivant est appelée **l’homochiralité biologique**. Pour répondre rigoureusement à votre question, il faut d’abord apporter une nuance factuelle importante, puis distinguer deux questions scientifiques très différentes : **« Pourquoi une seule forme plutôt qu’un mélange des deux ? »** (question résolue) et **« Pourquoi la forme gauche (L) plutôt que la forme droite (D) ? »** (question encore ouverte mais marquée par des percées majeures entre 2023 et 2025).

---

### 1. Mise au point factuelle : sont-ils *vraiment* tous de même chiralité ?
*(Niveau de confiance : Très élevé — fait biochimique établi)*

* **Dans les protéines (synthèse ribosomique) :** Sur les 20 acides aminés standards codés génétiquement, **19 sont exclusivement de configuration L** (*lévogyre* par référence spatiale au L-glycéraldéhyde). Le 20ᵉ, la **glycine**, possède deux atomes d’hydrogène sur son carbone central ($\text{C}_\alpha$) : elle est **achirale** (superposable à son image dans un miroir).
  * *Remarque de nomenclature :* « Même chiralité L » signifie « même géométrie spatiale 3D ». Dans la nomenclature absolue Cahn-Ingold-Prelog ($R/S$), 18 acides aminés L sont de configuration $(S)$, mais la L-cystéine (et la L-sélénocystéine) est notée $(R)$ uniquement à cause de la règle de priorité liée au numéro atomique du soufre ($Z=16$), bien que sa géométrie spatiale soit identique aux autres.
* **Hors des protéines standards :** Les **acides aminés D** existent bel et bien dans la nature, produits par des enzymes spécialisées (racémases ou synthétases non ribosomiques) :
  * **Bactéries :** La paroi cellulaire (peptidoglycane) contient de la **D-alanine** et de l’**acide D-glutamique**, ce qui la protège contre les protéases qui ne reconnaissent que les protéines L.
  * **Mammifères (dont l’humain) :** La **D-sérine** agit comme neurotransmetteur majeur dans le cerveau (co-agoniste des récepteurs NMDA impliqués dans la mémoire), et le **D-aspartate** intervient dans la régulation neuroendocrinienne.
  * **Toxines et antibiotiques :** On trouve des résidus D dans des peptides fongiques/bactériens (gramicidine, actinomycine) et dans les venins (cônes marins, ornithorynque).

---

### 2. Pourquoi une seule chiralité plutôt qu’un mélange 50/50 ? (Nécessité structurelle)
*(Niveau de confiance : Très élevé — consensus biophysique et évolutif)*

La chimie non vivante (abiotique) produit naturellement des mélanges **racémiques** (exactement 50 % de L et 50 % de D), car deux énantiomères ont strictement les mêmes propriétés physiques et thermodynamiques dans un environnement symétrique. Pourtant, la vie ne peut pas fonctionner avec un mélange des deux :

1. **Impossibilité du repliement 3D des protéines (Fait biophysique) :** Pour catalyser des réactions chimiques, une chaîne d’acides aminés doit se replier en structures secondaires régulières comme les **hélices $\alpha$** (qui s’enroulent vers la droite avec des acides aminés L) et les **feuillets $\beta$**. Si l’on insère des acides aminés D au milieu d’une chaîne L, les chaînes latérales entrent en collision stérique (inversion des angles dièdres $\phi$ et $\psi$ du diagramme de Ramachandran), brisant l’hélice et empêchant la formation de sites actifs enzymatiques stables.
2. **Explosion combinatoire (Fait mathématique) :** Si une petite protéine de $N = 100$ acides aminés chiraux s’assemblait sans sélection chirale à partir d’un mélange 50/50, la même séquence génétique produirait $2^{100} \approx 1,27 \times 10^{30}$ diastéréoisomères ayant chacun une forme tridimensionnelle différente. Aucune catalyse reproductible ni évolution darwinienne ne serait possible.
3. **Héritage évolutif unique (Inférence phylogénétique forte) :** Toutes les formes de vie actuelles descendent d’un ancêtre commun universel (**LUCA**, daté d’environ **3,8 à 4,2 milliards d’années**) dont le ribosome et les ARN de transfert étaient déjà verrouillés sur la série L. Un monde miroir composé exclusivement de protéines D (et d’ADN/ARN L) fonctionnerait tout aussi bien chimiquement — des chimistes ont d’ailleurs synthétisé des polymérases D fonctionnelles en laboratoire.

---

### 3. Pourquoi la forme L a-t-elle gagné face à la forme D ? (Origine de la brisure de symétrie)
*(Niveau de confiance global sur le mécanisme initial : Modéré à faible — domaine de recherche actif en chimie prébiotique, profondément renouvelé en 2023–2025)*

Pour passer d’une Terre primitive racémique (50 % L / 50 % D) à 100 % de L, il a fallu deux étapes : **une brisure de symétrie initiale** suivie d’une **amplification chimique**. Voici l’état actuel des quatre grandes hypothèses scientifiques :

#### A. Le transfert de chiralité depuis l’ARN-D vers les acides aminés-L
*(Confiance : Modérée à élevée sur le couplage stéréochimique)*
Dans la biologie terrestre, les acides nucléiques (ARN, ADN) utilisent des sucres **D** (droits), tandis que les protéines utilisent des acides aminés **L** (gauches). Or, la copie non enzymatique de l’ARN est bloquée par « l’inhibition croisée énantiomérique » si les nucléotides ne sont pas déjà homochiraux. Beaucoup de chercheurs estiment donc que l’homochiralité est apparue **d’abord dans l’ARN-D**, qui a ensuite imposé la forme L aux acides aminés par affinité géométrique.
* **Données récentes :** Prolongeant le modèle de Tamura & Schimmel (2004), une étude de l’équipe de Jack Szostak (Kim, Todisco, Radakovic & Szostak, *JACS*, juin 2025, [lien](https://pubs.acs.org/jacsat/article/147/23/19539/3737711/Stereoselectivity-of-Aminoacyl-RNA-Loop-Closing)) a démontré que lors de réactions prébiotiques de ligature de boucles d’ARN aminoacylés, **l’ARN-D sélectionne les acides aminés L avec une vitesse jusqu’à 170 à 200 fois supérieure** à celle des acides aminés D. À l’inverse, un ARN-L synthétique favorise exactement dans les mêmes proportions (~130 fois) les acides aminés D.

#### B. La piste géophysique terrestre : minéraux magnétiques et effet CISS
*(Confiance : Modérée — hypothèse expérimentale la plus robuste depuis 2023)*
Si l’ARN-D a sélectionné les acides aminés L, qu’est-ce qui a sélectionné l’ARN-D au départ ? En 2023–2025, S. Furkan Ozturk, John Sutherland et Dimitar Sasselov (*Science Advances*, juin 2023, [lien](https://www.science.org/doi/10.1126/sciadv.adg8274) ; *PNAS*, 2025, [lien](https://www.pnas.org/doi/10.1073/pnas.2505126122)) ont mis en évidence le rôle de l’effet **CISS** (*Chiral-Induced Spin Selectivity*), qui couple le spin des électrons à la chiralité moléculaire.
* **Résultats chiffrés :** En faisant cristalliser une solution totalement racémique d’un précurseur de l’ARN (la ribo-aminooxazoline, RAO) sur une surface de **magnétite ($\text{Fe}_3\text{O}_4$)** aimantée (abondante au fond des lacs peu profonds de la Terre primitive), l’orientation du spin électronique brise la symétrie : ils obtiennent **35 % à 60 % d’excès énantiomérique** en **6 à 24 heures**, puis **100 % d’homochiralité** dès la seconde recristallisation. Localement, le champ magnétique d’un bassin sédimentaire suffit ainsi à fixer une seule chiralité pour tout un réseau prébiotique.

#### C. La piste astrophysique remise en question par les missions spatiales récentes
*(Confiance : En nette baisse depuis 2023–2025)*
Pendant des décennies, l’hypothèse dominante supposait que la lumière ultraviolette polarisée circulairement dans les pouponnières d’étoiles détruisait préférentiellement les acides aminés D, livrant sur Terre un excès d’acides aminés L via les météorites. Cette idée reposait sur des météorites carbonées tombées sur Terre, comme celle de **Murchison** (1969), où l’on mesurait jusqu’à **~18–20 % d’excès de L-isovaline** (un acide aminé non terrestre), ou **Tagish Lake** (2000, jusqu’à **~60 % d’excès** sur certains acides aminés).
* **Contre-preuve récente (Fait observationnel majeur) :** Les analyses d’échantillons d’astéroïdes vierges rapportés directement de l’espace sans traverser l’atmosphère ni subir de contamination terrestre — **Hayabusa2 sur l’astéroïde Ryugu** (Naraoka *et al.*, 2023 ; *J. Chromatogr. Open*, mai 2024 : **47,1 % à 55,2 % de L**, [lien](https://doi.org/10.1016/j.jcoa.2024.100134)) et **OSIRIS-REx sur l’astéroïde Bennu** (Glavin *et al.*, *Nature Astronomy*, 29 janvier 2025 : 33 acides aminés identifiés à hauteur de **~70 nmol/g**, tous les acides aminés chiraux non protéinogènes comme l’isovaline étant **racémiques, ratio $\text{D/L} \approx 1$**, [lien](https://www.nature.com/articles/s41550-024-02472-9)) — **n’ont révélé aucun excès d’acides aminés L**. Cela remet fortement en question l’idée d’un biais chiral universel dans le Système solaire primitif (voir aussi la synthèse de Tamura, *J. Biosci.*, 2025, [lien](https://www.ias.ac.in/article/fulltext/jbsc/050/0013)).

#### D. Fluctuation aléatoire amplifiée vs Violation de parité physique
* **Hasard « congelé » et autocatalyse** *(Confiance élevée sur la faisabilité chimique, indécidable historiquement)* : Selon le modèle théorique de Charles Frank (1953), démontré expérimentalement par la **réaction de Soai** (1995) et le **mûrissement de Viedma** (2005, par broyage de cristaux en solution), une infime fluctuation statistique locale peut s’auto-amplifier tout en inhibant l’énantiomère opposé jusqu’à atteindre **>99,5 % de pureté chirale**. Si tel fut le cas, le choix de L plutôt que D relève d’un « pile ou face » prébiotique.
* **Interaction nucléaire faible** *(Confiance très faible)* : Parmi les quatre forces fondamentales de la physique, l’interaction faible viole la symétrie miroir (parité). Les calculs quantiques montrent qu’elle abaisse l’énergie des acides aminés L par rapport aux D d’une fraction infime appelée PVED (*Parity-Violating Energy Difference*), de l’ordre de **$10^{-17}\ k_\text{B}T$** à $300\text{ K}$ (soit environ **$10^{-14}\text{ J/mol}$**). La quasi-totalité des physico-chimistes jugent cet écart beaucoup trop faible pour ne pas être totalement noyé par le bruit thermique ambiant.

---

### En résumé
1. **Pourquoi tous de la même forme ?** Parce qu’il est géométriquement impossible de replier des protéines fonctionnelles et reproductibles (hélices $\alpha$, feuillets $\beta$) en mélangeant des briques gauches et droites *(certitude biophysique)*.
2. **Pourquoi la forme L en particulier ?** Les données les plus récentes (2023–2025), notamment l’absence d’excès chiral sur les astéroïdes Bennu et Ryugu, pointent moins vers une origine spatiale que vers **une origine terrestre couplée** : une brisure de symétrie physico-chimique locale (par autocatalyse ou cristallisation sur des minéraux magnétiques) qui a fixé la chiralité **D de l’ARN**, laquelle a mécaniquement sélectionné la chiralité **L des acides aminés** avant que l’ancêtre commun LUCA ne fige ce choix pour toute la biosphère *(hypothèse dominante actuelle, confiance modérée)*.

<details><summary>Outils utilisés</summary>

- `openrouter:web_search` — Bennu Ryugu amino acids chirality racemic L-excess 2024 2025

- `openrouter:web_search` — Ozturk Sasselov Szostak homochirality magnetite CISS 2023 2024

- `openrouter:web_search` — D-RNA L-amino acids aminoacylation homochirality Powner Sutherland Szostak 2024 2025

</details>

Sources :
- [Origin of homochirality in terrestrial biology](https://www.ias.ac.in/article/fulltext/jbsc/050/0013)
- [Fig. 6: Relative abundances and total concentrations of amino acids and percentage of l-isovaline enantiomeric excesses measured by liquid chromatography mass spectrometry in Bennu (OREX-803001-0) compared with Ryugu (A0106) and selected CCs. | Nature Astronomy](https://www.nature.com/articles/s41550-024-02472-9/figures/6)
- [Enantioselective three-dimensional high-performance liquid chromatographic determination of amino acids in the Hayabusa2 returned samples from the asteroid Ryugu](https://doi.org/10.1016/j.jcoa.2024.100134)
- [Abundant ammonia and nitrogen-rich soluble organic matter in samples from asteroid (101955) Bennu | Nature Astronomy](https://www.nature.com/articles/s41550-024-02472-9)
- [Extraterrestrial amino acids evolve differently in asteroid Bennu and Ryugu: Possible mechanisms and future perspectives](https://pmc.ncbi.nlm.nih.gov/articles/PMC13644474/)
- [Origin of biological homochirality by crystallization of an RNA precursor on a magnetic surface | Science Advances](https://www.science.org/doi/10.1126/sciadv.adg8274)
- [Chirality-induced avalanche magnetization of magnetite by an RNA precursor](https://pmc.ncbi.nlm.nih.gov/articles/PMC10564924/)
- [Magnetism May Have Given Life Its Molecular Asymmetry | Quanta Magazine](https://www.quantamagazine.org/magnetism-may-have-given-life-its-molecular-asymmetry-20230906/)
- [Homochirality
  

     - 
    
    Ozturk Lab](https://ozturklab.caltech.edu/research/homochirality)
- [A New Spin on the Origin of Biological Homochirality](https://dash.harvard.edu/entities/publication/79e6cf5e-8f04-4f13-b367-2e9ed4be465b)
- [Stereoselectivity of
Aminoacyl-RNA Loop-Closing Ligation | Journal of the American Chemical Society | ACS Publications](https://pubs.acs.org/jacsat/article/147/23/19539/3737711/Stereoselectivity-of-Aminoacyl-RNA-Loop-Closing)
- [Life’s homochirality: Across a prebiotic network | PNAS](https://www.pnas.org/doi/10.1073/pnas.2505126122)
- [A potential role for RNA aminoacylation prior to its role in peptide synthesis | PNAS](https://www.pnas.org/doi/10.1073/pnas.2410206121)
- [Step-by-Step Towards Biological Homochirality – from Prebiotic Randomness To Perfect Asymmetry](https://aces.onlinelibrary.wiley.com/doi/full/10.1002/asia.202401074)
- [D-RNA Selects L-Amino Acids in Newly Characterized Aminoacyl-RNA Loop Ligation · 2023 University of Chicago Undergraduate Research Symposium](https://ugradresearchsymposium.omeka.net/items/show/256)

### Analyse des écarts (tour 1)

**Consensus :** Tous les modèles s'accordent sur plusieurs points. Les protéines utilisent des acides aminés L ; la glycine est achirale ; des acides aminés D existent dans la nature (paroi bactérienne, signalisation). L'homochiralité est fonctionnellement nécessaire (repliement en hélices α et feuillets β, stéréospécificité de la machinerie, verrouillage évolutif). En revanche, le choix de L plutôt que D reste une question ouverte. Les candidats cités sont le hasard amplifié (Frank, Soai, Viedma), la lumière polarisée circulairement, l'apport météoritique, la violation de parité et l'effet CISS. Les données de Bennu (2025), racémiques, affaiblissent l'hypothèse d'un ensemencement L d'origine spatiale.

- **d1 — Statut actuel des hypothèses sur l'origine du choix L**
  - `~google/gemini-pro-latest` : Une origine terrestre couplée est l'« hypothèse dominante actuelle ». Selon elle, l'effet CISS sur magnétite a fixé l'ARN D, qui a ensuite sélectionné les acides aminés L. Gemini présente le CISS comme la piste expérimentale la plus robuste, menant à 100 % d'homochiralité.
  - `anthropic/claude-opus-5.5` : Le CISS est une piste prometteuse, mais seulement démontrée en laboratoire. Le choix entre hasard et biais physique reste un débat ouvert, sans hypothèse dominante.
  - `x-ai/grok-4.7` : Aucune hypothèse n'est consensuellement établie. Le choix pourrait être contingent ou partiellement biaisé.
  - `openai/gpt-5.6-sol` : Aucune hypothèse n'est définitivement établie ; la question reste ouverte.
  - *Question posée :* Existe-t-il, dans des revues de synthèse récentes (2024-2025), un consensus désignant la chaîne CISS/magnétite → ARN D → acides aminés L comme hypothèse dominante ? Ou le champ reste-t-il sans hypothèse majoritaire ? Citez la ou les revues qui le soutiennent.
- **d2 — Ordre de grandeur de la PVED (violation de parité)**
  - `anthropic/claude-opus-5.5` : Environ 10⁻¹¹ J/mol.
  - `~google/gemini-pro-latest` : Environ 10⁻¹⁴ J/mol, soit ~10⁻¹⁷ kT à 300 K.
  - `x-ai/grok-4.7` : Environ 10⁻¹⁴ J/mol, soit ~10⁻¹⁷ à 10⁻¹⁸ kT.
  - *Question posée :* Quelle est la valeur calculée de la différence d'énergie due à la violation de parité pour un acide aminé comme l'alanine, selon les calculs de référence (Quack, Mason, Schwerdtfeger…) ? Vérifiez la cohérence avec kT ≈ 2,5 kJ/mol à 300 K.
- **d3 — Validité des excès L mesurés dans les météorites anciennes**
  - `anthropic/claude-opus-5.5` : Les données de Murchison restent valables. Bennu montre seulement que les excès L ne sont pas universels.
  - `x-ai/grok-4.7` : Bennu et Ryugu remettent en question une partie des excès antérieurs, avec une possible contamination terrestre.
  - `~google/gemini-pro-latest` : Les excès de Murchison (~18-20 %) et de Tagish Lake (jusqu'à ~60 %) sont mesurés. Bennu et Ryugu remettent fortement en question l'idée d'un biais chiral universel.
  - *Question posée :* La littérature récente attribue-t-elle à une contamination terrestre les excès de L-isovaline de Murchison, ou les considère-t-elle comme indigènes (preuves isotopiques, corrélation avec l'altération aqueuse) ? Le chiffre de ~60 % d'excès dans Tagish Lake est-il correct, et pour quels acides aminés ?

### Relances (tour 1)

#### anthropic/claude-opus-5.5

Je maintiens ma position sur deux points et je la corrige en partie sur le troisième.

## d1 — Le CISS est-il l'« hypothèse dominante » ? Je maintiens : non, il n'y a pas de consensus

**Ce que j'accorde à Gemini.** Certaines revues récentes sont très favorables au CISS. Une revue de 2025 dans *Progress in Chemistry* écrit que l'effet CISS est de loin l'explication la plus convaincante de l'origine chirale des nucléotides. Le scénario qu'elle décrit va dans le sens de Gemini : l'information chirale des précurseurs de nucléotides, fixée par des conditions physiques, passe des précurseurs d'ARN aux peptides. On peut donc parler de la piste la plus discutée, ou la plus en vogue.

**Pourquoi « dominante » ou « consensuelle » va trop loin :**
- La même revue reconnaît que l'effet du CISS sur les acides aminés simples reste à explorer. Il n'a donc pas été démontré sur les acides aminés eux-mêmes.
- La synthèse principale du scénario dans PNAS (2025) est signée par Ozturk et Sasselov ([PNAS](https://www.pnas.org/doi/10.1073/pnas.2505126122)), c'est-à-dire par les auteurs de l'hypothèse. Ils y explorent une voie terrestre : c'est une proposition, pas le constat d'un consensus.
- Une autre revue de 2025 (*Symmetry*) juge que l'origine de l'homochiralité reste l'un des mystères les plus fascinants et les moins résolus des études sur l'origine de la vie.
- Dans C&EN (2026), le chimiste Fuchter estime que trop d'incertitudes subsistent pour être confiant sur le mécanisme. Il signale aussi que les méthodes testées de séparation chirale par CISS n'ont pas fonctionné de façon fiable ([C&EN](https://cen.acs.org/articles/104/web/2026/05/closer-understanding-origins-biological-homochirality.html)).
- Il existe des pistes concurrentes actives, par exemple celles de Blackmond sur les réactions de ligation prébiotiques (Nature 2024, PNAS 2025), citées dans la même synthèse PNAS.
- Sur le chiffre de « 100 % » avancé par Gemini : en laboratoire, l'homochiralité complète (ee = 100 %) est atteinte en seulement deux étapes de cristallisation. Mais sur la Terre primitive, l'excès initial serait faible, car l'aimantation des surfaces naturelles n'est pas uniforme ([Wikipédia](https://en.wikipedia.org/wiki/Homochirality)).

## d2 — Valeur de la PVED : je corrige en partie

Ma valeur de 10⁻¹¹ J/mol correspond à la fourchette générale donnée par Quack, pas à la valeur calculée pour l'alanine. Quack (2022) indique en effet une différence d'environ 100 aeV à 1 feV (soit 10⁻¹¹ à 10⁻¹⁰ J/mol), selon la molécule ([Chem. Sci.](https://pubs.rsc.org/en/content/articlelanding/2022/sc/d2sc01323a)). Cette fourchette est bien réelle, mais elle n'est pas représentative de l'alanine.

**Pour les acides aminés :**
- Les calculs anciens de type Mason et Tranter donnent des différences de l'ordre de 10⁻¹⁴ J/mol, et très sensibles à la conformation ([Mol. Phys. 1985](https://www.tandfonline.com/doi/abs/10.1080/00268978500102741)). C'est la valeur de Gemini et de Grok.
- Les méthodes de Quack donnent des valeurs supérieures d'un à deux ordres de grandeur à celles admises auparavant, mais toujours très faibles. Pour l'alanine, une source secondaire rapporte 1,2 × 10⁻¹⁹ hartree (3,3 × 10⁻¹⁸ eV par molécule), soit environ 3 × 10⁻¹³ J/mol. Cette source est peu fiable ; je n'ai pas pu vérifier ce chiffre dans l'article original de Berger et Quack.

**Vérification avec kT :** kT vaut environ 2,5 × 10³ J/mol à 300 K. Une différence de 10⁻¹⁴ J/mol correspond donc à environ 4 × 10⁻¹⁸ kT, ce qui concorde avec les 10⁻¹⁷ kT souvent cités. Une différence de 10⁻¹³ J/mol correspond à environ 10⁻¹⁶ kT.

**Ce qui ne change pas :** la PVED reste beaucoup trop faible pour avoir joué un rôle direct. Berger et Quack (2000) concluent même que de nombreuses affirmations antérieures d'une stabilisation de la L-alanine par la violation de parité sont injustifiées.

**Correction proposée :** « environ 10⁻¹⁴ à 10⁻¹³ J/mol pour l'alanine, soit environ 10⁻¹⁷ à 10⁻¹⁶ kT ».

## d3 — Les excès de forme L dans les météorites : je maintiens et je précise

**Murchison (isovaline) : excès d'origine météoritique, pas de contamination.** Glavin et Dworkin ont mesuré un excès de L-isovaline de 18,5 ± 2,6 % dans Murchison et de 15,2 ± 4,0 % dans Orgueil. Ils concluent que ces excès ne peuvent pas venir d'interférences avec d'autres acides aminés, de biais analytiques ou d'une contamination terrestre ([PNAS 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC2667035/)). Plusieurs études confirment ensuite des excès de L-isovaline allant jusqu'à 20,5 %, qui augmentent globalement avec le degré d'altération par l'eau sur l'astéroïde d'origine ([MAPS 2021](https://onlinelibrary.wiley.com/doi/10.1111/maps.13451)).

**Une précision qui corrige mon premier texte.** Ces résultats sont incompatibles avec la lumière UV polarisée comme mécanisme principal. L'excès aurait plutôt été amplifié par l'eau à l'intérieur de l'astéroïde.

**Ce qui est juste chez Grok.** La crainte d'une contamination concerne surtout les acides aminés que la vie terrestre utilise. Dans Murchison, par exemple, jusqu'à 40 % de l'excès de L-glutamate mesuré serait d'origine météoritique, ce qui laisse la place à une part terrestre. Elle ne touche pas l'isovaline, qui n'a pas été détectée dans le sol autour de la météorite.

**Tagish Lake : le chiffre de Gemini est correct, mais il faut préciser de quels acides aminés il s'agit.** Il s'agit d'excès de forme L de 43 à 59 % pour l'acide aspartique et l'acide glutamique, alors que l'alanine est presque racémique. Les mesures isotopiques sortent nettement des valeurs terrestres, donc l'excès vient bien de la météorite. Ces excès s'expliquent par l'amplification d'un petit excès initial lors de la cristallisation : l'acide aspartique forme des cristaux d'une seule chiralité, ce que l'alanine ne fait pas. En revanche, l'isovaline de Tagish Lake ne montre que 7,0 ± 1,9 % dans un échantillon et 0,0 ± 2,8 % dans un autre.

**Bilan.** Bennu ne remet pas en cause la validité des mesures anciennes. Il montre que les excès de forme L sont variables et liés à l'histoire de chaque astéroïde. Il est toutefois juste de noter que, pour Ozturk, les preuves d'un enrichissement chiral des acides aminés météoritiques sont désormais bien moins certaines.

<details><summary>Outils utilisés</summary>

- `openrouter:web_search` — Tagish Lake aspartic acid L-enantiomeric excess 2012 Glavin

- `openrouter:web_search` — parity violating energy difference alanine J/mol Quack calculation

- `openrouter:web_search` — origin of biological homochirality review 2025 open question CISS

- `openrouter:web_search` — Murchison L-isovaline excess indigenous aqueous alteration Glavin Dworkin 2009 PNAS

</details>

Sources :
- [The Origin of Biomolecular Homochirality](https://hxjz.magtechjournal.com/EN/10.7536/PC240806)
- [Life’s homochirality: Across a prebiotic network | PNAS](https://www.pnas.org/doi/10.1073/pnas.2505126122)
- [(PDF) Homochirality Emergence: A Scientific Enigma with Profound Implications in Origins of Life Studies](https://www.researchgate.net/publication/390063277_Homochirality_Emergence_A_Scientific_Enigma_with_Profound_Implications_in_Origins_of_Life_Studies)
- [Are we closer to understanding the origins of biological homochirality?](https://cen.acs.org/articles/104/web/2026/05/closer-understanding-origins-biological-homochirality.html)
- [Homochirality - Wikipedia](https://en.wikipedia.org/wiki/Homochirality)
- [Perspectives on parity violation in chiral molecules: theory, spectroscopic experiment and biomolecular homochirality - Chemical Science (RSC Publishing)](https://pubs.rsc.org/en/content/articlelanding/2022/sc/d2sc01323a)
- [The parity violating energy differences between the enantiomers of α-amino acids: Molecular Physics: Vol 56, No 4](https://www.tandfonline.com/doi/abs/10.1080/00268978500102741)
- [How Important is Parity Violation for Molecular and Biomolecular Chirality? - Quack - 2002 - Angewandte Chemie International Edition - Wiley Online Library](https://onlinelibrary.wiley.com/doi/abs/10.1002/anie.200290005)
- [1 A Review of Salam Phase Transition in Protein Amino Acids: Implication for](https://arxiv.org/pdf/physics/0209069)
- [Electroweak Quantum Chemistry of Alanine: Parity Violation in Gas and Condensed Phases - Berger - 2000 - ChemPhysChem - Wiley Online Library](https://chemistry-europe.onlinelibrary.wiley.com/doi/10.1002/1439-7641(20000804)1:1%3C57::AID-CPHC57%3E3.0.CO;2-J)
- [Enrichment of the amino acid l-isovaline by aqueous alteration on CI and CM meteorite parent bodies - PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2667035/)
- [Extraterrestrial amino acids and L‐enantiomeric excesses in the <fc>CM</fc>2 carbonaceous chondrites Aguas Zarcas and Murchison - Glavin - 2021 - Meteoritics & Planetary Science - Wiley Online Library](https://onlinelibrary.wiley.com/doi/10.1111/maps.13451)
- [Abundant Extraterrestrial Amino Acids in the Primitive CM ...](https://ntrs.nasa.gov/api/citations/20205004699/downloads/Glavin_etal_MAPS-3415_manuscript_FINAL.docx.pdf)
- [Unusual nonterrestrial <sc>l</sc>‐proteinogenic amino acid excesses in the Tagish Lake meteorite - GLAVIN - 2012 - Meteoritics & Planetary Science - Wiley Online Library](https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1945-5100.2012.01400.x)
- [Unusual nonterrestrial l‐proteinogenic amino acid excesses in the Tagish Lake meteorite - GLAVIN - 2012 - Meteoritics & Planetary Science - Wiley Online Library](https://onlinelibrary.wiley.com/doi/full/10.1111/j.1945-5100.2012.01400.x)

#### x-ai/grok-4.7

Je vérifie les trois points de désaccord dans la littérature récente avant de maintenir ou de réviser chaque position.Je maintiens d1, je nuance d2, et je révise d3 sur la contamination de Murchison. Les trois points reposent sur des sources primaires, pas sur un vote de panel.

### d1 — Statut du scénario CISS / magnétite → ARN D → acides aminés L : je maintiens

Il n’existe pas, dans les synthèses 2024-2025, de consensus qui ferait de cette chaîne l’hypothèse dominante. Le champ reste sans hypothèse majoritaire.

Le texte qui défend le mieux ce scénario est la perspective PNAS d’août 2025 d’Ozturk et Sasselov. Ils y présentent un flux de chiralité magnétite (effet CISS) → ribose-aminooxazoline (RAO) → génome D → peptides L. Mais ils écrivent eux-mêmes que le mécanisme « remains unresolved » et que « numerous scenarios have been proposed, too many to detail here ». C’est un modèle de leurs auteurs, pas un état de l’art consensuel. [[1]](https://www.pnas.org/doi/10.1073/pnas.2505126122)

Les revues générales ne la désignent pas comme dominante :

- Mejdrová, Węgrzyn et Carell (*Chem. Asian J.*, 2025) passent en revue les théories étape par étape et concluent qu’on ne pourra jamais affirmer avec certitude « comment cela s’est passé » ; le CISS/magnétite y figure comme une piste parmi d’autres, pas comme un verdict. [[2]](https://aces.onlinelibrary.wiley.com/doi/10.1002/asia.202401074)
- Un article NASA de novembre 2024 rapporte que des ribozymes D peuvent favoriser aussi bien des acides aminés L que D (Kenchel et al., *Nat. Commun.*). Cela affaiblit l’idée d’un biais chimique automatique ARN D → acides aminés L. [[3]](https://www.nasa.gov/science-research/planetary-science/astrobiology/nasa-mystery-of-lifes-handedness-deepens/)
- Higgs et Blackmond (*PNAS*, 2025) développent en parallèle un réseau autocatalytique acides aminés–peptides, sans magnétite. La coexistence de ces programmes montre qu’il n’y a pas d’hypothèse unique.

Nuance, pour ne pas sous-estimer le travail : le CISS sur magnétite est aujourd’hui le scénario terrestre le plus articulé expérimentalement (excès ~60 % puis cristaux énantiopurs de RAO, puis propagation proposée vers les peptides). Une revue chinoise de 2025 (Wu et Su) le juge même « le plus convaincant » pour l’origine de la chiralité des nucléotides. [[4]](https://www.sciengine.com/doi/pdf/E10BB8F427014828A628E24051CF2413) Cela ne fait pas de la chaîne complète une hypothèse dominante du champ. La position de Gemini est trop forte ; celle de Claude et la mienne tiennent.

### d2 — Ordre de grandeur de la PVED : je nuance, je ne bascule pas vers 10⁻¹¹ comme valeur unique de l’alanine

Les deux chiffres circulent, mais ils ne décrivent pas le même calcul. La cohérence avec \(RT \approx 2{,}5\,\mathrm{kJ\,mol^{-1}}\) à 300 K (c’est bien \(RT\), souvent appelé « kT » dans cette littérature) est la suivante :

| Source | \(\Delta E\) | relatif à \(RT\) |
|---|---|---|
| Mason & Tranter, 1985, acides aminés α | \(\sim 10^{-14}\,\mathrm{J\,mol^{-1}}\) | \(\sim 4 \times 10^{-18}\) |
| Schwerdtfeger et coll. (moyenne de Boltzmann, alanine gazeuse) | \(\sim 2{,}6 \times 10^{-17}\,\mathrm{kJ\,mol^{-1}} = 2{,}6 \times 10^{-14}\,\mathrm{J\,mol^{-1}}\) | \(\sim 10^{-17}\) |
| Quack, ordre de grandeur général des molécules chirales (revue 2022) | \(10^{-11}\) à \(10^{-10}\,\mathrm{J\,mol^{-1}}\) (100 aeV à 1 feV) | \(\sim 4 \times 10^{-15}\) à \(4 \times 10^{-14}\) |
| Valeur MC-LR citée pour une conformation d’alanine | \(1{,}2 \times 10^{-19}\,E_\mathrm{h} \approx 3 \times 10^{-13}\,\mathrm{J\,mol^{-1}}\) | \(\sim 10^{-16}\) |

Mason et Tranter donnent explicitement « of the order \(10^{-14}\,\mathrm{J\,mol^{-1}}\) », très sensible à la conformation, et favorisant alors les formes L en solution. [[5]](https://www.tandfonline.com/doi/abs/10.1080/00268978500102741) Les calculs ultérieurs du groupe Schwerdtfeger restent dans cette échelle molaire (\(\sim 10^{-14}\,\mathrm{J\,mol^{-1}}\), soit \(\sim 10^{-17}\,RT\)), mais le signe change avec la conformation : pas de préférence L robuste. [[6]](https://link.springer.com/article/10.1007/s11084-009-9161-x) [[7]](https://chemistry-europe.onlinelibrary.wiley.com/doi/pdfdirect/10.1002/1439-7641(20000804)1:1%3C60::AID-CPHC60%3E3.0.CO;2-M)

Le \(10^{-11}\,\mathrm{J\,mol^{-1}}\) de Claude est réel, mais c’est l’ordre de grandeur général de Quack pour les molécules chirales d’intérêt spectroscopique, pas la valeur de référence Mason/Tranter/Schwerdtfeger pour l’alanine. [[8]](https://pmc.ncbi.nlm.nih.gov/articles/PMC9491092/) Les méthodes anciennes sous-estimaient souvent la PVED d’un à deux ordres de grandeur ; certaines conformations d’alanine atteignent \(\sim 10^{-13}\,\mathrm{J\,mol^{-1}}\). L’encyclopédie d’astrobiologie (2023) résume d’ailleurs une fourchette très large, \(10^{-17}\) à \(10^{-14}\,kT\), et rappelle que signe et amplitude restent ouverts. [[9]](https://link.springer.com/rwe/10.1007/978-3-662-65093-6_1311)

Je révise donc la formulation, pas le fond de mon chiffre classique : pour un acide aminé type alanine, les calculs de référence dédiés sont \(\sim 10^{-14}\,\mathrm{J\,mol^{-1}}\) (\(\sim 10^{-17}\) à \(10^{-18}\,RT\)), pas \(10^{-11}\). Le \(10^{-11}\) décrit d’autres molécules, ou une borne haute pédagogique. Dans tous les cas l’écart reste infime devant \(kT\), et le signe n’est pas établi.

### d3 — Excès L des météorites : je révise la contamination, je maintiens l’absence de biais universel

J’avais trop rapproché Bennu/Ryugu d’une remise en cause par contamination des excès de Murchison. La littérature récente ne fait pas cela pour la L-isovaline.

**Murchison, considéré comme indigène.** Glavin et Dworkin (*PNAS*, 2009) mesurent un excès L d’isovaline de \(18{,}5 \pm 2{,}6\,\%\) (Murchison) et \(15{,}2 \pm 4{,}0\,\%\) (Orgueil). Ils écartent la contamination terrestre : l’isovaline est un acide aminé non protéique, rarissime sur Terre (et plutôt D dans les peptides fongiques), absente du sol du site de chute, et les isotopes du carbone des deux énantiomères sont extraterrestres (\(\delta^{13}\mathrm{C}\) d’environ \(+12\) à \(+22\,\permil\)), sans écart qui trahirait un ajout d’un seul énantiomère. L’excès croît avec l’altération aqueuse du corps parent ; les CR peu altérées sont racémiques. [[10]](https://www.pnas.org/doi/10.1073/pnas.0811618106) Une revue de 2024 traite encore cette corrélation comme un fait à expliquer, pas comme un artefact. [[11]](https://www.frontiersin.org/journals/astronomy-and-space-sciences/articles/10.3389/fspas.2024.1427260/full) Claude a raison sur ce point ; ma formulation précédente était trop sceptique.

**Tagish Lake, ~60 % : oui, mais pas pour l’isovaline.** Glavin et al. (2012) mesurent des excès L de 43 à 59 % pour l’acide aspartique et l’acide glutamique, avec des isotopes du carbone hors de la gamme terrestre ; l’alanine y est quasi racémique, et l’isovaline n’a qu’un léger excès (\(\sim 7\,\%\) dans un fragment, nul dans un autre). [[12]](https://onlinelibrary.wiley.com/doi/10.1111/j.1945-5100.2012.01400.x) Le « ~60 % » de Gemini est donc à peu près juste s’il vise Asp et Glu, faux s’il vise l’isovaline. Glavin et al. (2025) reprennent d’ailleurs « up to ~60 % » pour Asp et Glu de certaines lithologies de Tagish Lake, attribués à une amplification par cristallisation de conglomérats, pas à une contamination. [[13]](https://www.researchgate.net/publication/388496158_Abundant_ammonia_and_nitrogen-rich_soluble_organic_matter_in_samples_from_asteroid_101955_Bennu)

**Bennu et Ryugu.** Dans les échantillons de Bennu, tous les acides aminés chiraux non protéiques résolus, isovaline comprise, sont racémiques dans les incertitudes analytiques. Glavin et al. écrivent que la source des enrichissements L météoritiques « remains a mystery », et que l’absence d’excès confirmés dans Bennu, Ryugu et certaines lithologies de Tagish Lake et Tarda conteste un biais L universel du Système solaire primitif livré par les impacts. [[14]](https://www.nature.com/articles/s41550-024-02472-9) Ils ne réinterprètent pas pour autant l’isovaline de Murchison comme une contamination terrestre.

Synthèse révisée : les excès de L-isovaline de Murchison restent tenus pour indigènes ; le ~60 % de Tagish Lake concerne Asp et Glu, pas l’isovaline ; Bennu et Ryugu montrent que ces excès ne sont pas universels, sans invalider les mesures anciennes les mieux contrôlées.

<details><summary>Outils utilisés</summary>

- `web_search_call` — CISS magnetite homochirality RNA amino acids review 2024 2025 dominant hypothesis

- `web_search_call` — parity violation energy difference PVED alanine amino acids Quack Schwerdtfeger magnitude J/mol

- `web_search_call` — Murchison isovaline L-excess indigenous contamination Tagish Lake enantiomeric excess 2024 2025

- `web_search_call` — origin of biological homochirality review 2024 2025 consensus CISS

- `web_search_call` — Ozturk Sasselov CISS homochirality criticism review Blackmond 2024 2025

- `web_search_call` — PVED alanine 10^-17 kJ mol Quack Berger "10^-14" parity violation amino acid review

- `web_search_call` — Bennu Ryugu amino acids racemic isovaline excess Glavin 2025 contamination Murchison

- `web_search_call` — Tagish Lake aspartic acid enantiomeric excess 43-59% not isovaline 60%

- `web_search_call` — Quack "parity violation" alanine "J mol" OR "10−11" OR "10-14" amino acid review magnitude

- `web_search_call` — "Mason and Tranter" PVED alanine 10-14 J mol-1 exact value

- `web_search_call` — homochirality review 2024 2025 "no consensus" OR "remains unresolved" OR "open question" CISS magnetite

- `web_search_call` — Murchison isovaline excess isotopic evidence indigenous Glavin 2009 not contamination

- `web_search_call`

- `web_search_call` — Berger Quack alanine PVED "10" hartree OR "J mol" zwitterion magnitude 2000

- `web_search_call` — Glavin Bennu 2025 "source of the meteoritic" isovaline Murchison still excess OR racemic Extended Data

- `web_search_call` — "Step-by-Step Towards Biological Homochirality" Mejdrová CISS magnetite consensus OR most plausible

- `web_search_call`

- `web_search_call` — Laerdahl Schwerdtfeger alanine parity violation energy difference 10^-17 kJ mol

- `web_search_call` — PNAS 2025 "Life's homochirality: Across a prebiotic network" authors "remains unresolved" numerous scenarios

</details>

Sources :
- [1](https://www.pnas.org/doi/10.1073/pnas.2505126122)
- [2](https://aces.onlinelibrary.wiley.com/doi/10.1002/asia.202401074)
- [3](https://www.nasa.gov/science-research/planetary-science/astrobiology/nasa-mystery-of-lifes-handedness-deepens/)
- [4](https://www.sciengine.com/doi/pdf/E10BB8F427014828A628E24051CF2413)
- [5](https://www.tandfonline.com/doi/abs/10.1080/00268978500102741)
- [6](https://link.springer.com/article/10.1007/s11084-009-9161-x)
- [7](https://chemistry-europe.onlinelibrary.wiley.com/doi/pdfdirect/10.1002/1439-7641(20000804)1:1%3C60::AID-CPHC60%3E3.0.CO;2-M)
- [8](https://pmc.ncbi.nlm.nih.gov/articles/PMC9491092/)
- [9](https://link.springer.com/rwe/10.1007/978-3-662-65093-6_1311)
- [10](https://www.pnas.org/doi/10.1073/pnas.0811618106)
- [11](https://www.frontiersin.org/journals/astronomy-and-space-sciences/articles/10.3389/fspas.2024.1427260/full)
- [12](https://onlinelibrary.wiley.com/doi/10.1111/j.1945-5100.2012.01400.x)
- [13](https://www.researchgate.net/publication/388496158_Abundant_ammonia_and_nitrogen-rich_soluble_organic_matter_in_samples_from_asteroid_101955_Bennu)
- [14](https://www.nature.com/articles/s41550-024-02472-9)

#### ~google/gemini-pro-latest

Voici ma mise au point argumentée et vérifiée par la littérature primaire et les revues de synthèse récentes pour chacun des trois points de désaccord.

---

### d1 — Statut actuel des hypothèses sur l’origine du choix L
**Position : Révision sur le qualificatif d’« hypothèse dominante », maintien sur la robustesse du couplage stéréochimique ARN-D $\rightarrow$ acides aminés-L.**

Je **révise** l’expression « hypothèse dominante actuelle » employée dans mon résumé final : les autres modèles ont raison de souligner qu’il n’existe **aucun consensus** désignant la chaîne complète *CISS/magnétite $\rightarrow$ ARN-D $\rightarrow$ acides aminés-L* comme hypothèse majoritaire pour la brisure de symétrie initiale. En revanche, je **maintiens** que le transfert chiral terrestre entre sucres/acides nucléiques D et acides aminés L fait l’objet d’une forte convergence expérimentale.

L’examen des revues de synthèse publiées en 2024–2025 confirme que le mécanisme initial reste une question ouverte entre plusieurs pistes concurrentes :
1. **Sur l’effet CISS et la magnétite :** Dans leur revue de référence sur l’effet CISS, Bloom, Waldeck & Naaman (*Chemical Reviews*, 2024, 124, 1950–2005, [lien](https://pubs.acs.org/doi/10.1021/acs.chemrev.3c00661)) écrivent explicitement que l’origine de l’homochiralité *« demeure une question ouverte »* (*remains an open question*) et que le CISS vient seulement d’intégrer ce débat. De même, Ozturk, Sasselov & Sutherland (*PNAS*, 2025, [lien](https://www.pnas.org/doi/10.1073/pnas.2505126122)) reconnaissent que la brisure de symétrie du précurseur RAO sur magnétite *« repose sur davantage d’hypothèses concernant l’agent chiral, le mécanisme et la chimie prébiotique que le modèle de transfert d’information chirale »*.
2. **Existence de pistes terrestres concurrentes sans CISS :** Deng, Yu & Blackmond, dans leur revue de synthèse (*Accounts of Chemical Research*, août 2024, 57, 2234–2244, [lien](https://doi.org/10.1021/acs.accounts.4c00135) ; voir aussi *Nature*, février 2024, [lien](https://www.nature.com/articles/s41586-024-07059-y)), défendent un tout autre mécanisme général d’amplification : la **résolution cinétique couplée à une ligature hétérochirale** en solution, capable d’enrichir simultanément sucres et peptides à partir d’un déséquilibre aléatoire ou local sans recourir à des surfaces magnétiques.
3. **Là où se situe réellement la convergence actuelle :** La revue de synthèse de Mejdrová *et al.* (*Chemistry – An Asian Journal*, 2025, [lien](https://aces.onlinelibrary.wiley.com/doi/10.1002/asia.202401074)) conclut qu’aucun mécanisme physique initial (magnétique, photochimique ou stochastique) ne fait consensus, mais que **l’interdépendance stéréochimique entre ARN-D et acides aminés-L** lors de l’aminoacylation et du transfert peptidique est désormais solidement démontrée par plusieurs équipes indépendantes (Tamura, Sutherland, Richert, Carell, Szostak).

---

### d2 — Ordre de grandeur de la PVED (violation de parité)
**Position : Maintien de l’ordre de grandeur ($\sim 10^{-14}\text{ J/mol}$, soit $\sim 10^{-17}\ k_\text{B}T$ à $300\text{ K}$) pour la moyenne thermique de l’alanine, avec une précision importante sur la valeur par conformère ($\sim 6 \times 10^{-13}\text{ J/mol}$) qui explique l’écart avec la valeur de $10^{-11}\text{ J/mol}$ citée par Claude.**

À $T = 300\text{ K}$, l’énergie thermique molaire vaut $RT = N_\text{A} k_\text{B} T \approx 2\,494\text{ J/mol} \approx 2,5 \times 10^3\text{ J/mol}$. Vérifions les valeurs calculées spécifiquement pour **l’alanine** dans la littérature de référence :

1. **Calculs historiques (Mason & Tranter, *Molecular Physics*, 1985, [lien](https://www.tandfonline.com/doi/abs/10.1080/00268978500102741)) :**
   Ils trouvaient $|\Delta_{\text{pv}} E| \sim 10^{-14}\text{ J/mol}$. Rapporté à $RT = 2,5 \times 10^3\text{ J/mol}$, on obtient :
   $$\frac{|\Delta_{\text{pv}} E|}{RT} \approx \frac{10^{-14}}{2,5 \times 10^3} = 4 \times 10^{-18}\quad (\text{soit } \sim 10^{-17}\text{ à }10^{-18}\ k_\text{B}T)$$
   La cohérence mathématique de mon chiffre initial (et de celui de Grok) avec $k_\text{B}T$ est donc exacte.

2. **Calculs *ab initio* modernes de référence pour l’alanine (Quack et Schwerdtfeger) :**
   À partir de 1998–2000, Bakasov, Ha & Quack ainsi que Schwerdtfeger ont montré que les méthodes anciennes sous-estimaient les énergies de violation de parité d’un à deux ordres de grandeur. Or, pour l’alanine, il faut distinguer **un conformère figé** et **la moyenne de Boltzmann à $300\text{ K}$** :
   * **Pour un conformère isolé à l’équilibre :** La grande revue de référence de Quack, Seyfang & Wichmann (*Chemical Science*, 2022, 13, 10598–10643, Table des molécules chirales, [lien](https://pmc.ncbi.nlm.nih.gov/articles/PMC9491092/)), s’appuyant sur Berger & Quack (*ChemPhysChem*, 2000) et Laerdahl, Wesendrup & Schwerdtfeger (*ChemPhysChem*, 2000), donne pour l’alanine $|\Delta_{\text{pv}} E| = 6,2\text{ aeV}$ ($6,2 \times 10^{-18}\text{ eV/molécule}$). Avec $1\text{ eV/molécule} = 96\,485\text{ J/mol}$, cela correspond exactement à **$0,60\text{ pJ/mol} = 6,0 \times 10^{-13}\text{ J/mol}$**, soit **$\approx 2,4 \times 10^{-16}\ k_\text{B}T$**.
   * **En moyenne thermique de Boltzmann à $300\text{ K}$ :** Berger & Quack (2000) et Wesendrup, Laerdahl & Schwerdtfeger (*J. Phys. Chem. A*, 2003) ont démontré que $\Delta_{\text{pv}} E$ **change de signe** selon l’angle de torsion du groupe carboxyle (certains conformères stabilisent la forme D, d’autres la forme L). Après moyenne de Boltzmann sur les conformères peuplés à $300\text{ K}$, les contributions opposées se compensent partiellement : l’équipe de Schwerdtfeger obtient $\bar{E}_{\text{pv}} \approx -1,0 \times 10^{-20}\ E_\text{h} \approx -2,6 \times 10^{-14}\text{ J/mol}$, soit une différence énantiomérique $|\Delta_{\text{pv}} E| = 2|\bar{E}_{\text{pv}}| \approx \mathbf{5,2 \times 10^{-14}\text{ J/mol}}$ (**$\approx 2,1 \times 10^{-17}\ k_\text{B}T$** ; voir synthèse comparative dans MacDermott *et al.*, *Chirality*, 2009, [lien](https://www.researchgate.net/publication/24205713_Electroweak_Parity-Violating_Energy_Shifts_of_Amino_Acids_The_Conformation_Problem)).

3. **Pourquoi $10^{-11}\text{ J/mol}$ est trop élevé pour l’alanine :**
   Dans le résumé général de Quack *et al.* (2022), la fourchette de $100\text{ aeV}$ à $1\text{ feV}$ ($10^{-11}$ à $10^{-10}\text{ J/mol}$, soit $\sim 4 \times 10^{-15}\ k_\text{B}T$) désigne des petites molécules modèles favorables à la détection spectroscopique (comme $\text{H}_2\text{O}_2$ ou des dérivés soufrés/halogénés), mais Quack précise explicitement dans sa table que la valeur de l’alanine est bien plus faible ($6,2\text{ aeV} = 6 \times 10^{-13}\text{ J/mol}$ hors annulation conformationnelle, et $\sim 5 \times 10^{-14}\text{ J/mol}$ en moyenne à $300\text{ K}$) et dépend fortement du conformère.

---

### d3 — Validité des excès L mesurés dans les météorites anciennes
**Position : Maintien intégral de ma position et de mes chiffres — la L-isovaline de Murchison et l’acide L-aspartique de Tagish Lake (~60 %) sont bien considérés comme indigènes (non dus à une contamination terrestre), et ce que Bennu et Ryugu invalident est l’*universalité* d’un biais chiral spatial.**

Voici les faits établis dans la littérature cosmochimique sur les deux points soulevés :

1. **Les excès de L-isovaline dans Murchison (~18,5 %) sont-ils dus à une contamination terrestre ? Non, ils restent considérés comme indigènes.**
   Contrairement à certains acides aminés *protéinogènes* (comme la L-valine dans un extrait de Bennu ou une fraction de L-aspartate dans Murchison, où une contamination biologique terrestre est soupçonnée ou prouvée), la littérature récente — y compris l’article d’OSIRIS-REx de Glavin *et al.* (*Nature Astronomy*, janvier 2025, [lien](https://www.nature.com/articles/s41550-024-02472-9)) — considère les excès de **L-isovaline** de Murchison ($L_{\text{ee}} = 18,5 \pm 2,6\ \%$) et d’Orgueil ($15,2 \pm 4,0\ \%$) comme authentiquement extraterrestres (Glavin & Dworkin, *PNAS*, 2009, [lien](https://www.pnas.org/doi/10.1073/pnas.0811618106)) pour trois raisons convergentes :
   * **Absence de source terrestre L :** L’isovaline est un acide aminé $\alpha$-dialkylé non protéinogène, indétectable (<10 ppb) dans le sol du site de chute de Murchison, et les rares peptides fongiques terrestres qui en contiennent utilisent majoritairement l’énantiomère **D** (et non L).
   * **Preuve isotopique ($\delta^{13}\text{C}$) :** L’isovaline de Murchison présente un fort enrichissement en $^{13}\text{C}$ et en deutérium typiquement extraterrestre, et les rapports $^{12}\text{C}/^{13}\text{C}$ mesurés séparément sur la D-isovaline et la L-isovaline sont identiques aux incertitudes près (une contamination terrestre aurait appauvri sélectivement le pic L en $^{13}\text{C}$).
   * **Corrélation avec l’altération aqueuse :** Dans les chondrites carbonées, l’excès de L-isovaline corrèle avec le degré d’altération par l’eau liquide sur le corps parent (élevé dans les chondrites très altérées Orgueil CI1 et Murchison CM2, nul/racémique dans les chondrites CR2 primitives non altérées EET 92042 et QUE 99177).
   * **Portée exacte de Bennu et Ryugu :** Comme l’astéroïde Bennu a subi une forte altération aqueuse, Glavin *et al.* (2025) soulignent qu’ils *prévoyaient* d’y trouver un excès de L-isovaline. Sa nature strictement racémique ($\text{D/L} \approx 1$) dans Bennu et Ryugu ne signifie donc pas que la L-isovaline de Murchison était une contamination terrestre, mais démontre que **les corps parents riches en carbone ne portaient pas tous un excès L** : un bombardement météoritique varié n’aurait donc pas livré à la Terre un biais chiral uniforme, ce qui affaiblit fortement l’hypothèse d’un biais solaire universel (en accord avec la nuance de Claude Opus et ma formulation initiale).

2. **Vérification du chiffre de ~60 % dans Tagish Lake et des acides aminés concernés : Le chiffre est exact.**
   Dans l’étude de référence de Glavin *et al.* (*Meteoritics & Planetary Science*, 2012, 47, 1347–1364, [lien](https://onlinelibrary.wiley.com/doi/10.1111/j.1945-5100.2012.01400.x)) — explicitement rappelée dans Glavin *et al.* (*Nature Astronomy*, 2025 : *« substantial L excesses in aspartic and glutamic acids (up to ~60%) measured in some lithologies of the Tagish Lake meteorite »*) :
   * Des excès énantiomériques L de **43 % à 59 %** ont été mesurés pour **l’acide aspartique** (jusqu’à **$58,7 \pm 1,8\ \%$** par GC-MS dans le fragment 11h) et de **51 % à 55 %** pour **l’acide glutamique** ($55,1 \pm 3,6\ \%$ dans 11h), alors que **l’alanine** dans les mêmes extraits était quasi **racémique** ($\text{D} \approx \text{L}$).
   * Les mesures isotopiques $\delta^{13}\text{C}$ de l’acide D-aspartique et de l’acide L-aspartique dans Tagish Lake 11h tombent toutes deux très en dehors des valeurs biologiques terrestres (avec un $\delta^{13}\text{C}$ nominalement aussi élevé voire supérieur pour la forme L que pour la forme D), excluant une contamination terrestre pour l’acide aspartique. Cet écart entre acide aspartique/glutamique (~50–60 % d’excès L) et alanine (racémique) s’explique par la cristallisation : l’acide aspartique et l’acide glutamique forment des cristaux conglomérats permettant une amplification de type Viedma en phase aqueuse sur l’astéroïde parent, tandis que l’alanine forme des cristaux racémiques. *(Note : un excès de L-sérine jusqu’à 80,5 % avait aussi été relevé dans le fragment 5b, mais sans mesure isotopique $\delta^{13}\text{C}$ permettant de confirmer son caractère indigène).*

<details><summary>Outils utilisés</summary>

- `openrouter:web_search` — "parity-violating energy difference" alanine "J/mol" OR "J mol" Quack Schwerdtfeger

- `openrouter:web_search` — "Tagish Lake" "60%" enantiomeric excess amino acids aspartic Glavin 2012

- `openrouter:web_search` — Glavin 2025 Bennu "isovaline" Murchison racemic "Nature Astronomy"

- `openrouter:web_search` — homochirality origin review 2024 OR 2025 CISS magnetite consensus Blackmond OR Meierhenrich OR Sallembien OR Tamura

- `openrouter:web_search` — "Murchison" "isovaline" "indigenous" OR "isotopic" Glavin Dworkin 2009 PNAS "aqueous alteration"

- `openrouter:web_search` — Blackmond 2024 Nature homochirality OR "Biological homochirality" review 2024 2025 consensus

- `openrouter:web_search` — "Kinetic Resolution as a General Approach to Enantioenrichment in Prebiotic Chemistry" Blackmond DOI OR "Accounts of Chemical Research"

- `openrouter:web_search` — Quack "parity violation" alanine "10-14" OR "10-11" "J mol" "Angewandte" OR "Chemical Science" 2022

</details>

Sources :
- [A Debate on the Parity-Violating Energy Difference of D-and L-Alanine](https://www.whxb.pku.edu.cn/EN/Y2002/V18/I10/871)
- [Microsoft Word - PRL.DOC](https://export.arxiv.org/pdf/physics/0211099v2.pdf)
- [The parity violating energy differences between the enantiomers of α-amino acids](https://www.tandfonline.com/doi/abs/10.1080/00268978500102741)
- [(PDF) Electroweak Parity-Violating Energy Shifts of Amino Acids: The “Conformation Problem”](https://www.researchgate.net/publication/24205713_Electroweak_Parity-Violating_Energy_Shifts_of_Amino_Acids_The_Conformation_Problem)
- [Parity Violation in Chiral Molecules](https://www.chimia.ch/chimia/article/download/2005_530/3317/14002)
- [Unusual nonterrestrial lproteinogenic amino acid excesses in the Tagish Lake meteorite](https://earthsciences.gsfc.nasa.gov/sed/content/uploadFiles/publication_files/GLAVIN_et_al-2012-Meteoritics_&_Planetary_Science.pdf)
- [Unusual nonterrestrial <sc>l</sc>‐proteinogenic amino acid excesses in the Tagish Lake meteorite - GLAVIN - 2012 - Meteoritics & Planetary Science - Wiley Online Library](https://onlinelibrary.wiley.com/doi/10.1111/j.1945-5100.2012.01400.x)
- [http://www.npg.nature.com/articles/s41550-024-02472-9.pdf](http://www.npg.nature.com/articles/s41550-024-02472-9.pdf)
- [Enrichment of Non-Terrestrial L-Proteinogenic Amino Acids by Aqueous Alteration on the Tagish Lake Meteorite Parent Body](https://ntrs.nasa.gov/api/citations/20120008685/downloads/20120008685.pdf)
- [Unusual nonterrestrial l ‐proteinogenic amino acid excesses in the Tagish Lake meteorite](https://doi.org/10.1111/j.1945-5100.2012.01400.x)
- [Abundant ammonia and nitrogen-rich soluble organic matter in samples from asteroid (101955) Bennu | Nature Astronomy](https://www.nature.com/articles/s41550-024-02472-9)
- [Abundant ammonia and nitrogen-rich soluble organic matter in samples from asteroid (101955) Bennu](https://ntrs.nasa.gov/api/citations/20250001355/downloads/GlavinAbundantSTI.pdf)
- [Fig. 6: Relative abundances and total concentrations of amino acids and percentage of l-isovaline enantiomeric excesses measured by liquid chromatography mass spectrometry in Bennu (OREX-803001-0) compared with Ryugu (A0106) and selected CCs. | Nature Astronomy](https://www.nature.com/articles/s41550-024-02472-9/figures/6)
- [Abundant ammonia and nitrogen-rich soluble organic matter in samples from asteroid (101955) Bennu](https://science.gsfc.nasa.gov/sed/content/uploadFiles/publication_files/Glavin%20Dworkin%202025.pdf)
- [Sample Return Missions:](https://astrobion.on.br/presentations/Aponte-Brazil%20day%204.pdf)
- [Life’s homochirality: Across a prebiotic network | PNAS](https://www.pnas.org/doi/10.1073/pnas.2505126122)
- [Step‐by‐Step Towards Biological Homochirality – from Prebiotic Randomness To Perfect Asymmetry - Mejdrová - 2025 - Chemistry – An Asian Journal - Wiley Online Library](https://aces.onlinelibrary.wiley.com/doi/10.1002/asia.202401074)
- [Homochirality Emergence: A Scientific Enigma with Profound Implications in Origins of Life Studies](https://www.mdpi.com/2073-8994/17/3/473)
- [Chiral Induced
Spin Selectivity | Chemical Reviews | ACS Publications](https://pubs.acs.org/chreay/article/124/4/1950/154894/Chiral-Induced-Spin-Selectivity)
- [On the origins of life’s homochirality: Inducing enantiomeric excess with spin-polarized electrons | PNAS](https://www.pnas.org/doi/10.1073/pnas.2204765119)
- [Enrichment of the amino acid l-isovaline by aqueous alteration on CI and CM meteorite parent bodies | PNAS](https://www.pnas.org/doi/10.1073/pnas.0811618106)
- [Enrichment of the amino acid L-isovaline by aqueous alteration on CI and CM meteorite parent bodies](https://earthsciences.gsfc.nasa.gov/sed/content/uploadFiles/publication_files/GlavinDworkin2009.pdf)
- [The effects of parent body processes on amino acids in carbonaceous chondrites](https://onlinelibrary.wiley.com/doi/10.1111/j.1945-5100.2010.01132.x)
- [Meteoritic Amino Acids: Diversity in Compositions Reflects Parent Body Histories](https://pmc.ncbi.nlm.nih.gov/articles/PMC4919777/)
- [Enrichment of the amino acid L-isovaline by aqueous alteration on CI and CM meteorite parent bodies - PubMed](https://pubmed.ncbi.nlm.nih.gov/19289826/)
- [Symmetry breaking and chiral amplification in prebiotic ligation reactions | Nature](https://www.nature.com/articles/s41586-024-07059-y)
- [The astrochemical evolutionary traits of phospholipid membrane homochirality | Nature Reviews Chemistry](https://www.nature.com/articles/s41570-024-00627-w)
- [Kinetic Resolution as a General Approach to Enantioenrichment in Prebiotic Chemistry - PubMed](https://pubmed.ncbi.nlm.nih.gov/39115809/)
- [Life’s homochirality: Across a prebiotic network | PNAS](https://www.pnas.org/doi/abs/10.1073/pnas.2505126122)
- [Kinetic Resolution as a General Approach to Enantioenrichment in Prebiotic Chemistry](https://doi.org/10.1021/acs.accounts.4c00135)
- [Volume 57 Issue 16 | Accounts of Chemical Research | ACS Publications](https://pubs.acs.org/achre4/issue/57/16)
- [Article - Kinetic Resolution as a General Approach to Enantioenrichment in Prebiotic Chemistry. - Nutrition Evidence Database](https://nutrition-evidence.com/article/511539/kinetic-resolution-as-a-general-approach-to-enantioenrichment-in-prebiotic-chemistry)
- [Donna G. Blackmond | Scholar Profiles and Rankings | ScholarGPS](https://scholargps.com/scholars/37343026478774/donna-g-blackmond)
- [‪Min (Neal) Deng‬ - ‪Google Scholar‬](https://scholar.google.com/citations?hl=en&user=2tTBLGYAAAAJ)
- [Perspectives on parity violation in chiral molecules: theory, spectroscopic experiment and biomolecular homochirality](https://pmc.ncbi.nlm.nih.gov/articles/PMC9491092/)
- [Parity Violation in Chiral Molecules: From Theory towards Spectroscopic Experiment and the Evolution of Biomolecular Homochirality](https://www.ir.ethz.ch/EPV_papers/MQ455_Nobel_symposium_proceedings_reprint_ParityViolation_in_ChiralMolecules_Quack2023.pdf)
- [Molecular Parity Violation and Chirality: The Asymmetry of Life and the Symmetry Violations in Physics](https://www.ir.ethz.ch/preprints/MQ354%20Quack%20Kanazawa%20Workshop.pdf)
- [Structure and Dynamics of Chiral Molecules](https://www.ir.ethz.ch/EPV_papers/MQ100%20Structure%20and%20dynamics%20of%20chiral%20molecules.pdf)
- [(IUCr) Comments on `Hydrogen bonds in crystalline D-alanine: diffraction and spectroscopic evidence for differences between enantiomers'](https://journals.iucr.org/m/issues/2018/05/00/fs5163/)

### Synthèse

# Pourquoi les acides aminés ont-ils tous la même chiralité ?

## Réponse

D'abord une précision : les acides aminés ne sont **pas tous** de la même chiralité. Ce sont ceux des **protéines** qui le sont : ils sont tous de forme **L**. La glycine fait exception, car elle n'a pas de carbone asymétrique et n'a donc pas de chiralité. Des acides aminés **D** existent aussi dans le vivant, mais le ribosome ne les incorpore pas dans les protéines. On en trouve dans la paroi des bactéries (D-alanine, D-glutamate), dans certains antibiotiques peptidiques, et dans le cerveau, où la D-sérine sert de signal chimique ([PMC6851308](https://pmc.ncbi.nlm.nih.gov/articles/PMC6851308/)). Remarque de vocabulaire : « L » décrit une forme dans l'espace, pas le sens dans lequel la molécule fait tourner la lumière. Dans l'autre système de notation (R/S), la L-cystéine est même classée R.

La question en contient deux, qui ont des réponses très différentes.

**1. Pourquoi une seule chiralité plutôt qu'un mélange ? Cette partie est bien comprise.**
- **Repliement.** Les hélices α et les feuillets β ne sont réguliers que si tous les résidus ont la même chiralité. Insérer des formes D au hasard casse cette géométrie et empêche de former des sites actifs stables.
- **Explosion du nombre de variantes.** Sans tri chiral, une chaîne de 100 résidus pourrait exister sous environ 2¹⁰⁰ ≈ 10³⁰ formes stéréochimiques différentes. Aucune fonction ne serait reproductible.
- **Reconnaissance.** Les enzymes, les enzymes qui chargent les ARN de transfert et le ribosome distinguent les deux formes. Des mécanismes de correction éliminent même les acides aminés D chargés par erreur.
- **Blocage croisé.** Joyce et ses collègues (1984) ont montré que la copie chimique de l'ARN est bloquée quand on ajoute des nucléotides de la chiralité opposée. Un mélange 50/50 se sabote lui-même.
- **Verrouillage évolutif.** Une fois installé le système « protéines L + sucres D de l'ARN et de l'ADN », en changer exigerait de refaire toute la machinerie d'un coup. Ce choix était déjà figé chez l'ancêtre commun de tous les êtres vivants (LUCA).

**2. Comment un petit déséquilibre devient-il total ? C'est démontré en laboratoire.**
Plusieurs mécanismes peuvent transformer un excès infime en une forme quasi pure :
- le modèle autocatalytique de Frank (1953) ;
- la réaction de Soai (1995) ;
- le mûrissement de Viedma (2005), par broyage de cristaux en solution ;
- les effets de solubilité et de cristallisation (Breslow, Blackmond) ;
- la résolution cinétique prébiotique (Deng, Yu et Blackmond, [Acc. Chem. Res. 2024](https://doi.org/10.1021/acs.accounts.4c00135) ; [Nature 2024](https://www.nature.com/articles/s41586-024-07059-y)).

On ne sait pas lequel a réellement joué sur la Terre primitive.

**3. Pourquoi L plutôt que D ? Personne ne le sait.**
Les pistes principales :
- **Le hasard, puis l'amplification** : un « pile ou face ». Dans ce cas, une vie apparue ailleurs pourrait être de forme D.
- **L'effet CISS sur de la magnétite** : les électrons dont le spin est orienté interagissent différemment avec chaque forme. Ozturk, Sasselov et Sutherland ont obtenu un excès de 35 à 60 % d'un précurseur de l'ARN, puis des cristaux d'une seule forme ([Sci. Adv. 2023](https://www.science.org/doi/10.1126/sciadv.adg8274) ; [PNAS 2025](https://www.pnas.org/doi/10.1073/pnas.2505126122)). L'ARN D aurait ensuite transmis la forme L aux acides aminés, ce qui va dans le sens des résultats de Tamura et Schimmel (2004) et de Szostak ([JACS 2025](https://pubs.acs.org/jacsat/article/147/23/19539/3737711/Stereoselectivity-of-Aminoacyl-RNA-Loop-Closing)).
- **La lumière ultraviolette polarisée circulairement** dans les régions où se forment les étoiles.
- **Un apport par les météorites** : par exemple un excès de L-isovaline dans Murchison.
- **La violation de la parité par l'interaction faible**, presque certainement trop faible pour avoir compté (voir plus bas).

Fait récent important : les échantillons des astéroïdes **Bennu** (OSIRIS-REx) et **Ryugu** (Hayabusa2), rapportés sans contamination terrestre, contiennent des acides aminés chiraux en mélange **racémique**, c'est-à-dire 50/50 ([Glavin et al., Nature Astronomy 2025](https://www.nature.com/articles/s41550-024-02472-9) ; [Ryugu, J. Chromatogr. Open 2024](https://doi.org/10.1016/j.jcoa.2024.100134)). Cela affaiblit l'idée d'un biais L universel apporté par les impacts.

**En résumé :** la vie a besoin d'une seule chiralité, c'est quasi certain. Le choix précis de la forme L reste l'un des grands problèmes ouverts de l'origine de la vie. Pour trancher entre hasard et biais physique, il faudrait trouver une seconde forme de vie apparue indépendamment, par exemple sur Mars, Europe ou Encelade.

---

## Points de consensus

Les quatre modèles (Claude, GPT, Gemini, Grok) s'accordent sur les points suivants :
- les protéines sont faites d'acides aminés L, la glycine n'a pas de chiralité, et des acides aminés D existent dans la nature ;
- avoir une seule chiralité est une nécessité fonctionnelle (repliement, reconnaissance, verrouillage évolutif) ;
- des mécanismes d'amplification non biologiques sont démontrés en laboratoire ;
- le choix de L plutôt que D reste une question ouverte ;
- les données de Bennu et Ryugu affaiblissent l'hypothèse d'un ensemencement L venu de l'espace.

## Divergences et comment elles ont été résolues

**1. Le scénario CISS → ARN D → acides aminés L est-il l'« hypothèse dominante » ?**
- Gemini l'affirmait au départ, et il **a révisé sa position**. Il reconnaît qu'aucune revue ne parle de consensus. La revue sur le CISS de Bloom, Waldeck et Naaman ([Chem. Rev. 2024](https://pubs.acs.org/doi/10.1021/acs.chemrev.3c00661)) parle d'une question encore ouverte. Les auteurs de l'hypothèse eux-mêmes admettent qu'elle repose sur davantage de suppositions que d'autres modèles ([PNAS 2025](https://pnas.org/doi/10.1073/pnas.2505126122)).
- Claude et Grok ont maintenu leur position. Ils reconnaissent que certaines revues jugent le CISS « le plus convaincant » pour les nucléotides ([Progress in Chemistry 2025](https://hxjz.magtechjournal.com/EN/10.7536/PC240806) ; [Wu et Su](https://www.sciengine.com/doi/pdf/E10BB8F427014828A628E24051CF2413)). Mais ils notent plusieurs limites :
  - l'effet n'a pas été démontré sur les acides aminés eux-mêmes ;
  - d'autres programmes de recherche, sans magnétite, sont actifs (Blackmond) ;
  - le chimiste Fuchter juge les incertitudes encore trop grandes ([C&EN 2026](https://cen.acs.org/articles/104/web/2026/05/closer-understanding-origins-biological-homochirality.html)).
- **Conclusion :** le CISS est la piste terrestre la plus développée expérimentalement, mais elle n'est pas dominante.

**2. L'ordre de grandeur de la violation de parité (PVED)**
- Claude **a corrigé sa valeur**. Les 10⁻¹¹ J/mol qu'il citait correspondent à la fourchette générale donnée par Quack pour les molécules chirales, pas à la valeur calculée pour l'alanine ([Chem. Sci. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9491092/)).
- Les trois modèles ont convergé vers la même fourchette pour l'alanine :
  - environ 10⁻¹⁴ J/mol en moyenne thermique, selon Mason et Tranter ([Mol. Phys. 1985](https://www.tandfonline.com/doi/abs/10.1080/00268978500102741)) et Schwerdtfeger ;
  - jusqu'à environ 10⁻¹³ J/mol pour certaines conformations, avec des méthodes plus récentes.
- L'énergie d'agitation thermique RT vaut environ 2,5 kJ/mol à 300 K. Cette différence en représente donc environ 10⁻¹⁷ à 10⁻¹⁶, une fraction négligeable.
- Point important : le **signe** de l'effet change selon la conformation de la molécule. Il n'existe donc pas de préférence robuste pour la forme L ([MacDermott et al.](https://www.researchgate.net/publication/24205713_Electroweak_Parity-Violating_Energy_Shifts_of_Amino_Acids_The_Conformation_Problem)).

**3. Les excès de forme L mesurés dans les météorites sont-ils dus à une contamination ?**
- Grok **a révisé sa position**. Les excès de L-isovaline de Murchison (18,5 ± 2,6 %) et d'Orgueil (15,2 ± 4,0 %) sont considérés comme d'origine météoritique ([Glavin et Dworkin, PNAS 2009](https://www.pnas.org/doi/10.1073/pnas.0811618106)). Trois arguments :
  - l'isovaline est quasi absente sur Terre, et absente du sol du site de chute ;
  - la composition isotopique (δ¹³C) des deux formes est extraterrestre ;
  - l'excès augmente avec l'altération par l'eau sur l'astéroïde d'origine ([MAPS 2021](https://onlinelibrary.wiley.com/doi/10.1111/maps.13451)).
- Le soupçon de contamination concerne surtout les acides aminés que la vie terrestre utilise, comme le glutamate de Murchison.
- Le chiffre de **~60 % pour Tagish Lake**, avancé par Gemini, a été confirmé, avec une précision : il concerne l'**acide aspartique et l'acide glutamique** (43 à 59 %), pas l'isovaline (environ 7 % ou 0 % selon l'échantillon). Les mesures isotopiques confirment une origine météoritique, et l'excès s'expliquerait par une amplification lors de la cristallisation ([Glavin et al., MAPS 2012](https://onlinelibrary.wiley.com/doi/10.1111/j.1945-5100.2012.01400.x)).
- **Conclusion :** Bennu n'invalide pas les mesures anciennes. Il montre que les excès L varient d'un astéroïde à l'autre et ne sont pas universels.

## Incertitudes restantes

- **Le transfert ARN D → acides aminés L est-il automatique ?** Gemini le présente comme solidement démontré (Tamura, Szostak, [Mejdrová et al. 2025](https://aces.onlinelibrary.wiley.com/doi/10.1002/asia.202401074)). Grok cite pourtant des travaux (Kenchel et al., *Nat. Commun.* 2024) où des ribozymes D favorisent aussi bien des acides aminés L que D ([NASA](https://www.nasa.gov/science-research/planetary-science/astrobiology/nasa-mystery-of-lifes-handedness-deepens/)). Ce couplage est plausible, mais pas universel.
- **Le rôle de la lumière polarisée.** Claude estime que le lien entre excès et altération par l'eau rend la lumière UV polarisée peu probable comme mécanisme *principal*. Elle pourrait néanmoins avoir créé le petit excès initial que l'eau aurait ensuite amplifié. Ce point n'est pas tranché.
- **Le CISS sur la Terre primitive.** Il est démontré en laboratoire, mais sur des surfaces naturelles l'aimantation n'est pas uniforme, et l'excès produit serait probablement plus faible.
- **Hasard ou biais physique ?** La question reste indécidable avec les données actuelles. Seule la découverte d'une biochimie apparue indépendamment pourrait trancher.

---
