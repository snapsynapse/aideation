# AIdeation

[![Project Status: Unsupported](https://www.repostatus.org/badges/latest/unsupported.svg)](https://www.repostatus.org/#project-statuses)

AIdeation was a free thinking partner for getting unstuck. People brought it half an idea, and it helped them find the next move without taking the idea away from them. Sam Rogers built it at Snap Synapse in June 2025 and retired it in December 2026.

This repository is the record. Nothing here is maintained, and none of the hosted versions run any more.

![AIdeation as a Claude Artifact: describe a creative challenge, add constraints and what success looks like, pick a twist such as Only Metaphors or Opposite Day, then generate creative sparks](assets/claude-artifact.png)

## What it was

- A placeholder page at aideation.dev, April 2025: "something that blends AI, systems thinking, and unapologetically weird ideas," with a contact form.
- A free ChatGPT Custom GPT, launched June 28, 2025.
- A Claude Artifact with its own interface, summer 2025.
- A Perplexity Space, 2025.
- A landing page at aideation.dev that sent each visitor to ChatGPT or Claude after a five-second countdown.
- A private ChatGPT plugin, version 0.15.2, October 2026. It was never published.

The instructions drew on lateral thinking card decks and methods (Creative Whack Pack, Oblique Strategies, KnowBrainer, Thinkpak, Innovation Tactics, ValAdd Insight) and on Sam Rogers's book *Just Do The Thing*. Later versions were rewritten as a facilitator, not a solver: one move at a time, and the idea stays the person's own.

## Contents

| Path | What it is |
|---|---|
| `instructions/2025-06-chatgpt-gpt.md` | Custom GPT instructions at launch |
| `instructions/2025-claude.md` | Instructions for the Claude version |
| `instructions/2025-perplexity-space.md` | Instructions for the Perplexity Space |
| `instructions/2025-12-chatgpt-gpt.md` | Custom GPT instructions at the end of 2025 |
| `instructions/2026-chatgpt-gpt-final.md` | The final Custom GPT configuration, the facilitator rewrite |
| `instructions/2026-10-chatgpt-plugin-skill.md` | The private ChatGPT plugin's skill text, version 0.15.2 |
| `artifact/aideation-app.tsx` | Source of the Claude Artifact (React) |
| `site/index.html` | The aideation.dev landing page that routed visitors |
| `site/robots.txt` | The aideation.dev robots file |
| `site/2025-04-placeholder/` | The April 2025 placeholder page and its contact form (`index.html`, `index.php`, `send.php`) |
| `references/just-do-the-thing.pdf` | *Just Do The Thing: A Guide* (2017), the book later versions were given as a reference file |
| `assets/` | Logo and screenshots |

The addresses in `site/2025-04-placeholder/send.php` were changed to snapsynapse@gmail.com in December 2026; the original sent to contact@ and from no-reply@ the site's own domain.

## Why it ended

It didn't find enough of an audience to keep building. OpenAI's retirement of Custom GPTs, with December 11, 2026 as the last day they worked, settled it, and AIdeation was retired on every platform.

The record post: https://sam-rogers.com/aideation-for-the-record

## License

Code (`artifact/`, `site/`) is under the [MIT License](LICENSE). Instructions, text and images are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

*Just Do The Thing* (`references/just-do-the-thing.pdf`) is not under either license. It's Copyright 2017 Clear Mind Publishing LLC, All Rights Reserved, included here by its author as the reference file AIdeation used.

Part of a season of pruning at [Snap Synapse](https://snapsynapse.com/).
