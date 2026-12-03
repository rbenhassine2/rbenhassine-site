---
title: "Writing code was never the job"
description: "Hand-writing code is on the way out. We have already handed off code generation to compilers once, and nobody called that a loss of skill."
pubDate: 2026-12-01
tags: ["Software Engineering", "AI", "Programming", "Opinion"]
---

> **Series: The end of hand-written code**
> - **Part 1: Writing code was never the job** (this article)
> - [Part 2: The abstractions we already handed off](/blog/abstractions-we-already-handed-off)
> - [Part 3: What comes after hand-written code](/blog/what-comes-after-hand-written-code)

There is a lot of talk right now about what gets called "cognitive decline", the fear that engineers are losing the ability to reason about systems because they lean on an AI to do the thinking. Underneath most of it sits an assumption that writing code will still be a relevant skill a year or two from now.

I do not think it will be.

Look at the history of our own field. Nobody writes binary or prints ASICs anymore. It is rare that you need assembly. Very uncommon are the cases where you truly need C, Zig, or Rust. We lost those skills. But we replaced them with others.

That is the part people keep skipping. Writing the code has never been the job. Designing systems always was.

## We already delegated the hard part

For years I wrote C and was perfectly happy to let GCC turn it into assembly and binary. Did I ask whether it would use cache locality effectively? No. Did I worry about interrupt sequencing? No. Did I worry about loop inlining? No.

The list of things GCC optimizes is longer than I could write here, and I do not know most of them. Yet I was still happy to leave generating assembly and binary to it. I did not consider that a loss of skill. I considered it the tool doing its job.

The common objection is that GCC had a formal definition for the C language, so its translation was fully specified and therefore safe. That is not really true. Intel CPUs differed feature-wise. Even power consumption and frequency unlocking changed behavior slightly, to say nothing of physical cache and memory protection. And let us not even get into ARM. On top of that, C itself had too many cases of undefined behavior. So no, GCC did not have a fully defined translation mechanism, especially once you consider cross-compilation and undefined behavior.

The point is not that the compiler was perfect. The point is that we were happy to trust it anyway. That trust is the whole job.

Continue to [Part 2: The abstractions we already handed off](/blog/abstractions-we-already-handed-off).
