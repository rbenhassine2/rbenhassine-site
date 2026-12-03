---
title: "The abstractions we already handed off"
description: "Every major abstraction removed friction and kept the reasoning, which is what widened the field. The next one is different, because it threatens to move the human out of the loop."
pubDate: 2026-12-02
tags: ["Software Engineering", "AI", "Programming", "Opinion"]
---

> **Series: The end of hand-written code**
> - [Part 1: Writing code was never the job](/blog/writing-code-was-never-the-job)
> - **Part 2: The abstractions we already handed off** (this article)
> - [Part 3: What comes after hand-written code](/blog/what-comes-after-hand-written-code)

A quote from High Performance Python (3rd Edition), by Micha Gorelick and Ian Ozsvald, page 14:

> A second, more fundamental problem comes from Python's dynamic types and the language not being compiled. As many C programmers have learned throughout the years, the compiler is often smarter than you are. When compiling code that is typed and static, the compiler can do many tricks to change the way things are laid out and how the CPU will run certain instructions in order to optimize them.

The quote is about a specific thing: dynamic typing versus static compilation. But it is one instance of a general pattern. We have always built tools that reason more than the person using them, and every time, the skill that got handed off was a mechanical one, not the reasoning one.

## Python did not remove the reasoning. It removed the friction

Python's real achievement was not that it is "easy". It is that it removed systems friction while leaving the reasoning surface intact.

A researcher doing weather modeling in Python still has to understand the physics and the numerics. What they no longer had to understand was `malloc` and linker errors and type ceremony. NumPy and the ecosystem around it made scientific computing accessible to domains that had no interest in being systems programmers. That shift is real and well documented: astronomy, genetics, meteorology, econometrics all adopted Python because it let them spend their attention on the domain instead of the machine.

Notice what did not happen. Nobody forgot the physics. The reasoning stayed where it always was; only the friction went away. That is the honest description of every good abstraction, and it is also the honest description of what AI-assisted coding is trying to do: remove the friction of expressing intent in a low-level language, while leaving the reasoning about the problem in your hands.

## "Easier" is the wrong word

The standard telling of our history is a ladder of increasing ease: C is easier than assembly, Java easier than C, Python easier than Java. That telling is not wrong, but "easier" hides what is actually happening, and what is hidden matters for the AI question.

Each step was a trade, not a pure win. C did not make assembly obsolete; it made whole classes of programs tractable and portable, while assembly survived in the narrow places where manual control still pays. Java did not make C obsolete; it traded manual memory management for a garbage collector and a virtual machine, and paid for that in control and in performance. Python traded raw speed for expressiveness. Every step gave up some control and some predictability, and in exchange more programs got written, by more people, with fewer mechanical errors.

And every step left a residue: a smaller, more specialized group that keeps doing the old thing where the trade does not pay. The point is not that we "lost" the old skill. The point is that the old skill became a specialty, and a new, higher-level skill became the entry requirement.

## Fixing the "internet without C" line

I used to say the internet could not work without "C abstractions" for TCP/IP and Ethernet. That phrasing is sloppy. TCP/IP is a protocol, and Ethernet is hardware. What is true is that the software those things depend on, the kernel network stacks and the device drivers and the socket layers, is written in C, and increasingly in Rust, because that layer has to be close to the hardware and predictable in its behavior.

C is not a mystical force holding the internet together. It is the substrate a specific, important layer happens to be built on. That is worth being precise about, because it matters for the next argument. C is where the reasoning about the machine lives, and that layer of the stack is not going anywhere.

## The thing that is actually new

Here is where this abstraction stops resembling the previous ones.

Every prior abstraction moved the human up a level but kept a human in the loop, holding the intent. When the compiler emitted assembly, you could, in principle, open the output and see what it did, and the tests you wrote checked the result. The reasoning had moved, but it had not disappeared, and it was still yours.

This next abstraction is different. Natural language becomes the specification, and the translation is a probabilistic model whose internals nobody fully audits. You cannot open the layer below and check the reasoning, because there is no legible layer below, just weights. That is not "one more step up the ladder". It is a step where the ability to inspect the layer below evaporates.

That is the caveat worth taking seriously, and it is the reason the last piece has to get the forward-looking part right.

Continue to [Part 3: What comes after hand-written code](/blog/what-comes-after-hand-written-code).
