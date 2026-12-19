# FindIt revamp

Intent: a school lost-and-found where a student finds their thing, or reports one, in under a minute.
Approved by the owner's "do everything needed"; the choices below are the builder's.

## Approaches
1. Restyle through the MUI theme and fix layout bugs. Small diff, keeps routes and tests. **Chosen.**
2. Replace MUI with Tailwind only. Cleaner, but rewrites every page.
3. Rebuild from scratch. Highest risk, nothing to gain.

## Look: the lost property desk
- Signature: every item is a claim tag (punched hole, short tag number). Everything else stays quiet.
- Colors: ink `#17233B`, locker blue `#2F5DD0`, tag yellow `#F2C14E`, surface `#F5F7FA`, found `#1F8A5B`, lost `#C4432B`. Dark mode keeps the same hues.
- Type: Bricolage Grotesque for headings, Atkinson Hyperlegible for body.
- Left aligned. Sentence case. No all-caps eyebrows, no gradients, no hover lift on every card.
- Home opens with search and two actions: "I lost something", "I found something".

## Constraints
- Keep routes, `mock-store` behaviour, accessible names used by `e2e/`, mobile layout, visible focus, reduced motion.
- MUI 9: layout props go in `sx`, not as component props.
- No new dependencies.

## Non-goals
Wiring Supabase fully, email, new features.
