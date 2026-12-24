---
title: "Three Open Courses, One Rule: AI Workers Need Limits They Cannot Change"
excerpt: "Panaversity's courses on AI-native startups, physical AI and cyber defence look very different. Under all three I found the same engineering rule: the AI proposes, and something outside the AI decides."
description: "A practical look at three open Panaversity courses on AI-native startups, physical AI workers and AI cyber defence, and the one design rule they share."
abstract: "The AI-Native Founders Academy, Build Physical AI Workers, and AI vs. AI teach three different jobs: starting a company, running devices, and defending a network. This article explains what each one builds, the control pattern they share, what is still unfinished, and how to choose where to start."
author: "Asadullah Shafique"
date: 2026-12-24
category: agentic-ai
tags: ["Agentic AI", "AI-Native Startups", "Physical AI", "Cybersecurity", "Panaversity"]
accentColor: "#10b981"
related: ["ksor-knowledge-system-of-record", "closing-the-deployment-gap", "architecture-of-agentic-ai"]
---

An AI worker records a bakery's expense. Another opens a vent in a flour store. A third spots a suspicious login at 3 a.m.

These are three different jobs with three different risks. They come from three open courses by Panaversity, all public on GitHub. I read their guides side by side, and one question kept coming back:

> When the AI is wrong, what stops the mistake from becoming real?

All three courses give the same kind of answer. The AI may propose an action, but something outside the AI decides whether it happens.

**Where I stand:** I study in the Panaversity community and I am a member of its AI Examination Board, so I am not a neutral reviewer. I have started Step 00 of the Founders Academy. I have forked the other two courses but not started them. This is a reading of their design, not a report of finishing them.

## The three courses at a glance

| Course | What you build | What can go wrong | Size |
| --- | --- | --- | --- |
| [AI-Native Founders Academy](https://github.com/panaversity/learn-ai-native-startup) | Ledger Desk, an AI bookkeeping company | Wrong records, or a product nobody needs | 51 steps, plus 3 for the exam |
| [Build Physical AI Workers](https://github.com/panaversity/learn-physical-ai) | A worker that runs a bakery's flour store | An unsafe action on a real device | 29 graded steps, plus 3 for the exam |
| [AI vs. AI](https://github.com/panaversity/learn-ai-vs-ai-cybersecurity) | Sentinel, an AI defender for a practice bank | A missed attack, or a harmful response | 37 steps, including 3 for the exam |

## 1. The Founders Academy: prove the need first

The practice company is Ledger Desk. It keeps the books for small shops, and the owner simply sends it a message or a photo of a receipt.

Two ideas stood out for me.

**The gates can say no.** The academy has four stages: Idea, MVP, Launch and Scale. Each ends with a test. At the Idea gate, you can decide to continue, change direction, start by selling a service, or stop. All of these can pass. You are graded on your evidence and honesty, not on whether the idea worked.

**You own the core.** The product should work inside AI apps such as Claude and ChatGPT, and also on its own. Under it sit three kinds of record:

- **KSoR** holds approved knowledge.
- **SSoR** tracks what happened in each case, and why.
- **DSoR** controls every action on the customer's own records.

I wrote about the first one in [KSOR: The System of Record for Reliable Agentic AI](/blog/ksor-knowledge-system-of-record).

## 2. Physical AI: a stop button the AI cannot undo

This course gives the same bookkeeping worker a body: sensors, a vent, a light, a buzzer and a stop button. Everything can run in a free simulator on a normal laptop. A real kit costs about US$13 and is optional. Model calls in live runs can still cost a little.

Each command must pass three checks:

1. **The policy gate** asks who wants this, and whether they are allowed.
2. **The site twin**, a live record of the device's state, asks whether the command fits what is happening now.
3. **The device** enforces its own limits, even on an approved command.

If the internet fails, the device still follows its local safety rules. If a person presses stop, no agent can undo it.

The course also prepares you for the Model Hardware Standard (MHS), a planned common way for AI agents to work with devices. The course says clearly that the specification is not public yet. So the right words are "designed to be ready for MHS", not "MHS-compliant".

## 3. AI vs. AI: permission comes before skill

Here you defend Valmora, an invented bank that runs inside your own laptop. You build two agents. **Raider** attacks the practice bank. **Sentinel** watches, investigates and suggests a response. A person approves anything that changes a system.

Every security step follows one loop: find the weakness, attack it in your own lab, fix it, prove the fix, then add a rule to detect it next time.

The ethics are strict. You sign a pledge at Step 00, and you may attack only the lab systems on the approved list. Breaking a rule fails the whole course, however good your other work is.

One lesson matters to anyone who builds agents, not only to security teams. In Step 24, you hide instructions inside a ticket, an email and a PDF, and try to trick the bank's support worker. Then you add layers of protection, so that fooling the AI is no longer enough to cause harm.

## The rule they share

| | Startup | Physical AI | Cyber defence |
| --- | --- | --- | --- |
| **AI proposes** | A bookkeeping entry | A device command | A block or isolation |
| **Outside the AI** | A controlled door to the records | Gate, twin and device limits | Short allow-list, signed and logged |
| **A person** | Approves what matters | Approves, and can press stop | Approves system changes |

This matches how I think about my own work. In [GuardrailAI](/systems/guardrailai), compliance checks are fixed rules in code, and each decision goes into a hash-chained audit log. The model is not asked to judge itself.

A prompt that says "please be careful" is a request. A check the model cannot skip is a control.

## What is not finished

- MHS has no public specification yet, so that part may change.
- In the Founders Academy, the DSoR has a written specification but no reference code, and the SSoR is still a design idea.
- The cyber course asks for a laptop with 16 GB of memory, and says this minimum is still being tested on Windows and Intel Macs.

I see it as a good sign that the courses say these things openly.

## Where should you start?

- **You want to build a business:** start with the Founders Academy.
- **You want to work with devices or factories:** Physical AI is Part IV of the Academy, so most people should plan for the earlier parts first. If you are already a robotics, embedded or factory engineer, you can enter directly through Step 00b.
- **You want a security career:** AI vs. AI stands alone and teaches networking from zero.

My choice is the Founders Academy first, one step at a time.

## Five questions for any AI worker

Before you trust an agent with real work, ask:

1. What is it allowed to do, and where is that written outside the prompt?
2. Which actions need a person's approval?
3. What happens if the network or the model fails?
4. Can a person stop it, and can the AI undo that stop?
5. Can you show what it did, and why?

If you cannot answer all five, the agent is still a demo.

*Course details were checked against the three public repositories on 24 December 2026. They are updated often, so please check them for the latest version.*
