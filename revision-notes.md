# Revision notes — Self-Incriminating Bug Lines

Limit (from main.ts): 200 characters, one line.
Original (131 chars): Bug: app deleted all 4,000 of my photos right after I tapped 'Delete all 4,000 photos' and confirmed twice — very suspicious timing
Title was: Suspicious Timing

## Round 1 — draft & score (2026-12-18)

Scoring: Punch = how hard the self-incrimination lands; Originality = not a stock
"user error" joke; Length fit = uses the 200-char "Long Comedy Jam" room without sagging.
Each /5.

| # | Candidate (short name) | Chars | Punch | Orig. | Length fit | Notes |
|---|------------------------|-------|-------|-------|------------|-------|
| 0 | original, confirmed twice | 131 | 4 | 4 | 3 | Repetition of "4,000" is the core gag; ending "very suspicious timing" is good but the middle stops at two confirmations — room to escalate. |
| 1 | + typed DELETE | 146 | 5 | 4 | 4 | Typing DELETE is a third, deliberate act; funnier because nobody types that by accident. Keeps the title gag. |
| 2 | + emptied Trash, ignored Undo | 144 | 5 | 4 | 4 | Two extra self-owns; "ignored Undo" is strong, but dropping "very" weakens the deadpan ending. |
| 3 | maliciously / demand investigation | 142 | 4 | 3 | 4 | "I demand an investigation" is a stock Karen-ish beat; less deadpan. |
| 4 | told it to, twice — suspicious | 78 | 3 | 3 | 2 | Punchy but wastes the long-form limit and loses the quoted button label, the best detail. |
| 5 | password / 'nice try' | 113 | 4 | 5 | 3 | Fresh scenario, but abandons the proven photos gag and the title. |
| 6 | muted/blocked/uninstalled | 113 | 4 | 3 | 3 | Escalation list is familiar; no quoted UI detail. |
| 7 | battery 1% / flashlight | 124 | 3 | 3 | 3 | Relatable but the blame ("faulty battery?") is weaker. |
| 8 | typed DELETE + emptied Trash, clearly a glitch | 143 | 5 | 4 | 5 | Four deliberate acts, then "clearly a glitch" — maximal denial after maximal effort. |
| 9 | selected all / totally unprovoked | 137 | 4 | 4 | 4 | "totally unprovoked" is funny; losing the quoted 'Delete all 4,000 photos' button hurts. |
| 10 | moments after / timing indeed | 134 | 4 | 4 | 3 | Marginal polish only, not a real revision. |

Round 1 decision: keep the photos scenario and the quoted button label (the
self-incriminating evidence), escalate the deliberate acts to four
(tap → confirm twice → type DELETE → empty Trash), and test endings
"very suspicious timing" vs "clearly a glitch" vs a combined deadpan ending
in round 2. Also test whether "of my" and "right after" earn their characters,
and whether a fifth act (declining a backup/Undo prompt) helps or sags.

## Round 2 — ending & rhythm test (2026-12-18, after a 130s gap)

| Variant | Chars | Verdict |
|---------|-------|---------|
| Round 1: "— clearly a glitch" | 143 | Solid denial, but "glitch" is the generic word every real bug report uses; wastes the title gag. |
| "right after … — very suspicious timing" | 155 | "right after" makes the timing claim itself the joke: the deletion was instant because it was ordered. Deadpan, matches title. |
| + "declined the backup" (5 acts) | 170 | List sags; also chronology muddles (declining a backup reads like a separate earlier decision). Cut. |
| + "ignored Undo" after Trash | 163 | Chronologically odd — Undo normally expires before/without emptying Trash. Cut. |
| "— totally unprovoked" | 145 | Funny, but "unprovoked" implies an attacker; "suspicious timing" implies a conspiracy, which is funnier. |
| "of my photos" instead of "right after" | 155 | Possessive grievance is nice, but "right after" does more comic work per character. |
| "with no warning" | 140 | The lie is good, but front-loading it spoils the escalation list that follows. |
| "— I want them back" | 143 | Sympathetic rather than incriminating; softens the reporter-is-the-culprit premise. |

Round 2 decision (final, 155 chars, limit 200):
Bug: app deleted all 4,000 photos right after I tapped 'Delete all 4,000 photos', confirmed twice, typed DELETE, and emptied Trash — very suspicious timing

Why it beats the original 131-char line: two extra deliberate acts
(typed DELETE, emptied Trash) turn a misclick alibi into a four-step
procedure the reporter performed on purpose, while the original quoted
button label and "very suspicious timing" punchline — and the title
"Suspicious Timing" — are preserved.
