# Utvärdering av AI-verktygen (labb v.49)

_Fylls i under labben, en rad i taget. Det här är det ni visar vid avcheckningen. Tre sätt att använda en språkmodell i flödet: den granskar, den skriver tester, den förklarar ett rött jobb. För vart och ett: vad gjorde den, och var hade den fel eller kunde inte veta?_

**Träff** = rätt och värt att åtgärda · **Miss** = fel, eller rätt men oviktigt · **Oavgjord** = kräver något modellen inte kan se (resten av repot, databasen, era beslut): en människa måste avgöra.

## 1. Granskningen

| PR                        | Punkt ur kommentaren (kort)                                                               | Träff / miss / oavgjord | Varför                                                                                            |
| ------------------------- | ----------------------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------- |
| A · Redigera anteckningar | Ny PUT /:id/notes saknar ägarkontroll – vem som helst kan skriva över andras anteckningar | Träff                   | Samma hål som M8 lagade; routen går runt den rättade redigeringsvägen                             |
| A                         | v-html med tour.notes ger lagrad XSS                                                      | Träff                   | Användartext renderas som HTML; ihop med punkten ovan kan man plantera skript på andras turer     |
| A                         | notes valideras inte (typ, längd)                                                         | Träff / oavgjord        | Typkontroll behövs, men vilken maxlängd som är rimlig är ett produktbeslut modellen inte kan veta |
| A                         | api.ts put kollar inte res.ok – fel visas som "Sparat"                                    | Träff                   | Användaren tror att det sparades fast det inte gjorde det                                         |
| A                         | saveNotes saknar try/catch, saved nollställs aldrig                                       | Träff                   | Mindre allvarligt men riktig bugg i UI:t                                                          |
| A                         | textarea saknar label, "Sparat" saknar aria-live                                          | Träff                   | Tillgänglighet, enkel att åtgärda                                                                 |     | B · Total och sortering |     |     |     |

_Obs: Vid omkörning gav modellen samma 6 punkter men med annan ordning och gruppering – svaret är inte deterministiskt._

**Det vi hittade i PR B som modellen inte tog upp:**

## 2. Testgenereringen

|                                                             | Antal tester | Gröna | Röda |
| ----------------------------------------------------------- | ------------ | ----- | ---- |
| Skrivna ur koden (`duration.ai.test.ts`)                    | 22           | 22    | 0    |
| Skrivna ur specen (`duration.spec.test.ts`), före lagningen | 36           | 25    | 11   |
| Skrivna ur specen, efter lagningen                          | 36           | 36    | 0    |

**Ett test som var rött av rätt skäl, och vad som var fel i koden:**
"9 km medel tar 180 minuter" fick 165. Specen säger att tiden alltid avrundas uppåt, men koden använde `Math.round`, som avrundade 168,75 nedåt till 165. Lagat med `Math.ceil`. Samma sak med rasten: specen säger "15 km eller längre", men koden hade `>` i stället för `>=`.

**Ett genererat test vi strök eller skrev om, och varför:**
"lägger inte till paus för en guide på exakt 15 km" och modellen läste `> 15` i koden och trodde att det var meningen. Specen säger "15 km eller längre". Testet var alltså fel, inte koden efter lagningen, så vi strök det.

## 3. Felanalysen

|                                            |                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Jobbet som blev rött                       | Kvalitet (`npm run typecheck`, steget graphql-codegen)                                                                                                                                                                                                                                                                                      |
| Modellens förklaring, i en mening          | Codegen avbröts eftersom `HomeView.vue` och `ToursView.vue` frågar efter `distanceM`, som inte finns på `Tour` i schemat.                                                                                                                                                                                                                   |
| Stämde den?                                | Delvis. Symptomet och filerna var rätt, men orsaken var bara en av tre gissningar. Felet märktes i klienten, men orsakades i `api/src/graphql/schema.js`, där PR:en döpte om fältet till `distanceMeters` utan att ändra klientens queries. Modellen förklarade också Säkerhet, som är rött redan i mallen och inte har med PR:en att göra. |
| Det vi behövde veta som inte stod i loggen | Diffen: att PR:en bytte namn på fältet i API-schemat. Loggen visar var felet märktes (klienten), inte var det orsakades (API:et). Och att Säkerhet redan är rött i mallen.                                                                                                                                                                  |

## Duellen

| Vårt planterade fel (en mening) | Hittade granskaren det? | Hittade motståndarparet det? |
| ------------------------------- | ----------------------- | ---------------------------- |
|                                 |                         |                              |

**Varför hittade, eller missade, modellen det?**
