# Institute Commander Elite

## How this document is written

This document states verified facts with their evidence. A verified fact carries a commit SHA, a byte count, a measured number, or a date. An estimate carries one word from the table below. The table is the only probability language used in this document.

| Word | Probability |
| --- | --- |
| Certain | 100% |
| Almost certain | 93% ±6% |
| Probable | 75% ±12% |
| Chances about even | 50% ±10% |
| Probably not | 30% ±10% |
| Almost certainly not | 7% ±5% |
| Impossible | 0% |

No bare demonstrative stands alone in this document. Each "this" or "that" is replaced by the exact noun the demonstrative refers to. "Possible" is never modified. Two judgments in this document carry a Kent word: the writing principle and the Muse memory ranking. Every other statement is a verified fact with evidence, or a stated rule, plan, or procedure.

Institute Commander Elite is the A Elite Estrangeira command application. The shipped form is the Rust/Tauri desktop shell. The shell carries the aeliteestrangeira.com company theme and backend-only signed auto-update on startup. The shell is published as the single release of this repository. This document also records the local Electron workflow harness. The harness ran real operator-PC tests across seven AI tabs: Muse, ChatGPT, Grok, Claude, DeepSeek, Gemini, and NotebookLM. The response monitor panel sits on the right. Proven implementations in the harness: the real-time DOM spy; class-independent output detection; live cycle controls; the external local control API; WhatsApp forwarding of inputs, outputs, and images; restart-safe sent-message hashes; the exact-reply protocol for marker cycles; per-site external control without tab switching; the multi-AI relay; full cycle metrics; automatic free-tier limit disabling; the input interlock that locks site composers while a workflow runs. The harness runs without an installer:

```bash
npx electron .
```

```mermaid
flowchart TD
    A[Valid support request] --> B{Domain, priority, and detailed explanation present?}
    B -- No --> C["[INVALID_REQUEST]"]
    C --> D[Correct the request and send again]
    B -- Yes --> E[Create ticket with alphanumeric ID]
    E --> F[Return the ticket number]
    F --> G[Response completed]
    G --> H[Work the ticket by priority]
    H --> I[Every later message cites the ticket number]
    I --> J{Proof complete?}
    J -- No --> H
    J -- Yes --> K[Close the ticket]
```


## What was tested for real

```mermaid
flowchart LR
    A[AI tab output] --> B[DOM spy records change]
    B --> C[Finished output detected]
    C --> D{Continue marker found?}
    D -- Yes --> E[Unlock composer]
    E --> F[Fill next draft]
    F --> G[Send]
    G --> H[Relock composer]
    D -- No --> I{Stop marker found?}
    I -- Yes --> J[Stop and explain in plain language]
    I -- No --> K[Wait]
    C --> L[Last output, hash, and metrics]
    L --> M[WhatsApp forward and monitor memory]
```


- Muse opens inside the Electron window. Login is manual once. The persistent Electron profile keeps the session.
- The monitor reads only finished Muse output from the page HTML. The monitor shows the complete received text in **Last output**. The monitor logs character count and hash before acting.
- Values are live fields, not restart settings: next draft, continue marker, stop markers, max cycles, and stable seconds.
- Buttons are also external and transparent through a local control API on `127.0.0.1:8791`: `GET /state` reads the monitor state. `POST /action` runs arm, fill, send, stop, reset, checkpoint, copy, reload, home, and config changes without moving the mouse.
- Ping-pong cycle passed: Muse output containing `[PING]` made the monitor send `pong`. The cycle counter advanced. The cycle counter stopped when no new marker was sent.

