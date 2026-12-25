# Colțuri rotunjite concentrice

[English](README.md) · [Русский](README.ru.md) · **Română**

**Un skill pentru agenții care construiesc și verifică interfețe.**

Career Lab / Project.one / [dodon.one](https://dodon.one/)

**[Deschide demonstrația](https://kirilldodon2-ux.github.io/concentric-border-radius/demo.html)** · [Citește skillul în engleză](skills/concentric-border-radius/SKILL.md) · [Vezi schema](skills/concentric-border-radius/assets/corner-geometry.svg)

![Trei straturi rotunjite imbricate, 64, 48 și 35 px; arce coral pe colțuri cu un centru comun](assets/cover.png)

Un cadru cu raza de 48 px, spațiere interioară de 14 px și chenar de 2 px are nevoie de o rază interioară de 32 px. Scădem întregul decalaj de 16 px, astfel încât arcele să aibă același centru.

```text
R_inner = max(0, R_outer − padding − border)
48 − 14 − 2 = 32 px
```

Dacă designul stabilește raza interioară, pornește de la ea și adaugă spațierea și grosimea chenarului. Repetă calculul pentru fiecare nivel de imbricare.

![Razele egale au centre diferite, iar raza interioară calculată păstrează centrul comun](skills/concentric-border-radius/assets/corner-geometry.svg)

## Textul în interiorul cadrului

Aliniază titlul, descrierea și acțiunea la aceeași margine. Stabilește separat spațiul dintre text și suprafața interioară. Verifică textele lungi, limbile scrise de la dreapta la stânga și textul mărit. [Regulile pentru text](skills/concentric-border-radius/SKILL.md#place-text-inside-the-rounded-surface)

În demonstrație poți modifica dimensiunile cadrului, raza, spațierea și chenarul. Activează **Show text layout** și introdu propriul titlu, text și etichetă pentru acțiune. Ambele carduri se actualizează pe măsură ce scrii. Reglează spațiul textului cu **Text padding**. Sub fiecare exemplu vezi dacă textul are suficient spațiu în apropierea colțului. Pentru utilizare offline, deschide `demo.html` din folderul descărcat.

## Verificarea unei componente

Rulează [verificarea în browser](skills/concentric-border-radius/assets/corner-checks.md#browser-audit) sau încearcă [sarcinile de evaluare](assets/evals.md): patru în care skillul trebuie folosit și trei în care nu. Verificarea are propriile [teste în browser](tests/index.html): pornește un server local în rădăcina depozitului și deschide `tests/`. [Exemplul cu proprietăți logice](skills/concentric-border-radius/assets/corner-checks.md#logical-corners) arată cum se inversează colțurile în RTL.

## Instalare

```sh
npx skills add kirilldodon2-ux/concentric-border-radius
```

Ai nevoie de Node 22. Comanda te întreabă pentru ce agenți instalezi skillul: Claude Code, Codex, Cursor, Antigravity, Copilot, Gemini CLI sau alții.

Plugin pentru Claude Code:

```
/plugin marketplace add kirilldodon2-ux/concentric-border-radius
/plugin install concentric-border-radius@concentric-border-radius
```

Poți instala și manual: copiază folderul [skills/concentric-border-radius](skills/concentric-border-radius) în `.claude/skills/` pentru Claude Code sau în `.agents/skills/` pentru Codex, Cursor, Antigravity, GitHub Copilot, Gemini CLI, OpenCode și Windsurf. Unui model local dă-i să citească `SKILL.md`.

## Licență

[MIT](LICENSE) pentru skill, scripturi, demo și documentație. Condițiile pentru coperți sunt în [assets/README.md](assets/README.md).

[Geometria CSS](https://www.w3.org/TR/css-backgrounds-3/#corner-shaping) · [Tailwind](https://tailwindcss.com/docs/border-radius) · [Colțurile concentrice în SwiftUI](https://developer.apple.com/documentation/swiftui/edge/corner/style/concentric)
