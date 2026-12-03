---
title: "Writing code was never the job"
description: "The craft was never the typing. What survives every layer of abstraction is the work of specifying a system precisely and verifying that what runs matches what you intended."
pubDate: 2026-12-01
tags: ["Software Engineering", "AI", "Programming", "Opinion"]
---

> **Series: The end of hand-written code**
> - **Part 1: Writing code was never the job** (this article)
> - [Part 2: The abstractions we already handed off](/blog/abstractions-we-already-handed-off)
> - [Part 3: What comes after hand-written code](/blog/what-comes-after-hand-written-code)

There is a lot of talk right now about what gets called "cognitive decline", the fear that engineers are losing the ability to reason about systems because they lean on an AI to do the thinking. Underneath most of it sits an assumption that writing code will still be a relevant skill a year or two from now.

I do not think it will be. But I also think that assumption misses what the skill actually was. If you believe the craft is the typing, then of course an LLM looks like the end of the craft. If the craft is something else, the picture changes completely.

## The craft was never the typing

Go back far enough and programmers did not write code at all. The ENIAC was programmed by rewiring plugboards. Then came assemblers, which let you write symbols instead of machine code. Then FORTRAN and the first compilers, which let you write arithmetic instead of registers. Then C, then Java, then Python. At every step, a cohort of practitioners insisted the new tool would make people dumber, and at every step the field got bigger and the work got more ambitious.

The medium changed. The discipline did not. That is the sentence this whole argument hangs on.

## What actually happened when we delegated assembly

For years I wrote C and was happy to let GCC turn it into assembly and binary. But it is not honest to say I stopped thinking about the machine. I stopped thinking in *instructions* and started thinking in *data layout*: how a struct was arranged so a loop walked memory in order, whether a hot path was branchy, whether an allocation pattern would thrash the cache. The compiler did not delete my reasoning about cache. It moved that reasoning up a level, from "which register" to "which layout".

That is what abstraction always does. It does not remove the need to think. It relocates the thinking to a higher level, and it only feels like a loss of skill if you measure skill by keystrokes at the old level.

## The compiler was never the guarantee people pretend it was

The usual defense of the old tools is that they were formal and the new ones are not. The compiler had a spec, so trusting it was safe.

The C language has undefined behavior, whole regions where the standard explicitly refuses to define what happens. GCC itself is not formally verified; it is a large pile of heuristics that happens to be trustworthy. Cross-compile to a different CPU and behavior shifts in ways you cannot see from the source. And yet we trusted it anyway, and we were right to.

Why? Not because the translation was guaranteed. Because the *contract* was checkable. I could read my C, and I could run my tests against the compiled binary. I never needed to audit the generated assembly to know whether my program did what I intended. I needed to be able to state what I intended, precisely enough, and to check the output against it.

There is even a C compiler that is formally verified: CompCert, built at INRIA and proven correct in the Coq proof assistant. It is not the compiler most of us use, because it is slower and more conservative. But it proves something important: "the translator reasons correctly" can itself be turned into a verified property. That is not a reason to fear the next abstraction. It is a preview of where the field is going.

## The objection that actually matters

Here is the strongest case against my thesis, and I want to meet it head on.

"Design decisions happen while you write the code," the objection goes. "You can write a spec on a ticket and the real decisions still get made in the loop." And today, that is mostly true. But it is true because our specification language is too weak to carry the design. A JIRA ticket and a paragraph of natural language cannot hold the weight of a system's decisions, so the decisions leak into the code, and whoever types the code makes them.

That is a property of today's tools, not of the job. When the specification language becomes precise enough to be the source of truth, the design lives in the specification, and the code becomes a mechanical derivation of it. That is exactly what happened when C made the *portable program* the source of truth instead of the hand-written assembly. The same shift is happening now, one level up.

Writing code was never the job. The job was always to specify a system precisely enough, and to verify that what runs matches what you intended. The medium changed before. It is changing again.

Continue to [Part 2: The abstractions we already handed off](/blog/abstractions-we-already-handed-off).
