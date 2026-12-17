---
title: "How the lab write‑ups here are structured"
description: "The template every solution follows: recon, foothold, escalation, and the part most write-ups skip."
date: 2026-12-15
level: beginner
tags: [methodology, htb]
---

Every lab solution on the night side follows the same shape, so you can stop reading at any point and try the
next step yourself.

## Ground rules

- **Retired machines only.** Training platforms ask that solutions to active machines stay private, and
  publishing them spoils the point for everyone still working.
- **No flags.** The write-up shows the path, never the answer strings.
- **Explain the why.** A command without the reasoning behind it teaches nothing.

## The shape of a write-up

### 1. Recon

What is exposed, and how I found out. For example, a first scan of the lab target:

```bash
# Lab target only: an address inside the training platform's VPN
nmap -sC -sV -oN scans/initial.txt 10.10.10.10
```

Then what each open service suggests, and which one I chose to look at first and why.

### 2. Foothold

The first way in: the weakness, how I recognised it, and the dead ends on the way. Dead ends stay in, since
they are where most of the learning is.

### 3. Privilege escalation

From a low-privileged shell to full control. What I enumerated, and what stood out.

### 4. The defender's view

The part most write-ups skip, and the reason this site has a day side:

- What would this attack have looked like in the logs?
- Which single change would have stopped it earliest?
- What is the real-world equivalent of this lab weakness?

## Stuck?

Each section opens with a one-line hint before the full explanation. Read the hint, close the tab, and try
again for twenty minutes. Solving it with a nudge is still solving it.
