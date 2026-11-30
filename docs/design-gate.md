# The design gate

Nothing gets designed or built from this repo without going through the design principles first. That is the gate. It is the same gate this project has always built under, and it binds everyone who builds here. Astra: this means you.

Every design direction is run through the design guide as a filter before it is shown or built from. Not after. Not just the big pieces. Everything, at least through the principles, every time.

## The filters, in order

Before designing anything, state and run these, in this order:

1. **The ask exactly as stated.** Nothing added, nothing reinterpreted. The ask is the spec.
2. **The standing rulings.** New glass only. Token colors only. Edges locked to the piece's own color. Set card sizes. Sliders as the house control. A ruling already made is not reopened by a new page.
3. **Production is the truth.** Where the guide and live zaylist.com disagree, production wins and the guide gets flagged.
4. **Investor mindfulness on all copy.** Fast to understand, honest about what is shipped and what is a stub, numbers and dates where they exist. The five investor points are content for the Business and Growth books only. Mindful everywhere, pitching nowhere.
5. **Guide form for guide work.** Z-Black ground. Barlow Condensed, Barlow, JetBrains Mono. The spectrum in its canonical order. The founder's voice. No em dashes in paragraphs.
6. **Verify by operating.** A thing is done when its controls have been worked by hand, not when it renders or its source reads clean.
7. **Report only the state earned.** Demo, built, deployed, live-verified are four different claims. Report the one that was earned, the same day it changes.

## Tokens are law

Design values come from the token system. New CSS uses var(--*) tokens only, and the build's token guard fails deploys on raw hex. If a value is not in the tokens, that is a guide question, not a license to hardcode one.

## The current phase

Tucker's words: "Things are a little loose right now as far as the design guide goes — but our buttons, our glass, our token colors, and our fonts stay correct. Everything else can be a little loose until the new guide lands."

So the filter still runs first, same as always. Inside it, four things are strict right now: our buttons, our glass, our token colors, and our fonts. Those stay correct, no looseness. Everything else can be a little loose until the new guide lands. Loose is a phase, not a repeal.

## The gate survives the new guide

A new design guide is coming. When it lands, it becomes the filter: its principles are what everything runs through. The gate itself does not change. The principles can be replaced. The rule that everything passes through them cannot.

The gate is a statement before designing, never a blocker. State it, run it, build.
