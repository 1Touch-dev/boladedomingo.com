# Progress

## Works

`yarn lint` and `yarn build` passed (41 static pages). `/en`, `/pt`, and `/es` redirect in middleware.

Launch desk for Bola de Domingo / `boladedomingo.com`.

- Home is a sports-news front: ticker, lead story, headline rail, stat strip, note cards, fixtures, Taça de Domingo table, category grid
- Sections: notícias, praças, tardes, calendário, resultados, categorias, sobre, contato, privacidade, termos
- Local search over praças, tardes, and notes
- Favicon and Open Graph image with BD
- Masthead mark is now an inline premium `BD` block in `SiteShell`; generated assets remain for icon/share surfaces
- Canonical `pt-BR` + `x-default`, sitemap, robots, RSS, llms.txt, NewsArticle JSON-LD, manifest
- Google Analytics tag `G-2N66EYN8XN` on every page (`site.gaId`, root layout)
- `/en`, `/pt`, `/es` 308 to the unprefixed path
- Newsletter client posts to the Brazil CMS `/subscriptions/subscribe`
- Footer signup uses React Hook Form (`useForm`, `register`, `isSubmitting`)
- News catalog: `GET /ai-articles?targetWebsite=boladedomingo.com` on `api.boladedomingo.com`. Home, notícias, categorias, search, sitemap, and RSS use it. No local article fallback remains.
- Search box debounces, then `GET /api/search?search=` reads `/ai-articles?search=`. Praças, tardes, and seções still filter locally.
- Article route is `force-dynamic` with `dynamicParams`. It loads sentiment events before `ReaderReaction`.
- CMS HTML is not ISR-cached: layout has no `revalidate`, article fetches are `no-store`, and document routes send `Cache-Control: no-store`. Public HTML changes after the next deploy.
- Fixtures catalog: `GET /football/matches?website=boladedomingo.com` on `api.boladedomingo.com`. Home, calendário, resultados, praça pages, tarde pages, and live-derived tables use it. No local fixture fallback remains.
- Static taxonomy for praças, tardes, and categorias lives in `src/data/taxonomy.ts`.
- Removed non-core API extras: editorial hero, partner banner placements, popup banners, and reader reaction/sentiment.
- Husky 9.1.7 with `yarn precommit`
- Memory bank and `.cursorrules`

## Left

- IndexNow key in CMS `indexNowKeys.ts`, then set `INDEXNOW_KEY` so `/indexnow-key.txt` and `submitIndexNow` go live
- Add live endpoints for praça/tarde/category descriptors if the CMS starts owning that taxonomy too

## Known

- Empty Postman sections (`meta.total` 0) still return the CMS fallback feed. The site shows that feed only on pages with no classified notes (tarde, bastidores, tardes). Classified feeds stay in front on domingo, copa, seleção, mercado, praças, calendário, and resultados.

- Scores are the desk's own signed praças and tardes. They are not a CBF, Brasileirão, Copa do Brasil, Libertadores, or club table.
- No named rosters.
