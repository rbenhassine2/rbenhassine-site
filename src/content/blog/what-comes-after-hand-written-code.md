---
title: "What comes after hand-written code"
description: "A skill becomes a specialty and a higher one becomes the entry requirement. This time, the skill that gets revalued upward is specification and verification."
pubDate: 2026-12-03
tags: ["Software Engineering", "AI", "Programming", "Opinion"]
---

> **Series: The end of hand-written code**
> - [Part 1: Writing code was never the job](/blog/writing-code-was-never-the-job)
> - [Part 2: The abstractions we already handed off](/blog/abstractions-we-already-handed-off)
> - **Part 3: What comes after hand-written code** (this article)

The gist of where we are: some skills are becoming irrelevant, and some new skills are becoming mandatory. That is not a crisis. It is the same cycle the field has been running for seventy years, and getting it right matters more than getting it comforting.

## The cycle, stated accurately

Writing *assembly* became a niche once compilers arrived; before that, it was the baseline. Writing C became the new baseline for a generation, and now C itself is a specialty you reach for in kernels and drivers and embedded systems. Each time, a skill did not vanish, it narrowed. And each time, a higher-level skill became the entry requirement for everyone else.

This is the story of humanity, not just software. Being a coachman was a necessary skill in logistics and transportation, and the steam engine destroyed that particular job. But it did not destroy work, and I want to be careful about the word "destroyed". Coachmen did not vanish into nothing. Some became mechanics, some became dispatchers, and the broader economy absorbed the shift. Creative destruction revalues skills; it does not annihilate labor. The useful question is never "will jobs disappear". It is "which human skills get revalued upward this time".

For software, my answer is specification and verification.

## "Full formal verification" is too strong a phrase

I should not have thrown around "full formal verification" as if it were a setting you turn on. Verification is genuinely hard. Rice's theorem says that nontrivial properties of programs are undecidable in general, and even the tractable cases are expensive. Nobody is about to formally prove an arbitrary SaaS backend correct, end to end, and anyone who tells you otherwise is selling something.

What is real, and already in production in parts of the industry, is narrower. For well-specified properties in bounded domains, verification is practical. Model checking, type systems, SMT solvers, program logics, machine-checked proofs. CompCert is a C compiler whose correctness has been proven in Coq, and it ships. These are not toys, but they also do not scale to "your whole system, guaranteed".

The realistic future is therefore not "the LLM proves your program correct". It is that the *specification* becomes a precise, checkable artifact, and the translation from specification to code becomes something you can verify rather than something you audit by eye. Whether that happens through LLM-specific languages or, more likely, through existing verification front-ends, the direction is the same: the source of truth moves up, and the code becomes a derivation.

The new skill is writing specifications that are precise enough to be checked. That is hard, and it is the actual job that survives.

## The irony I keep coming back to

I said earlier that I do not think about how the CPython interpreter generates bytecode, that I just worry about my thing working under production constraints. That line cuts both ways, and it is the crux.

The reason "it works under production constraints" is true at all is verification: tests, types, invariants, review, monitoring. That is not made obsolete by AI-generated code. It is made *more* central, because generated code is unvetted, and you cannot trust it by reading it the way you trusted code you wrote line by line. When the code becomes a commodity you cannot audit by eye, the only thing that keeps it working is the part you can still audit: what it was supposed to do, and how you know it did it.

So the person who owns the specification and the verification owns the outcome. That is the job that does not go away.

Personally, I am in this for the joy of solving problems. If I can talk to an LLM and have it write the code for me, I will be more than happy to do so, the same way I was happy to let GCC write the assembly. Not because I stopped caring, but because my care moved to a different layer: what the thing must do, and how I know it does it.

Writing code was never the job. Specification and verification always were. The tools keep changing; that pair does not.