![Muse ping-pong test](https://github.com/user-attachments/assets/37138638-efca-4de1-a0d5-e0748192b83f)
- Checkpoint passed: the monitor saved `muse-electron-checkpoint.json` from the panel.
- WhatsApp forwarding is on by default for arrived events only: Muse outputs and sent inputs are dispatched locally to the CTI WhatsApp group. Forwarding calls no Muse model and consumes no Muse tokens. Tokens are spent only when Muse generates a chat response.
- A second tab runs the monitor against ChatGPT in the same Electron window. The ChatGPT tab has its own persistent profile and manual login.
- Real-time spy: a MutationObserver inside each webview records every DOM change with timestamp, current text, streaming state, and Send-button visibility in `spyLog`, exposed through `GET /state`. Detection no longer depends on dynamic hashed CSS classes. ChatGPT responses are read from the last visible paragraph climbed to its message container. Send and Stop are matched by normalized label sets. The composer is filled with `execCommand('insertText')` so the page registers the text.
- ChatGPT ping-pong cycle passed end to end: the instruction produced `[PING]`. The monitor detected `[PING]` from the spy log. The monitor sent `pong`. ChatGPT answered `[PING]` again. The panel showed `sent · cycles 1/5`.

![ChatGPT ping-pong test](https://github.com/user-attachments/assets/fc18eb38-9909-438a-ac21-1c2f4b36e241)
- Both tabs are monitored at the same time, so Muse outputs are forwarded even while the ChatGPT tab is in front.
- A third tab runs the monitor against Grok, with its own persistent profile and manual login. Grok replies live in plain divs instead of paragraphs. Detection also reads the last visible leaf div before the composer. The same spy log, marker, and auto-send rules apply.
- Grok ping-pong cycle passed end to end: the instruction produced `[PING]`. The monitor detected `[PING]`. The monitor sent `pong`. Grok answered `ping`. The panel showed `cycles 2/5`. The output was forwarded to the CTI WhatsApp group.

![Grok ping-pong test](https://github.com/user-attachments/assets/b941c29b-6014-4142-8e1e-abbb2c2abe5d)
- All three tabs are monitored at the same time. Sent-message hashes persist across restarts. A restart never resends an already-forwarded output.
- A fourth tab runs the monitor against Claude, with its own persistent profile and manual login.
- Exact-reply technique: a bare `pong` made Claude answer with extra text. The cycle opens with a standing protocol: whenever `pong` is sent, reply with exactly `[PING]` and nothing else. Each cycle draft reinforces the protocol (`pong. Reply with exactly: [PING]`). With the protocol Claude answered `[PING]` exactly twice. The panel showed `cycles 2/5`.

![Claude ping-pong test](https://github.com/user-attachments/assets/b8684671-3ad1-49b4-84df-d1a6e82d4d6c)
- All four tabs are monitored at the same time.
- A fifth tab runs the monitor against DeepSeek, with its own persistent profile and manual login. The DeepSeek composer is a plain textarea. Composer detection falls back to the visible enabled textarea.
- DeepSeek exact-protocol cycle passed end to end: the standing protocol produced `[PING]`. The monitor sent the reinforced `pong`. DeepSeek answered `[PING]` again. The panel showed `cycles 1/5`.

![DeepSeek ping-pong test](https://github.com/user-attachments/assets/9585255b-a359-42eb-84d4-f1dad81d6e79)
- All five tabs are monitored at the same time.
- A sixth tab runs the monitor against Google Gemini, with its own persistent profile and manual Google login.
- Gemini exact-protocol cycle passed end to end: the standing protocol produced `[PING]`. The monitor sent the reinforced `pong`. Gemini answered `[PING]` again. The panel showed `cycles 3/5`.

![Gemini ping-pong test](https://github.com/user-attachments/assets/6d62ca31-1ca4-4782-83ff-b45801dcf5ac)
- All six tabs are monitored at the same time.
- Images are forwarded too. Images following a finished Muse response are collected, fetched inside the webview session, and sent to the CTI WhatsApp group through the local `/message/send-image` route. The response text is the caption. Proven live: `output-image` delivered to the group.
- Per-site external control: fill, send, clear, and inspect accept a target site. Every AI can be operated through the local control API without switching tabs. Each site keeps its own prepared draft and sent-hash state.
- Multi-AI relay: the AIs play ping-pong among themselves. Two modes exist — `3v3` (Muse, ChatGPT, and Grok alternating against Claude, DeepSeek, and Gemini) and `all` (all six on the same team). A `seed` action sends the standing exact-reply protocol to every enabled site and arms the relay. Each `[PING]` output sends the reinforced `pong` to the next site. The 3v3 test reached 11 of 12 hops in the best 3v3 run. The relay was reset by the 2026-12-01 memory deploy and has not been re-seeded since. The all-team test has not run yet.
- Metrics: every cycle records seed, send, response time, generation time, hop interval, character count, and marker presence per site. Generating start/end events from the spy are also recorded. All metrics are exposed through `GET /state`.
- Free-tier limit handling: when a site answers with a rate-limit or free-tier-limit message, the monitor marks the site disabled, records a `site_disabled` metric, and the relay routing and seeding skip the site. The other AIs continue. Grok reached its free-plan limit during the relay tests. Grok is temporarily disabled by the limit handling.
- WhatsApp labels identify the source. Every forwarded input and output carries its site, time, and URL. Group messages show which AI produced each message.
- Input interlock: while a workflow runs, site composers are locked. Manual typing cannot mix with monitor drafts. The monitor unlocks only for the monitor's own fill and send, then relocks. Inputs unlock when the workflow completes, is stopped, or is disarmed.
- Noise filtering: disclaimer and status texts (for example "ChatGPT can make mistakes" and "Claude finished the response") are excluded from output candidates. Detection reads the real answer.
- Electron screenshots: a `screenshot` control action captures the app window inside Electron and saves the PNG on the operator PC. No OS screenshot step is used.
- Own memory: the monitor keeps `monitor-memory.json` beside the app — session count, the last 200 user/AI interactions with delivery results, and a pending queue. If a WhatsApp forward fails, the message is queued in memory and sent automatically on the next start. A message that was not sent is never lost. The memory summary (sessions, pending count, interactions, last delivered) is exposed through `GET /state`. Future operation personalizes from the recorded interaction history.

## Current test configuration

```mermaid
flowchart TD
    P1["1 EMERGENCY - resolve as soon as possible"]
    P2["2 IMMEDIATE - before the end of the current business day"]
    P3["3 URGENT - before the start of the next business day"]
    P4["4 ROUTINE - before the end of the next business day"]
    P5["5 SCHEDULE - within 3 business days"]
    P1 --> P2 --> P3 --> P4 --> P5
    S1["[INVALID_REQUEST] - missing domain, priority, or detailed explanation"]
    S2["[SCHEDULED_MAINTENANCE] - 24-hour notice, outside business hours"]
    S3["[EMERGENCY_MAINTENANCE] - security and integrity only"]
    S1 --> X[Correct and resend]
    S2 --> Y[Wait for the maintenance window]
    S3 --> Z[Stop and wait]
```


- Historical ping-pong draft: `pong` (Claude cycles use the reinforced draft `pong. Reply with exactly: [PING]`)
- Historical continue marker: `[PING]`
- Guided ticket draft: `ticket`
- Guided continue marker: `[TICKET]`
- Official stop markers: `[INVALID_REQUEST]`, `[SCHEDULED_MAINTENANCE]`, `[EMERGENCY_MAINTENANCE]`
- Guided rounds: `1`
- Stable seconds: `1`
- Auto-send: armed only when the operator starts the guided test or through the local control API

## Intelligence Writing Engine, Biblos Tenebraes Treasure, and bussines-heads-mindset

Every file in this project uses the Intelligence Writing Engine. The application loads three real engines as modules:

- **Intelligence Writing Engine** (`intelligent-writing-engine`): six core writing principles, searchable through Oracle's augmented embedding models (384-dimension ONNX exports, run unchanged).
- **Biblos Tenebraes Treasure** (`biblos-tenebraes-treasure`): the internal library engine — 455 technique cards over 75,159 chunks from Books 1–34, with evidence tiers on every ranking path.
- **bussines-heads-mindset**: the entrepreneur-mindset engine — 82 articles, 771 chunks, searchable through the same Oracle engine pattern.

Selected text can be transformed into intelligent writing. Serious style options come from the converted libraries: Direct, Precise, Executive, Investigative, and Formal. Each option applies the libraries' own techniques: clarity, conciseness, objectivity, audience analysis, evidence tiers. No option uses a decorative label.

### Intelligent Writing Engine is the default — there is no other option

The Intelligent Writing Engine is the default writing standard for every file, message, ticket, summary, and README in this project. There is no other option and no bypass. Text that has not passed through the engine is not ready to ship.

Probable (75% ±12%): a large part of intelligence is intelligent writing. Basis: an idea becomes usable only when written clearly, briefly, objectively, for the right audience, and with evidence. A vague idea stays vague. A written idea can be checked, cited, tested, and acted on. Raw model output is not intelligence yet. Raw model output is only material. The engine turns the material into a decision. Clarity removes ambiguity. Conciseness removes noise. Objectivity removes opinion. Audience analysis puts the right reader first. Evidence tiers say what is proven and what is not.

Biblos supplies the evidence and bussines-heads-mindset supplies the decision frame. The Writing Engine decides the final form. Nothing in this project ships in its raw form.

```mermaid
flowchart TD
    A["Raw text - idea, output, or draft"] --> B["Intelligent Writing Engine"]
    B --> C["Clarity - one meaning"]
    B --> D["Conciseness - no noise"]
    B --> E["Objectivity - no opinion"]
    B --> F["Audience - the right reader"]
    B --> G["Evidence - proven or not"]
    C --> H["Ready text - checkable, citable, actionable"]
    D --> H
    E --> H
    F --> H
    G --> H
    A --> I["Bypass - not ready, does not ship"]
```

### Use case — one real test per engine

```mermaid
flowchart LR
    A[Operator text or question] --> B{Writing task?}
    B -- Yes --> C[Intelligence Writing Engine]
    B -- Library evidence --> D[Biblos Tenebraes Treasure]
    B -- Business decision --> E[bussines-heads-mindset]
    C --> F[Ranked techniques]
    D --> F
    E --> F
    F --> G[Operator reviews before acting]
```


Biblos Tenebraes Treasure, Illuminati book (Book 2), real output:

```text
$ python engine.py "information control and secrecy in an organization" --book2 --top 3
1. [chunk 154 · page 4 · 02-luciferianism/1995 - Iluminattis/book-2] 0.903
2. [chunk 8479 · page 189 · 02-luciferianism/1995 - Iluminattis/book-2] 0.876
3. [chunk 5232 · page 117 · 02-luciferianism/1995 - Iluminattis/book-2] 0.872
Evidence: strong
```

Intelligence Writing Engine, real output:

```text
$ python engine.py "how to write with clarity and objectivity" --top 3
1. [core-01] Clarity — 0.877
2. [core-06] Objectivity — 0.870
3. [core-02] Conciseness — 0.863
```

bussines-heads-mindset, real output:

```text
$ python engine.py "entrepreneur decision making under uncertainty" --top 3
1. [bh-020] Can an unprofitable business be revived? — 0.840
2. [bh-032] Help for aspiring entrepreneurs — 0.833
3. [bh-039] 8 recommendations for a beginner entrepreneur — 0.832
```

Inside Institute Commander Elite, the same three engines answer beside the AI tabs. The operator asks once. The writing, library, and mindset modules return ranked, sourced results for the text being composed.

## Future: thinking in cinema positions

```mermaid
stateDiagram-v2
    [*] --> Screen
    Screen --> Seat: see the content as it appears
    Seat --> ProjectorBooth: see the operator watching
    ProjectorBooth --> Rewind: movie backwards in colour with circus music
    Rewind --> Correct: watch the reviewing itself
    Correct --> Act: only after review
    Act --> [*]
```


The cinema technique is not architecture. The cinema technique is how the operator thinks before acting. The content passes through every state. The content is analyzed in each state before any action is taken.

The true form of the cinema technique is the Fast Phobia Cure, the NLP cinema exercise after Richard Bandler (*Using Your Brain — for a Change*). The presupposition of the Fast Phobia Cure is that the brain learns fast. A phobia proves the presupposition, because one event is enough to learn a phobia for a lifetime — and what was learned fast can be unlearned fast. The operator runs the same protocol on the operator's own work:

1. Safe state first: the operator confirms the frame can change, because the frame was learned quickly.
2. Cinema seat: the draft or action is placed on a small black-and-white screen, and the operator watches the draft or action from the seat.
3. Projection booth: the operator floats to the booth and watches itself watching the screen — double dissociation, so the frame is felt less intensely and the operator holds all the controls.
4. Run the movie forward in black and white, from the start to the end where the operator is safe, then freeze the movie and let the screen go white.
5. Float back into the seat, enter the movie, and rewind the movie in full colour at high speed with loud circus music — the rewind takes about 1.5 seconds. The backwards run with the changed soundtrack breaks the old frame.
6. Test and calibrate: run the movie again from the start. If the movie feels the same, repeat the rewind; if the movie feels different, the frame is broken and the operator corrects, then acts.

The protocol is the operator reviewing the operator's own work. The Fast Phobia Cure in this document is never a treatment for a person. The stuck frame is the operator's own frame on the operator's draft or action. The rewind breaks the frame before anything is delivered.

- Screen state: the content is seen as the scene — the text, the site, the output, exactly as the content appears.
- Seat state: the operator sees itself in the seat watching that screen — what the operator notices, what the operator misses, what the operator is about to do.
- Projector-booth state: the operator sees itself watching itself watch — the whole thinking process becomes visible and can be corrected before acting.

Only after the content has passed through all states does the operator act. Making a site is an example: the site is seen on the screen, then seen again from the seat as the visitor will see the site, then the operator watches the operator's own reviewing from the booth. Only then does the operator publish.

A virtual operator runs the cinema technique on itself, besides the engines, in all positions wherever possible: the engines supply evidence and writing, while the virtual operator places its own draft or action on the screen, reviews the draft or action from the seat, watches its own reviewing from the booth, rewinds the draft or action with circus music, corrects the draft or action, and only then acts. Wherever possible, the virtual operator stands in all positions: Screen, Seat, and ProjectorBooth. The formula is: see the content as the content appears, see the operator watching, watch the reviewing itself, correct, and only then act.

When the task is writing, the virtual operator works through the three engines — Intelligence Writing Engine, Biblos Tenebraes Treasure, and bussines-heads-mindset — whose Oracle augmented embedding models improve retrieval performance. When the task is not writing, the cinema states run against the virtual operator itself and crossed with the project: the virtual operator's action is checked against the virtual operator's previous state and against the project the virtual operator is changing before the virtual operator proceeds.

The virtual operator uses the NLP technique families as thinking tools: perceptual positions, Meta Model questions, reframing, anchoring, submodalities and swish, representational systems, calibration, outcome frame, future pacing, parts integration, logical levels, timeline, modelling, and auditory work — music and sound anchors, plus auditory submodalities such as volume, tone, and rhythm, to change state before acting.

## Current private test version

![Muse Electron Monitor — current private test version](docs/monitor-current-private-test.png)

This image shows the current private test version. The published Rust/Tauri shell (v1.0.2, published under Platform Ticket 001) uses the aeliteestrangeira.com theme proven in the company template. The original HTML/CSS is preserved. Auto-update is backend-only and signed, on startup. No update buttons exist. The Tauri shell stays as published. No release changes occur while testing continues in the Electron monitor. The Electron test harness tools proven here — spy, relay, metrics, memory, WhatsApp forwarding, and input interlock — carry over to the Machinery base template form. Only the shell changes.

## Data base: Oracle AI Database and Elixir

```mermaid
flowchart TD
    A[Oracle AI Database] --> B{Formatted first?}
    B -- No --> C[Do not connect yet]
    B -- Yes --> D[Elixir base with minimum JavaScript]
    D --> E[Ticket-by-ticket evolution records]
    D --> F[Aspect improvements]
    D --> G[Engine data]
```


Oracle AI Database will be the data base for this project and for the engines that run on the project. Checkpoint-by-checkpoint evolution records, the aspect improvements applied at each checkpoint, and the engine data all belong there. The working base is Elixir, with the minimum JavaScript necessary, for performance. The Oracle connection is not wired yet. The database must be formatted first. Only then does the project connect to the database.

## ChatGPT connection through the Tailscale devices

```mermaid
sequenceDiagram
    participant M as Muse monitor
    participant C as ChatGPT approver
    participant A as Muse
    M->>C: Present ticket decision
    C-->>M: Approval marker
    M->>A: Return processed decision
    A-->>M: Confirmation in ping-pong
    M-->>C: Same ticket state confirmed
```


The existing ChatGPT connection runs through the operator devices on the private Tailscale network. The GPT Commander companion connects the operator, the ChatGPT interface, and the controlled tool catalog. Delivery happens only with explicit approval. In the checkpoint workflow, ChatGPT is the approving AI. A checkpoint decision is presented to ChatGPT. ChatGPT approves or rejects the decision. The connected AIs identify the decision by its marker. Muse receives the decision through the monitor, processes the decision, and returns the answer to ChatGPT in ping-pong. Both sides confirm the same checkpoint state before the next checkpoint starts. The connection prepares the checkpoint-by-checkpoint book test. In the book test, each checkpoint waits for the ChatGPT approval marker before advancing.

## Checkpoint cycle

```mermaid
flowchart TD
    A[Ticket created] --> B[Ticket number returned]
    B --> C[Processes recognized]
    C --> D[Modifications prepared]
    D --> E[Engines crossed]
    E --> F[Approver marker]
    F --> G{Approved?}
    G -- No --> D
    G -- Yes --> H[Summary forwarded]
    H --> I[Ticket number cited in the summary]
```


Each checkpoint runs as a ticket: an alphanumeric ID, a priority level, and the ticket number referenced in every following message. The decision and its approval stay linked. The first complete cycle, Zimbra Ticket 001, read pages 1–10 of the smallest text book in the library, recognized 4 processes and 6 defensive modifications, crossed the result with the three engines (Intelligence Writing Engine, Biblos Tenebraes Treasure, bussines-heads-mindset), and sent the ticket to ChatGPT through the monitor. ChatGPT approved the ticket and then recognized the displayed cycle. The summary was forwarded to the WhatsApp CTI group. The monitor shows the cycle in an expandable Checkpoint cycle details section. The processes and modifications are visible before any action is taken.

## Camouflage

**Why Camouflage exists — the company theme**

![The company theme Camouflage matches](docs/camouflage-theme-source.png)

Camouflage exists because the company theme already exists. The image shows the A Elite Estrangeira site in dark mode. Every AI tab is remapped to match this theme, so the operator works inside one company theme across all seven tabs.

```mermaid
flowchart TD
    A[Probe native site theme] --> B[Toggle native light or dark mechanism]
    B --> C[Remap only native color variables]
    C --> D[Institute tokens applied]
    D --> E[Watchdog checks drift]
    E --> F{Site reverted theme?}
    F -- Yes --> C
    F -- No --> G[Verify dark, light, dark across regions]
```


**Camouflage applied on Muse**

![Camouflage applied on Muse](docs/camouflage-mode.png)

**Camouflage applied on ChatGPT**

![Camouflage applied on ChatGPT](docs/camouflage-chatgpt.png)

**Camouflage applied on Gemini**

![Camouflage applied on Gemini](docs/camouflage-gemini.png)

**Camouflage applied on DeepSeek**

![Camouflage applied on DeepSeek](docs/camouflage-deepseek.png)

**Camouflage applied on Grok**

![Camouflage applied on Grok](docs/camouflage-grok.png)

**Camouflage applied on Claude**

![Camouflage applied on Claude](docs/camouflage-claude.png)

**Camouflage applied on NotebookLM**

![Camouflage applied on NotebookLM](docs/camouflage-notebooklm.png)

Camouflage puts the Institute Commander Elite theme over a site without breaking the site's own effects. Instead of painting over elements, Camouflage switches the site's native theme class and remaps only its color variables to the Institute tokens: dark uses background `oklch(2.7% 0 0)`, surfaces `oklch(21.8% 0 0)`, text `oklch(94.6% 0 0)`, and borders `oklch(100% 0 0/.14)`; light uses background `oklch(98.4% 0 0)`, surfaces `oklch(96.1% 0 0)`, text `oklch(20.5% 0 0)`, and borders `oklch(0% 0 0/.08)`. Radius, shadows, and hover effects stay with the site. Nothing turns square or invisible. A watchdog checks the theme class every 2 seconds and reapplies Camouflage if the site reverts the theme. The watchdog keeps the mode stable across navigation. The panel button cycles dark, light, and off. A right-click context menu in the Institute modal style offers Copy, Paste, Select all, Reload, and the Camouflage modes. Camouflage is applied and validated on Muse, ChatGPT, Gemini, DeepSeek, and Grok. Each site was checked dark → light → dark with the watchdog holding the mode stable. Claude and NotebookLM still need correction on some surfaces.

## Chat management

```mermaid
flowchart TD
    A[List chats] --> B[Select chats]
    B --> C[Delete selected]
    C --> D[Input interlock on]
    D --> E[Delete only selected chats]
    E --> F[Register every result]
    F --> G[Refresh list]
    G --> H[Input interlock off]
```


![Chat management controls in the monitor panel](docs/chat-management-controls.png)

The Chat management controls sit in the right panel of the monitor, under the Checkpoint cycle details section: List chats, New chat, Toggle sidebar, Select all, and Delete selected. The buttons serve every supported site. Knowing which page is active, the monitor swaps the backend values behind the buttons — ChatGPT values on the ChatGPT tab, DeepSeek values on the DeepSeek tab — while the buttons stay identical. The monitor controls the conversations directly, with local operations only. No Muse credits are spent. The Chat management section lists the conversations with selection boxes, creates a new conversation, counts the panel contents (conversations, projects, and pinned items are distinguished), and collapses or expands the conversation menu through its top icon. Deleting is a saved template: identify the chats in the panel, select the chats to remove, and the Delete selected action activates the input interlock by default, deletes only the selected conversations with every result registered, refreshes the panel, and releases the interlock. The template covers ChatGPT and DeepSeek. The template extends to the other sites later.

## NotebookLM integration

```mermaid
flowchart TD
    A[NotebookLM tab opens] --> B[Legal dialog detected]
    B --> C[Input interlock on]
    C --> D[Checkbox marked]
    D --> E[Continue button triggered]
    E --> F[Input interlock off]
```


NotebookLM (`notebook.google.com`) joins the monitor as a dedicated tab with its own persistent profile and manual Google login, like the other AI tabs. NotebookLM follows the Camouflage theme: the site's native theme switch is toggled and its color variables are remapped to the Institute tokens, with the watchdog keeping the mode stable and dark as the default. The NotebookLM legal-notice dialog is advanced under the input interlock: the monitor identifies the dialog, marks the dialog checkbox, triggers the continue button, and releases the lock. The Chat management Delete selected template currently covers ChatGPT and DeepSeek. NotebookLM receives the Delete selected template treatment later.

## Architecture

```mermaid
flowchart TD
    A[Electron test harness] --> B[Proven behavior]
    B --> C[Rust/Tauri Machinery shell]
    C --> D[Institute Commander Elite module]
    D --> E[A Elite Estrangeira Institute]
    E --> F[One executable]
    E --> G[One update feed]
    D --> H[AI tabs and monitor controls]
    D --> I[Local memory and metrics]
    D --> J[WhatsApp module in final form]
```


- Operator-PC access runs through the private Tailscale network: the local agent connector listens on the tailnet and authenticates with its installation token, stored only on the operator PC with restricted file permissions. The token value is never published or stored in this repository.
- The existing Muse monitor and the earlier ChatGPT companion work are unified in Institute Commander Elite, with all AI tabs and controls inside one application.
- The final application form follows the company Machinery blank template in Rust/Tauri, with the monitor, relay, and memory behavior proven in the Electron test harness. WhatsApp is different in the final form: Illuminati Chat Leads AI (`whatsapp-chat-leads-ai`) is downloaded and installed as a module inside the A Elite Estrangeira Institute platform, running locally in the background with its Elixir/OTP backend and WhatsApp gateway as the company's own local AI layer — not through the Electron test harness bridge. On the Institute platform, the only release is `a-elite-estrangeira-institute`: the Institute holds the one executable and the one update feed, and modules load inside the Institute platform. This module repository publishes its own single signed release for the desktop shell.

## Where this work starts and where the Zimbra model is used

The history starts on the operator Desktop with **Hostinger Simulator**. Hostinger Simulator installs the Muse agent on the operator PC: the agent token and configuration live only on that PC, the token value is never published, and a fresh install rotates the token. The simulator is the starting point for the local control work: the agent connection, the terminal bridge, and the first operator-PC automations all begin there.

From the Hostinger Simulator starting point the work splits into three connected surfaces:

- **Hostinger Simulator** — the origin of the Muse agent token and the local control bridge on the operator PC.
- **GPT Commander** — the companion that connects the operator, the ChatGPT interface, and the controlled tool catalog, with delivery only after explicit approval. ChatGPT acts as the approving AI in the checkpoint workflow.
- **Muse Electron Monitor** (`muse-electron-monitor`) — the Electron test harness on the operator Desktop. The monitor runs the AI tabs, the response spy, the relay, the metrics, the memory, the WhatsApp forwarding, the input interlock, the guided tests, and the checkpoint management.
- **Institute Commander Elite** — this repository and the final Rust/Tauri form. Institute Commander Elite unifies the monitor and the companion work into one command application on the Machinery blank template, with the Institute platform as the single installed shell.

```mermaid
flowchart TD
    A["Hostinger Simulator - Muse agent token on the operator PC"] --> B["Local control bridge and terminal"]
    B --> C["GPT Commander - operator, ChatGPT, and controlled tools"]
    B --> D["Muse Electron Monitor - AI tabs, spy, relay, memory, and interlock"]
    C --> E["ChatGPT approves checkpoint decisions"]
    D --> E
    D --> F["Institute Commander Elite - Rust/Tauri command application"]
    C --> F
    F --> G["A Elite Estrangeira Institute - one executable and one update feed"]
```

The Zimbra operating model is the shared ticket discipline across the surfaces listed below:

- **Muse Electron Monitor** — the guided test template and the guided conversation use Platform Ticket 003, priority 3 URGENT, the `[TICKET]` continue marker, and the official stop markers `[INVALID_REQUEST]`, `[SCHEDULED_MAINTENANCE]`, and `[EMERGENCY_MAINTENANCE]`, each explained in plain language.
- **Checkpoint cycle** — every checkpoint is a ticket with an alphanumeric ID and a priority; the response is the ticket creation plus the ticket number returned, and the number is cited in every following message, including the WhatsApp summary.
- **GPT Commander** — the approval step follows the same ticket rule: a checkpoint decision is presented with its ticket number, ChatGPT approves or rejects by marker, and both sides confirm the same ticket state before the next checkpoint.
- **platform-blank-template** — the production trajectory runs as Platform Ticket 001 through Platform Ticket 011, with the same ticket ID, priority, response, maintenance, and backup rules.
- **institute-commander-elite** — the production trajectory of this repository runs as Platform Ticket 001 through Platform Ticket 014, with the same ticket ID, priority, response, maintenance, and backup rules.

```mermaid
flowchart LR
    A["Valid request - domain, priority, and detailed explanation"] --> B["Ticket created with alphanumeric ID"]
    B --> C["Ticket number returned - response complete"]
    C --> D["Monitor guided test"]
    C --> E["Checkpoint cycle"]
    C --> F["GPT Commander approval"]
    C --> G["Platform template tickets"]
    C --> I["Institute trajectory tickets"]
    D --> H["Number cited in every later message"]
    E --> H
    F --> H
    G --> H
    I --> H
```

## Operating model

Work in this repository runs on tickets, under the operating model of `platform-blank-template`. Every step is a ticket with an ID and a priority — 1 EMERGENCY, 2 IMMEDIATE, 3 URGENT, 4 ROUTINE, 5 SCHEDULE. A response means the ticket is created and the ticket number is returned, and the ticket number is cited in every following communication: commits, releases, and status reports. Maintenance is scheduled with prior notice and never runs automatically. Security and integrity maintenance travels on its own tickets, separate from feature changes. A daily off-site backup protects the repository state.

Tickets in this repository are named **Platform Ticket 001**, **Platform Ticket 002**, and so on, with complete words in every identifier. Ticket numbers are always cited together with the repository they belong to. The model is compatible with the Commander from the start: tickets use the checkpoint cycle fields the Commander displays — ticket ID, priority, recognized processes, and modifications — so a ticket from this repository loads into the Commander's checkpoint cycle details without conversion. The interlock carries the semantics of the Commander's input interlock: inputs locked during an active workflow, unlocked only for the program's own fill and send, released when the workflow completes, is stopped, or is disarmed. Ticket decisions use the approval markers the Commander already processes, and ticket summaries keep the short form the Commander forwards, so status from this repository reaches the operator through the channel used by every other checkpoint.

## Trajectory to production

- Platform Ticket 001 — Single-commit v1.0.2 release publish (priority 4 ROUTINE) — done: published as single root commit `99df582`, sole v1.0.2 release with the v1.0.2 update feed (setup 9,454,554 B plus signature); tree 525 files, v1.0.2 in 4 files, no 1.2.3 material. No further release changes while testing continues in Electron. Release checks to be watched.
- Platform Ticket 002 — Continuous integration green on main (priority 3 URGENT) — open: 11 checks on the new main (commit `99df582`): 2 success, 2 skipped, 7 failure. Security passed twice; authorization, both platform jobs (ubuntu-22.04, windows-latest, in candidate and release), and dependencies failed. Dependencies flipped from the one success on Dec 1 to failure now. The failing step is read from the run log before any edit.
- Platform Ticket 003 — On-PC install proof of v1.0.2 with auto-update from installed 1.0.1 (priority 3 URGENT) — open: the 1.0.0 to 1.0.1 auto-update is proven on the operator notebook. The 1.0.2 install and update proof on the operator notebook is still pending.
- Platform Ticket 004 — ChatGPT device-choice follow-up, named device captured (priority 3 URGENT) — open: the read-only approver is proven (question sent 1:45:57, 267 characters in 30,493 ms, nothing executed on either device). The captured reply did not name a recommended device. The follow-up send failed in the monitor with `send_not_found` and the Windows agent connection dropped.
- Platform Ticket 005 — Multi-AI relay completion, 3v3 then all-team (priority 4 ROUTINE) — in progress: best run reached 11 of 12 hops; the relay was reset by the 2026-12-01 memory deploy and has not been re-seeded since; Grok stays disabled on its free-tier limit.
- Platform Ticket 006 — Checkpoint cycle as a monitor template, one-action runner (priority 4 ROUTINE) — open: the guided test fields, the guided conversation, and checkpoint management are the beginner front; the full cycle runner (ticket, processes, modifications, approval, WhatsApp summary in one action) is not built yet.
- Platform Ticket 007 — Chat management for Claude, Grok, Gemini, and NotebookLM (priority 4 ROUTINE) — open: the same List chats, New chat, Toggle sidebar, Select all, and Delete selected buttons with per-site backend values; the template covers ChatGPT and DeepSeek today.
- Platform Ticket 008 — Memory values per AI verified one at a time (priority 4 ROUTINE) — open: Muse counts 50 memory files and the monitor memory is counted; ChatGPT memory is documented as settings, saved memories, and custom instructions; the exact location and count for Claude, DeepSeek, Gemini, Grok, and NotebookLM are still to be verified and recorded in this document.
- Platform Ticket 009 — Documentation and Institute framing (priority 5 SCHEDULE) — in progress: README, About, and topics are done through this revision; per-surface run instructions and the Institute module list are kept in sync.
- Platform Ticket 010 — Oracle AI Database formatting and linkage (priority 5 SCHEDULE) — open: the database must be formatted first; only then does the project connect, on an Elixir base with minimum JavaScript, holding ticket-by-ticket evolution records.
- Platform Ticket 011 — Illuminati hardening plan (priority 5 SCHEDULE) — open: secrecy and information control in health responses and denied-request logs, an extra gate layer rejecting unexpected headers, SHA-256 checksum verification of release artifacts, a secret-pattern scan in the audit workflow, and a backend startup self-check refusing unsafe bind and port configuration; presented, awaiting the operator's word.
- Platform Ticket 012 — Spoken language support (priority 5 SCHEDULE) — open: the specification is published in `platform-blank-template` (Platform Ticket 011); the implementation in institute-commander-elite follows the specification — local data records per language, offline fuzzy search, SVG assets, a voice-coverage field, and locale wiring.
- Platform Ticket 013 — Maintenance model (priority 5 SCHEDULE) — open: scheduled maintenance windows announced in advance, daily off-site backup, and security maintenance separated from feature work.
- Platform Ticket 014 — Production declaration (priority 5 SCHEDULE): the repository is declared production-ready when Platform Ticket 001 and Platform Ticket 002 are closed, Platform Ticket 003 is proven on the operator notebook, Platform Ticket 005 completes both relay modes, and the checkpoint template (Platform Ticket 006) runs end to end.

## Tools inventory — where we are and where we are going

One application is the destination. Today the tools are scattered across four surfaces. The inventory records what is counted, what is only reported, and what is still missing. The record exists so the merge into one application invents no tools and loses none.

| Surface | Tools counted | Evidence | Status |
| --- | --- | --- | --- |
| Hostinger Simulator — Windows agent | 25 tools | Agent v0.3.2 on the tailnet, port 8741, token stored only on the operator PC and rotated on every install | Count verified; the 25 tool names are not enumerated in this document yet — capture them from the agent's own tool list before merging |
| GPT Commander companion | 127-tool catalog (2026-11-29) | Availability does not equal authorization; Groq gives structured consultative decisions and delivery sends only with explicit approval | Catalog total reported; the full name list is not enumerated here yet |
| GPT Commander MCP server | 6 tools | `list_tabs`, `navigate`, `new_tab`, `select_tab`, `read_page`, `recent_events` — negotiation proven on the VM copy (2026-11-20) | Verified |
| Desktop Commander MCP through ChatGPT | 33 tools displayed, 28 names recovered | ChatGPT consulted only the device registry on 2026-12-02; ChatGPT executed no command and accessed no file; the effective routing was not verified | Gap: items 3.29–3.33 were not recovered — ask ChatGPT in a fresh chat for only items 3.29–3.33, never invent them |
| Muse Electron Monitor — external control API | 46 actions | Counted from `renderer.js` in the Muse Electron Monitor harness; the full list is below | Verified locally |

The 46 monitor actions, counted verbatim from `renderer.js`:

```text
advanceDialog, arm, askAiFill, camoDark, camoLight, camoOff, camouflage,
chatInventory, checkpoint, clear, clickText, copy, cssVars, deleteChats,
deleteChatsUi, deleteCheckpoints, disarm, fill, finishLimited, home,
inspect, listChats, listCheckpoints, loadCheckpoint, lock, newChat,
newCheckpoint, panelTab, paste, prepareLimited, relay, reload, reset,
saveCheckpoint, seed, selectAll, send, startLimited, startPingpong, stop,
stopPingpong, tab, themeProbe, toggleSidebar, unlock,
useConversationTemplate
```

The 46 actions group as: cycle control (arm, disarm, lock, unlock, seed, relay, fill, send, stop, reset, checkpoint, inspect), guided tests (preset003, preset004, askAiFill, prepareLimited, startLimited, finishLimited, useConversationTemplate, startPingpong, stopPingpong), checkpoints (listCheckpoints, saveCheckpoint, newCheckpoint, loadCheckpoint, deleteCheckpoints), chats (listChats, deleteChats, deleteChatsUi, newChat, chatInventory, toggleSidebar), navigation (tab, panelTab, advanceDialog, clickText, clear, reload, home), theme (camouflage, cssVars, themeProbe, camoDark, camoLight, camoOff), and clipboard (copy, paste, selectAll).

```mermaid
flowchart TD
    A["Today - four scattered tool sets"] --> B["Hostinger Simulator agent - 25 tools"]
    A --> C["GPT Commander - 127-tool catalog and 6 MCP tools"]
    A --> D["Desktop Commander MCP - 33 tools, 5 names missing"]
    A --> E["Muse Electron Monitor - 46 actions"]
    B --> F["One application - Institute Commander Elite"]
    C --> F
    D --> F
    E --> F
    F --> G["One tool registry - no duplicates"]
    F --> H["One ticket gate - Zimbra operating model"]
    F --> I["One approval gate - explicit approval before delivery"]
    F --> J["One memory, one metric set, one WhatsApp module"]
```

The merge rule: a tool enters the single application only after its name, its surface, and its evidence are recorded in the inventory. A reported total is never expanded into invented names, and a missing name stays missing until the owning surface returns the missing name.

Inventory updated 2026-12-03: the 2026-12-03 revision adds the Hostinger Simulator origin, the Zimbra usage map, and the full tools inventory for the single-application merge. A later revision on the same day adds the operating model and the Platform Ticket 001–014 trajectory to production.

## Memory in sync — one personalized memory across all AIs

The goal: every AI works from the same memory. Everything is personalized the same way: the operator, the company, the projects, the tickets, the decisions, and the preferences. One memory, many AIs.

Today the sync is not automatic. Each AI keeps its own memory in its own place. The places are different:

- **Muse** — memory lives in files: `MEMORY.md`, daily notes, people and group pages, and the memory bank. Counted locally: **50 memory files**. Probable (75% ±12%): Muse memory is the richest memory in the system. Basis: 50 memory files counted locally, against the monitor's 200 interactions and ChatGPT's settings. Muse memory is the reference the other AIs are aligned to.
- **Muse Electron Monitor** — memory lives beside the app in `monitor-memory.json`: session count, the last 200 interactions with delivery results, and a pending queue that resends failed WhatsApp forwards on the next start. The monitor also keeps sent-message hashes, disabled sites, saved checkpoints, and the conversation name in local storage.
- **ChatGPT** — memory lives in its own settings: saved memories and custom instructions. ChatGPT memory is set inside ChatGPT, not by the monitor. ChatGPT memory is not synced automatically.
- **Claude, DeepSeek, Gemini, Grok, NotebookLM** — each keeps its own memory in its own place (projects, account settings, saved information, chat history, per-notebook notes). The exact location and count for each one is still to be verified and recorded in this document — the correct values come next, one AI at a time.

What keeps the AIs in sync today is the monitor as a bridge. The ticket number, the markers, the checkpoint snapshots, and the WhatsApp summaries carry the same state to every AI. The operator re-enters the context on each tab. The ticket number cited in every message ties the conversations together.

```mermaid
flowchart TD
    A["One shared memory - operator, company, projects, tickets, decisions"] --> B["Muse - 50 memory files"]
    A --> C["Monitor - monitor-memory.json, 200 interactions, pending queue"]
    A --> D["ChatGPT - settings, saved memories, custom instructions"]
    A --> E["Claude, DeepSeek, Gemini, Grok, NotebookLM - each in its own place"]
    B --> F["Monitor bridge - ticket number, markers, checkpoints, WhatsApp summaries"]
    C --> F
    D --> F
    E --> F
    F --> G["Every AI personalized the same way"]
```

The destination is one shared memory inside Institute Commander Elite. The shared memory is stored in the Oracle AI Database once the database is formatted. One adapter per AI writes the AI's own memory in the AI's own place. Until then, no AI is claimed to be in sync unless the ticket, the marker, and the summary prove the sync.

## Virtual operator and the second notebook — interlocked, only when ready

Everything in this document is interconnected later for one reason: the virtual operator. The virtual operator is a real clone of the operator position. The virtual operator runs the ticket model, the memory, the tools, and the approval gate on more than one machine. The machines are interlocked so no machine acts alone.

The second notebook stays off until the ready gate is passed: the single application, the shared memory, the ticket model, and the tool registry. Only after the ready gate is passed does the second notebook stay on, working interlocked with the CTI notebook and IDS. When the second notebook powers on, the second notebook's future triggers run through the ticket gate, the approval gate, and the interlock — ticket first, approval before delivery, interlock on while a workflow runs.

There are two notebooks, not three:

- **CTI notebook (DESKTOP-5LF88FE)** — the main machine. The operator position today: the monitor, the agent, and the WhatsApp bridge.
- **IDS (DESKTOP-1SNVJU0)** — the second device on the private network, already connected.
- **Second notebook (desktop-94hbfhh)** — the other notebook. The second notebook's agent has never been verified on desktop-94hbfhh yet, so the second notebook stays off until the ready gate is passed; then the second notebook joins the interlock and stays on.

```mermaid
flowchart TD
    A["Virtual operator - one operator position, cloned"] --> B["CTI notebook - the main machine"]
    A --> C["IDS - second device"]
    A --> D["Second notebook - joins only when ready"]
    B --> E["Interlock - no machine acts alone"]
    C --> E
    D --> E
    E --> F["Ticket gate - Zimbra operating model"]
    E --> G["Approval gate - explicit approval before delivery"]
    D --> H["Power on - future triggers run through the same gates"]
```

## ChatGPT device choice — real test proof

This section is the proof of how the ChatGPT connection works. The proof was tested through the Muse Monitor on the ChatGPT tab.

The test: the monitor asked ChatGPT which computer to interact with — CTI (DESKTOP-5LF88FE) or IDS (DESKTOP-1SNVJU0) — and to list each connected device with its online status and agent version, and which MCP tools are available on each.

- The question was sent at 1:45:57.
- ChatGPT generated for 28,908 ms.
- The monitor detected the reply at 1:46:27: 267 characters, response time 30,493 ms.
- ChatGPT confirmed only the device inventory and the exposed tool catalog were inspected.
- No command, script, process, file change, or configuration change was executed on either device.
- The device-specific confirmation protocol remains in effect.

The honest limit: the captured reply did not name a recommended device. The monitor reads the last paragraph of the reply. The recommendation part was not captured. Two later sends to get a one-paragraph recommendation failed in the monitor with `send_not_found`. The Windows agent connection then dropped. The follow-up could not be completed from the monitor at that time.

Conclusion: ChatGPT acts as a read-only approver in the ChatGPT connection. ChatGPT inspects the inventory and the tool catalog. ChatGPT executes nothing. ChatGPT waits for a device-specific confirmation before any action. The choice of computer stays with the operator until ChatGPT returns a named recommendation in a captured reply.

The second notebook stays off. The second notebook is documented in this section only to complete the picture. The second notebook joins the interlock only after the ready gate is passed: single application, shared memory, ticket model, and tool registry.

## Project location

The Electron test harness lives on the operator Desktop as `muse-electron-monitor`. The shipped Rust/Tauri application lives in this repository.

<!-- MONITOR_TESTS_START -->
## Monitor tests before the Rust/Tauri move

```mermaid
flowchart TD
    A[Beginner opens Teste guiado] --> B[Choose example or AI fill]
    B --> C[Prepare]
    C --> D{Missing field?}
    D -- Yes --> E[Focus first missing field]
    E --> C
    D -- No --> F[Ticket ready]
    F --> G[Open Conversa]
    G --> H[Start test]
    H --> I[Send ticket]
    I --> J{Reply is TICKET marker?}
    J -- Yes --> K[Cycle complete]
    J -- No --> L[Show plain-language stop reason]
```


The Electron monitor remains the test bench before the Rust/Tauri implementation. The current verified test surface includes:

- Guided limited test fields for elderly people and children, with one step at a time, big controls, examples, AI fill, and publishing blocked unless an adult allows publishing.
- A single customizable guided conversation area: the name is editable, the AI follows the active tab, rounds default to 1, and the test template fills the needed values.
- Panel tabs separating Teste, Conversa, Checkpoints, Chats, and Mais so only one area is visible at a time.
- Checkpoint management with List checkpoints, Save checkpoint, New checkpoint, Load selected, Select all, and Delete selected.
- Zimbra operating-model values in the template: Platform Ticket 003, priority 3 URGENT, response defined as ticket creation plus ticket-number return, ticket number cited in subsequent communication, scheduled maintenance notice of 24 hours, emergency maintenance only for security and integrity, nightly incremental backup, weekly full backup kept for 30 days, and daily off-site backup.
- Official stop markers with beginner explanations: `[INVALID_REQUEST]` means the request is invalid and must include domain, priority, and a detailed explanation; `[SCHEDULED_MAINTENANCE]` means scheduled maintenance with 24-hour notice outside business hours; `[EMERGENCY_MAINTENANCE]` means emergency maintenance only to protect security and integrity.
- Manual send recovery: Enviar agora clears a stopped state, shows sending feedback, and reports failure in plain language instead of doing nothing silently.
- Ticket cycle proof: the Muse tab received `ticket` and replied `[TICKET]`.

The tests stay in the Electron monitor until the behavior is stable enough to move into Rust/Tauri.
<!-- MONITOR_TESTS_END -->
