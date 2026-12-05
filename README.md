<div align="center">

<img src="imgs/logos/osinmulator_logo.png" alt="OSINMULATOR — Simulador de OSINT / OSINT Simulator" width="660" />

### Observe · Correlacione · Investigue

**Uma experiência educativa que mostra, na prática, como posts comuns em redes sociais — somados — montam um dossiê perigoso sobre uma pessoa.**

**An educational experience that shows, in practice, how ordinary social media posts — added together — build a dangerous dossier about a person.**

<br>

![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-18-2B7FFF?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Licença](https://img.shields.io/badge/licença-educacional%20·%20não%20comercial-22C55E?style=for-the-badge)
![Dados](https://img.shields.io/badge/dados-100%25%20fictícios-EF4444?style=for-the-badge)

</div>

> [!WARNING]
> **Tudo aqui é ficção.** As personas (*Lia Andrade*; *Mirosvalikov/"Baravsholov"*; *Marie Salles*), as cidades (*Vila Serrana*; *Napoli*; *Londres/Montbleu*), a agência *AICOI*, os apps, as fotos, as imagens de CCTV, os documentos (inquérito, laudos, denúncia, Red Wanted, mandado, registro de desaparecimento, testemunho, alerta amarelo) e todos os dados são **100% fictícios** — inclusive os cenários de crime e desaparecimento, criados apenas como contexto de investigação. Nenhuma ferramenta real de ataque é executada. O objetivo é **conscientização sobre privacidade e educação em OSINT/forense**, não ensinar a atacar ninguém.
>
> **Everything here is fiction.** The personas (*Lia Andrade*; *Mirosvalikov/"Baravsholov"*; *Marie Salles*), cities (*Vila Serrana*; *Napoli*; *London/Montbleu*), the *AICOI* agency, apps, photos, CCTV stills, documents (police inquiry, forensic reports, tip-off, Red Wanted, warrant, missing person report, witness statement, yellow alert), and all data are **100% fictional** — including crime and disappearance scenarios, created solely as investigative context. No real attack tools are executed. The goal is **privacy awareness and OSINT/forensics education**, not teaching how to attack anyone.

---

## 💡 A ideia / The Idea

Cada investigação é um **caso**, e cada caso pode ter uma natureza própria. O caso inicial — `case_01` — acompanha a apuração fictícia envolvendo **Lia Andrade**: o investigador lê os **autos oficiais** (inquérito e laudos), levanta tudo o que a vítima deixou exposto publicamente (**OSINT**) e, ao concluir, libera o **laudo pericial** final.

Já o `case_02` — **Operação Baravsholov** — é um caso **documental**: no "Portal AICOI" (fictício), o investigador cruza uma denúncia anônima com Red Wanted, mandado e imagens de CCTV para **localizar um procurado a tempo**.

E o `case_03` — **26 anos de silêncio** — leva o formato documental ao extremo: um **caso frio** e deliberadamente **inconclusivo**. O investigador reabre o desaparecimento de **Marie Salles** (Londres, 2000), reconstrói a cronologia, classifica **fato × relato × hipótese** e entrega um **relatório graduado em 4 finais** — sem transformar suspeita em certeza. São três formatos sobre a mesma base: **observar, correlacionar e concluir com evidências**.

No fim, fica claro o estrago que pistas soltas somadas podem causar — e, mais importante, **como cada pista poderia ter sido evitada**.

A estética fica no cruzamento de **CTF · investigação digital · threat intelligence · educação**: interface escura e técnica, com o smartphone colorido como contraste, e o neon usado como *recompensa visual* — nunca como decoração.

---

Each investigation is a **case**, and each case can have its own nature. The initial case — `case_01` — follows a fictional inquiry involving **Lia Andrade**: the investigator reads the **official case files** (police inquiry and forensic reports), gathers everything the victim exposed publicly (**OSINT**), and upon finishing unlocks the final **computer forensics report**.

`case_02` — **Operation Baravsholov** — is a **documentary** case: inside the (fictional) "AICOI Portal", the investigator cross-references an anonymous tip-off with a Red Wanted notice, a warrant, and CCTV stills to **locate a fugitive in time**.

And `case_03` — **26 Years of Silence** — pushes the documentary format to its limit: a **cold case** that is deliberately **inconclusive**. The investigator reopens the disappearance of **Marie Salles** (London, 2000), reconstructs the timeline, classifies **fact × statement × hypothesis**, and delivers a **graduated report across 4 endings** — without turning suspicion into certainty. Three formats built on the same foundation: **observe, correlate, and conclude with evidence**.

In the end, the damage loose clues can cause when combined becomes clear — and, more importantly, **how each clue could have been prevented**.

The aesthetic sits at the intersection of **CTF · digital investigation · threat intelligence · education**: a dark, technical interface with a colorful smartphone as contrast, using neon as a *visual reward* — never as decoration.

---

## 🧭 As três visões / The Three Views

A tela inicial tem um **seletor de casos** → depois você escolhe a visão. As três visões são independentes e compartilham **exatamente os mesmos dados**:

The home screen has a **case selector** → then you choose a view. The three views are independent and share **the exact same data**:

| Visão / View | Para quem / For whom | Onde / Where | O que faz / What it does |
|-------|-----------|------|-----------|
| 🔍 **`?investigador`** *(Investigator)* | o público / the audience | celular / mobile | 3 apps fictícios, 9 missões, modo forense com pontuação/tempo, **autos do caso** e **dossiê final** com cards de evidência · 3 fictional apps, 9 missions, forensic mode with score/timer, **case files**, and **final dossier** with evidence cards |
| 🖥️ **`?kali`** *(Analista / Analyst)* | o palestrante / the speaker | computador / desktop | terminal + inteligência: reconstrói o dossiê, 4 ataques simulados, **grafo**, **linha do tempo**, **autos do caso** e **Modo Palestra** · terminal + intelligence: reconstructs the dossier, 4 simulated attacks, **graph**, **timeline**, **case files**, and **Presentation Mode** |
| 🎯 **`?atc`** *(Atacante / Attacker)* | atacante jogável / playable attacker | computador / desktop | **9 passos de ataque** em múltipla escolha, placar e tempo, e o relatório da invasão · **9 multiple-choice attack steps**, score and timer, and the breach report |

> 🎲 **Dinâmica sugerida / Suggested setup:** o público joga de `?investigador` e um voluntário joga de `?atc` ao mesmo tempo — um descobre as pistas, o outro mostra o que um atacante faria com elas. / The audience plays in `?investigador` while a volunteer plays in `?atc` at the same time — one uncovers the clues, the other shows what an attacker would do with them.

> ℹ️ **As visões variam por caso / Views vary by case.** A tabela acima descreve o `case_01`. Os casos documentais (`case_02` e `case_03`) reimaginam cada visão como um ambiente da AICOI (veja a seção [Casos](#️-casos)) e **bloqueiam o Atacante** — são investigações documentais, sem rota jogável de ataque. / The table above describes `case_01`. Documentary cases (`case_02` and `case_03`) reimagine each view as an AICOI environment (see the [Cases](#️-cases) section) and **block the Attacker** — they are documentary investigations with no playable attack route.

---

## ✨ Destaques / Highlights

- 🗂️ **Múltiplos casos / Multiple cases** — seletor de casos na tela inicial; arquitetura plug-and-play para novos casos (`?case=…`). / Case selector on the home screen; plug-and-play architecture for new cases (`?case=…`).
- 📁 **Autos do caso / Case files** — documentos oficiais fictícios em **PDF** (inquérito + laudos). No Investigador, o **laudo pericial** só é liberado ao concluir a investigação (e o desbloqueio persiste). / Fictional official documents in **PDF** (police inquiry + forensic reports). In Investigator mode, the **computer forensics report** only unlocks after completing the investigation (and the unlock persists).
- 📊 **Sistema de evidências / Evidence system** — cada pista vira um card com categoria, fonte, confiança e XP. / Each clue becomes a card with category, source, confidence, and XP.
- 📽️ **Modo Palestra / Presentation Mode** — projeção em telão guiada pelas 9 missões (revelar pistas ao vivo, progresso e o reveal **`TARGET IDENTIFIED`**). Abre pelo botão **Projetar** no Analista; navega por setas/clicker. / Big-screen projection guided by the 9 missions (live clue reveals, progress, and the **`TARGET IDENTIFIED`** reveal). Opens via the **Project** button in Analyst mode; navigates with arrow keys or a clicker.
- 🕸️ **Grafo de investigação / Investigation graph** — pessoas, contas, locais, empresas e eventos conectados; clique num nó para isolar suas ligações. / Connected people, accounts, locations, companies, and events; click a node to isolate its links.
- ⏱️ **Linha do tempo / Timeline** — a ordem em que as pistas foram reunidas, ótima para o palestrante revisar o processo. / The order in which clues were gathered, great for speakers reviewing the process.
- 👆 **Pistas clicáveis / Clickable clues** — nos apps, elementos como local, horário, parentesco e nick abrem um popover explicando *o que aquela informação entrega*. / Inside the apps, elements like location, time, family relationship, and handle open a popover explaining *what that piece of information gives away*.
- 🎨 **Identidade visual por tokens / Token-based visual identity** — paleta oficial num só arquivo; ícones vetoriais próprios; marca **OSINMULATOR**. / Official palette in a single file; custom vector icons; **OSINMULATOR** branding.

---

## 📱 As 3 redes fictícias / The 3 Fictional Social Apps

| App | Inspiração / Inspired by | Revela / Reveals |
|-----|-----------|--------|
| **Fotogram** | Instagram | posts, locais, comentários de família · posts, locations, family comments |
| **CorreApp** | Strava | corridas com mapa, horários e rota (início/fim = casa) · runs with map, timestamps, and route (start/end = home) |
| **GameChat** | Discord | perfil, nick e mensagens com rotina/senha/viagem · profile, handle, and messages with routine/password/travel |

### As 9 pistas / The 9 Clues
`nome do pet` (`pet's name`) · `data de nascimento` (`date of birth`) · `nome da mãe` (`mother's name`) · `onde trabalha` (`workplace`) · `rua onde mora` (`street name`) · `número da casa` (`house number`) · `rotina` (`routine`) · `período de viagem` (`travel window`) · `senha provável` (`likely password`)

---

## 📁 Autos do caso / Case Files

Documentos oficiais fictícios que acompanham a investigação (abrem em pop-up no computador e em nova aba no celular/tablet).
Fictional official documents accompanying the investigation (open in a pop-up on desktop and a new tab on mobile/tablet).

**`case_01` — Lia Andrade**

| Documento / Document | Quando libera / When unlocked |
|-----------|---------------|
| **Inquérito Policial** (`Police Inquiry` — IPL · Portaria de Instauração) | desde o início / from the start |
| **Laudo Cadavérico / Necropsia** (`Autopsy / Forensic Medical Report` — IML · Exame Médico-Legal) | desde o início / from the start |
| **Laudo Pericial** (`Computer Forensics Report` — NPD · Exame em Equipamento Computacional) | no Investigador, **após concluir** a investigação; no Analista, sempre liberado · in Investigator mode, **after finishing** the investigation; in Analyst mode, always unlocked |

> O Atacante não tem acesso aos autos. / The Attacker does not have access to the case files.

**`case_02` — Operação Baravsholov (`Operation Baravsholov`)**

| Documento / Document | Observação / Note |
|-----------|------------|
| **Registro de Denúncia Anônima** (`Anonymous Tip-Off Record` — DEN-2026-111026) | relato **não verificado** — pista, não prova · **unverified** account — a lead, not proof |
| **Red Wanted — Alerta Vermelho** (`Red Wanted Notice` — AICOI) | difusão do procurado internacional · international fugitive alert |
| **Mandado de Prisão Internacional** (`International Arrest Warrant`) | captura e extradição · capture and extradition |

> Todos liberados desde o início. Além dos autos, o `case_02` traz **stills de CCTV** que chegam no app de **Mensagens** e um **Fichário** (foto do rosto + retrato falado).
>
> All unlocked from the start. Beyond the case files, `case_02` includes **CCTV stills** delivered in the **Messages** app and a **Dossier / Mugshot File** (photo + composite sketch).

**`case_03` — Marie Salles**

| Documento / Document | Observação / Note |
|-----------|------------|
| **Registro de Desaparecimento** (`Missing Person Report` — 0078/2000 · B.O. 00879/2000) | comunicante Paul; "vista por último às 11h45" · reporting party Paul; "last seen at 11:45" |
| **Carta de Testemunho** (`Witness Letter` — Margaret Whitmore) | avistamento ~11h50 no portão leste — **relato não verificado** · sighting around 11:50 at the east gate — **unverified statement** |
| **Alerta Amarelo / Yellow Alert** (Y-9862/2000-FICT-R1) | cartaz reemitido em 2026, com projeção de idade · poster reissued in 2026, with age progression |
| **Certidão de Óbito** (`Death Certificate`) | da **mãe, Amélie** (†1997) — **armadilha**: não é de Marie · for **mother, Amélie** (†1997) — **red herring / trap**: not Marie's |
| **Registro Consular — Índice de Anexos** (`Consular Registry — Annex Index` — MC-2000-00078) | último achado (§13): o anexo **A-04 está ausente** · latest finding (§13): annex **A-04 is missing** |

> Todos liberados desde o início. O conteúdo das demais fases (câmeras, Montbleu, acolhimento, projeção 2026) é **in-app** — não há documentos adicionais em PDF.
>
> All unlocked from the start. Content from the remaining stages (cameras, Montbleu, care/sheltering, 2026 projection) is **in-app** — there are no additional PDF documents.

---
### ▶ [Jogar agora / Play now → osinmulator.vercel.app](https://osinmulator.vercel.app)
---

## 🚀 Como rodar / Getting Started

Pré-requisitos / Prerequisites: **Node.js 18+**

```bash
npm install     # instalar dependências / install dependencies
npm run dev     # ambiente de desenvolvimento / development server
