---
title: "Passwords, managers and second factors, in plain language"
description: "Three changes that stop the large majority of account takeovers, and why each one works."
date: 2026-12-12
level: beginner
tags: [passwords, mfa, basics]
---

Most accounts are not "hacked" in any clever way. Someone tries a password that leaked from another site, and
it works. Everything below is about breaking that chain.

## 1. A different password everywhere

When one site is breached, attackers try the leaked email and password pairs on every other popular service.
This is called credential stuffing. A unique password per site means one breach stays one breach.

## 2. A password manager, because nobody can remember that

A password manager generates and remembers a long random password for every site. You remember one strong
master password, ideally a few unrelated words in a row, which is long and still typeable.

A side benefit people overlook: the manager fills passwords only on the real site's address. On a look-alike
phishing page it stays quiet, which is a warning in itself.

## 3. A second factor

With two-factor authentication a stolen password is not enough. From strongest to weakest:

| Method | Notes |
| --- | --- |
| Passkey or hardware security key | Cannot be phished, because it is bound to the real site |
| Authenticator app | Good. Codes can still be typed into a fake page |
| SMS code | Much better than nothing, weakest of the three |

Turn it on for email first. Email resets everything else.

## 4. Keep the way back in

Save the backup codes the service gives you, on paper or in the manager, somewhere that is not the phone they
protect. Most painful lockouts are people with good security and no recovery path.

## The short version

Unique passwords, kept in a manager, with a second factor on email and money. Do those and you are a harder
target than nearly everyone.
