# GEFEST — portfolio demo (Nord Blank)

> Poznámka k jazyku: dokumentace k tomuto projektu je v češtině (interní konvence agentury Nord Blank), i když samotný obsah webu je ukrajinsky — GEFEST je reálná realitní a stavební agentura působící v Karpatech u Verchovyny na Ukrajině.

Jednostránkový (resp. 5stránkový) prezentační web pro realitně-stavební agenturu: prodej pozemků a nemovitostí, architektonické projektování a realizace staveb. Postaveno jako ukázková zakázka pro portfolio Nord Blank a nasazeno na `gefest.nordblank.cz` — **nejde o produkční web skutečné firmy GEFEST**, jen o demo její prezentace.

## Spuštění lokálně

```bash
npm install
npm run dev
```

Web poběží na `http://localhost:3000` (nebo na portu podle proměnné `PORT`, např. `PORT=3411 npm run dev`).

Další příkazy:

```bash
npm run build   # produkční build
npm run lint    # ESLint (next/core-web-vitals)
npm run start   # spuštění produkčního buildu
```

## Kde je obsah

Veškerý textový obsah webu (nemovitosti, kategorie projektování, tým, kontaktní údaje firmy) je v jednom souboru:

- `src/lib/site-data.ts` — pole `properties` (nabídky nemovitostí/pozemků), `designCategories` (kategorie projektování), `team` (tým), objekt `company` (název, adresa, telefon, e-mail, sociální sítě, otevírací doba).

Needeveloper úpravu obsahu (nová nemovitost, změna ceny, jiný text v sekci) provede úpravou příslušného objektu/položky v tomto souboru — struktura je čitelná i bez znalosti TypeScriptu (klíč: hodnota v uvozovkách). Po uložení stačí redeploy na Vercelu.

Jednotlivé stránky (layout, nadpisy, sekce) jsou v `src/app/*/page.tsx`, ale ty obsahují především strukturu, ne text k úpravě.

## Kam chodí poptávky z formuláře

Formulář na `/kontakty` odesílá POST na `src/app/api/kontakty/route.ts`. Ten:

1. ověří rate-limit (`src/lib/rate-limit.ts` — max 3 požadavky / 10 minut na IP) a honeypot pole `website`,
2. zvaliduje vstup (`src/lib/validate.ts`),
3. zavolá `notifyInquiry()` z `src/lib/notify.ts`, který pošle e-mail přes [Resend](https://resend.com).

Chování řídí dvě proměnné prostředí (`src/lib/env.ts`):

| Proměnná | Účel |
|---|---|
| `RESEND_API_KEY` | API klíč Resend pro odeslání e-mailu |
| `CONTACT_NOTIFY_EMAIL` | Adresa, na kterou se poptávky kopírují |

**Důležité:** pokud některá z těchto proměnných chybí, e-mail se **neodešle** — poptávka se pouze zaloguje do serverové konzole (`console.log`). Vědomě zde není žádný natvrdo zapsaný fallback na reálnou schránku GEFEST (`info@gefest.com.ua` je jen zobrazený kontakt na stránce, ne příjemce technických poptávek) — tohle je portfolio demo, ne ostrý web klienta. Pro reálné doručování poptávek nastav obě proměnné ve Vercel projektu na adresu, kterou vlastní/hlídá agentura (např. schránka Nord Blank), ne na scrapnutý kontakt firmy z dema.

## Decisions

- **Next.js App Router + TypeScript** — standardní volba pro nové marketingové weby v agentuře, dobrý výchozí SEO (metadata API, `sitemap.ts`, `robots.ts`) a snadné nasazení na Vercel bez extra konfigurace.
- **Resend pro e-mail** — jednoduché API, funguje bez vlastní SMTP infrastruktury, stejný vzor jako v sesterském projektu `citadela` (`src/lib/notify.ts` + `src/lib/env.ts`), takže se dá znovupoužít napříč zakázkami.
- **Jednojazyčný ukrajinský web bez i18n frameworku** — na rozdíl od českých restauračních projektů (kde `next-intl` dává smysl kvůli CZ/EN mutacím) je GEFEST cílený čistě na ukrajinský trh v jednom jazyce. Přidávat i18n vrstvu pro jeden jazyk by byla zbytečná komplexita — text je přímo v `site-data.ts` a v komponentách.
