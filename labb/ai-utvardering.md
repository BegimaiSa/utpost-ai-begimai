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
| Skrivna ur koden (`duration.ai.test.ts`)                    |              |       |      |
| Skrivna ur specen (`duration.spec.test.ts`), före lagningen |              |       |      |
| Skrivna ur specen, efter lagningen                          |              |       |      |

**Ett test som var rött av rätt skäl, och vad som var fel i koden:**

**Ett genererat test vi strök eller skrev om, och varför:**

## 3. Felanalysen

|                                            |     |
| ------------------------------------------ | --- |
| Jobbet som blev rött                       |     |
| Modellens förklaring, i en mening          |     |
| Stämde den?                                |     |
| Det vi behövde veta som inte stod i loggen |     |

## Duellen

| Vårt planterade fel (en mening) | Hittade granskaren det? | Hittade motståndarparet det? |
| ------------------------------- | ----------------------- | ---------------------------- |
|                                 |                         |                              |

**Varför hittade, eller missade, modellen det?**
