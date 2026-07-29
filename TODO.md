# TODO — šta je preostalo

Status: Faze 1–3 iz plana gotove (scaffold, layout, stilovi, stranice, kontakt forma, redirekti). Kod je na GitHub-u: https://github.com/VukasinTheProgramer/boskov-sajt

## 1. Pravi sadržaj (zameniti placeholder podatke)

- [ ] **Kontakt podaci** — `src/data/site.ts`: pravi telefon, email, adresa, Google Maps embed URL (sad stoji Beograd dummy)
- [ ] **Web3Forms ključ** — `src/data/site.ts` → `web3formsAccessKey`. Besplatan ključ: https://web3forms.com (unese se email, stigne ključ). Bez ovoga forma ne šalje.
- [ ] **Pravi proizvodi** — `src/data/products.ts`: sad su 4 izmišljena modela. Zameniti pravim nazivima, opisima, cenama, karakteristikama.
- [ ] **Fotografije proizvoda** (~20 kom) — ubaciti u `src/assets/images/`, upisati putanje u `images` polje svakog proizvoda, pa zameniti placeholder (inicijali) pravim `<Image>` komponentama u `ProductCard.astro` i `products/[id].astro`
- [ ] **Favicon** — još je default Astro ikonica (`public/favicon.svg`)
- [ ] **O nama tekst** — `src/pages/about.astro`: generički tekst, dopisati pravu priču firme

## 2. Lansiranje (Faza 4 iz plana)

- [ ] **Vercel** — povezati GitHub repo (vercel.com → Add New Project → import `boskov-sajt`). Astro se auto-detektuje, bez konfiguracije. Svaki push na `main` → auto deploy.
- [ ] **Domen** — kupiti (~€10–15/god) i povezati u Vercel podešavanjima
- [ ] **Test na mobilnom** — proći sve stranice na telefonu
- [ ] **Lighthouse provera** — Chrome DevTools → Lighthouse tab, ciljati 90+ na Performance/SEO
- [ ] **Google Search Console** — dodati sajt, submitovati sitemap (dodati `@astrojs/sitemap` integraciju pre toga: `npx astro add sitemap`)

## 3. Kasnije (opciono, iz plana)

- Poručivanje bez plaćanja (forma → email)
- Pun e-commerce (Snipcart ili serverless)
- Višejezičnost (srpski/engleski, Astro i18n)

## Kako se pokreće lokalno

```bash
nvm use 22
npm run dev     # http://localhost:4321
```
