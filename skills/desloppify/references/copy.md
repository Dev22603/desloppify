# Copy without the AI tells

This file distils copywriting (ai-tells), design-taste-frontend (copy, copy-voice, copy-tells) and
hallmark gate 19. The banned and capped word lists live in the library (`slop/copy/*.md`), where
the scanner runs them. This file is about how to write and fix copy.

## Diagnose first

- **A. Blank or slop:** no real voice, all claims. Rebuild from facts (below).
- **B. A real voice is there:** the owner's own words, odd and specific. Restore it, keep their
  vocabulary, and fix only the tells.
- **C. A point edit:** change only what was asked. Run the leave-it-alone test on every change: if
  the line was fine, leave it.

## Facts before sentences

Write a fact sheet before any copy:
- what is sold;
- to whom, and where;
- the price and the terms;
- every number, name, date and place the client gave;
- the proof that exists: a named quote, a customer who agreed to be shown, a real metric with its
  source;
- and, as its own entry, **what is absent.**

Every line on the page comes from the sheet. A claim with no fact behind it is cut, not
reworded. In a draft you may mark a gap as `[NEED: the monthly price]`; on a live page the
claim is removed and the gap is listed in the report.

## The rules

- **Headline:** names the category and the buyer, or the place, in about seven words. Example:
  "Bike repairs in Shoreditch, same day", not "Ride further, worry less."
- **One hard fact on the first screen:** a price, a time, a place, a count.
- **Headings name things.** They use nouns and sentence case and say what the section holds ("What
  it automates", "Plans and prices"). A bare category word ("Features", "Why us", "Solutions") is a
  label, not a heading.
- **Buttons are a verb plus an object:**
  - use "Book a table", "Start a 14-day trial" or "Read the setup guide";
  - not "Get started", "Learn more", "Submit" or "Explore".
  
  Keep the name through the flow: Publish, then Published.
- **Fix with facts, never synonyms.** "Seamless" swapped for "smooth" is the next tell. Ask what
  the word was standing in for: a time, a step removed, a thing that no longer breaks.
- **Reassurance, once, if true, beside the price.** It never sits as a chain under every CTA.
- **Uneven on purpose.** Real material is lumpy. Let lists be four or two items, not always three;
  let paragraphs differ in length.
- **Stacking rule.** Two capped patterns in one paragraph (a buzzword plus a triad, a contrast frame
  plus an em dash) means rewrite the whole paragraph.
- **Microcopy:**
  - an error says what happened and how to fix it, under its own field;
  - an empty state says what goes here and offers the first action;
  - a confirmation appears only after something real happened.

## Tests to run on every page

1. **Swap test.** Put a competitor's name in the h1 and in each heading. Any line still true says
   nothing about this client: rewrite it around a fact only they have.
2. **Fact test.** Could a reader check this line? If not, make it checkable or cut it.
3. **Read it aloud.** Every sentence that sounds like a slogan, a LinkedIn post or a chatbot gets
   rewritten.
4. **Over-correction check.** After fixing, look for the new habits that replace the banned ones:
   "rather than" multiplying, everything in pairs, every sentence a fragment, a deadpan joke closing
   every section.

## Not tells (leave them alone)

- plain "is" and "has";
- one true "no card needed" beside the price;
- a list of three when there really are three things;
- the client's own words, even when slightly odd;
- selling plainly on a sales page;
- literal uses of a banned word (a climbing harness, a seamless knit). Mark these with
  `desloppify-ignore`.
