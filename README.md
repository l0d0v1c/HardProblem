# HardProblem

**Site : <https://l0d0v1c.github.io/HardProblem/>**

Page statique (GitHub Pages) qui interroge un panel de modèles frontière via [OpenRouter](https://openrouter.ai), puis confie à un modèle synthétiseur la comparaison de leurs réponses, la relance des modèles sur leurs divergences et la rédaction d'une synthèse.

## Exemple

[*Pourquoi les acides aminés sont-ils tous de même chiralité ?*](examples/homochiralite-acides-amines.md) : export Markdown complet d'un tour réel. Synthétiseur `anthropic/claude-opus-5.5`, panel `anthropic/claude-opus-5.5`, `openai/gpt-5.6-sol`, `~google/gemini-pro-latest`, `x-ai/grok-4.7`, avec recherche web et une relance, pour un coût de 2,82 $. Le synthétiseur a relevé trois divergences, sur le statut de l'hypothèse CISS, l'ordre de grandeur de la violation de parité et les excès L des météorites. Gemini, Claude et Grok ont chacun révisé une position lors des relances.

## Déroulé d'un tour

1. **Panel** : chaque modèle frontière (2 à 4) reçoit la question et l'historique du dialogue, et répond indépendamment, en parallèle.
2. **Analyse des écarts** : le synthétiseur renvoie en JSON le consensus et les divergences substantielles (au plus *N*, réglable), chacune avec une question de résolution.
3. **Relances** : chaque modèle concerné reçoit une seule relance qui regroupe ses points de désaccord et les positions des autres modèles. Il maintient ou révise sa position. Le nombre de tours de relance se règle de 0 à 2.
4. **Synthèse** : le synthétiseur rédige la réponse finale, puis le consensus, les divergences résolues (qui a changé d'avis, et pourquoi) et les incertitudes restantes.

L'utilisateur peut ensuite poser une nouvelle question. L'historique transmis aux modèles se compose des questions et des synthèses précédentes.

## Outils

Les appels passent par l'API **Responses** d'OpenRouter (`POST /api/v1/responses`, en streaming), avec les *server tools* :

- `openrouter:web_search` : recherche web, avec les citations affichées sous chaque carte ;
- `openrouter:shell` : sandbox hébergée (bêta), `engine: "openrouter"`, sans accès réseau par défaut, facturée environ 0,0001 $/s avec un minimum de 30 s par conteneur démarré ([doc](https://openrouter.ai/docs/guides/features/server-tools/shell)).

## Clé et données

- La clé est saisie dans *Réglages*. Elle reste en `sessionStorage`, ou en `localStorage` si vous cochez « Mémoriser ». Elle n'est envoyée qu'à `openrouter.ai`.
- Le dialogue est sauvegardé en `localStorage`, et s'exporte en **Markdown** (lisible : réponses, outils, sources, analyses, relances, synthèses) ou en **JSON** (complet et réimportable pour reprendre le dialogue).
- Aucun serveur intermédiaire, aucune dépendance distante : `marked` 18.4.0 et `DOMPurify` 3.5.1 sont embarqués dans `vendor/`.

## Développement

```bash
npm test                 # moteur d'orchestration contre un mock OpenRouter (node --test)
node tests/browser.mjs   # bout en bout dans Chrome headless contre le mock
python3 -m http.server   # servir la page en local : http://localhost:8000
```

## Publication

Settings → Pages → *Deploy from a branch* → `main` / `(root)`.
