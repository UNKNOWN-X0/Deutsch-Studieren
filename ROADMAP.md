# Roadmap

Open directions for the German vocabulary trainer. Each item leaves this file when it ships; git keeps finished plans. Every item has an issue with its plan.

## Direction

A quick, free vocabulary trainer that runs in any browser with no account: practise both directions in several modes, bring back the words you miss, and fetch new topics online when the bundled list runs out. Stay dependency-free and keep progress in the browser.

### Milestones

Each [milestone](https://github.com/UNKNOWN-X0/Deutsch-Studieren/milestones) is the version that ships its issues. Now, Next and Later below say what comes first; the milestone says what ships together.

| Version | What it gives you | Issues |
| --- | --- | --- |
| [v3.3.0 Matching for everyone](https://github.com/UNKNOWN-X0/Deutsch-Studieren/milestone/3) | Matching counts towards progress and works from the keyboard; the page is readable and calm | [#21](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/21), [#22](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/22), [#26](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/26), [#40](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/40) |
| [v3.4.0 Reliable online words](https://github.com/UNKNOWN-X0/Deutsch-Studieren/milestone/4) | Good replies only, one load at a time, and a clear message at the free limit | [#23](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/23), [#24](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/24) |
| [v3.5.0 Listening and sentences](https://github.com/UNKNOWN-X0/Deutsch-Studieren/milestone/5) | Listening Dictation and Sentence Builder | [#12](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/12) |
| [v3.6.0 Words with levels](https://github.com/UNKNOWN-X0/Deutsch-Studieren/milestone/6) | One clear word format, one entry per word, and a level from A1 to C2 | [#41](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/41), [#42](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/42), [#43](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/43), [#44](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/44) |
| [v4.0.0 Any word list](https://github.com/UNKNOWN-X0/Deutsch-Studieren/milestone/7) | Every mode works with every source: bundled, your own list, or a database | [#45](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/45), [#46](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/46), [#47](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/47), [#48](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/48) |
| [v4.1.0 Practice that adapts](https://github.com/UNKNOWN-X0/Deutsch-Studieren/milestone/8) | The app knows what is due, what you got wrong and where you stand | [#49](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/49), [#50](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/50), [#51](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/51), [#52](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/52) |
| [v4.2.0 More ways to practise](https://github.com/UNKNOWN-X0/Deutsch-Studieren/milestone/9) | Plurals, verb forms, sound, and practice without internet | [#53](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/53), [#54](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/54), [#55](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/55), [#56](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/56) |

Every issue has a type (`bug`, `enhancement` or `documentation`), one or two `area:` labels for the part of the app, and a `roadmap:` label that matches its section here.

## Now

**Matching counts** (stated 2026-12-02, [#21](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/21)). Matching never updates the score or spaced repetition. *Done when* it does, with tests.

**Keyboard and screen-reader access** (stated 2026-12-02, [#22](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/22)). Matching cards are not focusable, feedback is not announced, German text is not marked `lang="de"`. *Done when* a keyboard-only browser test completes a matching round.

**Design check findings** (stated 2026-12-02, [#26](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/26)). Header contrast, looping motion without a reduced-motion switch, side-stripe boxes and glow. *Done when* the design check is clean for `index.html`.

**On a phone, the question sits below four score boxes** (stated 2026-12-31, [#40](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/40)). At 390 px the four score boxes and the spaced-repetition note fill the screen, so the question and the answers are below the fold. *Done when* a full question can be answered on a phone without scrolling.

## Next

**MyMemory quota and errors** (stated 2026-12-02, [#23](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/23)). Quota and error replies are not checked and echo translations are kept. *Done when* they are filtered and the user sees a quota message.

**One online load at a time** (stated 2026-12-02, [#24](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/24)). Start can run twice while online words load. *Done when* a double click sends one request.

## Later

**Listening Dictation and Sentence Builder** (stated 2026-11-19, [#12](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/12)). Bring both modes back from the archived rewrite.

**One clear format for every word, with a checker** (stated 2026-12-31, [#41](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/41)). The modes read fields such as `word_de` and `forms.plural` directly, and nothing describes them. *Done when* every bundled word passes the checker, and saved progress survives the change.

**One entry per word, with all its meanings** (stated 2026-12-31, [#42](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/42)). 86 German words are in the list more than once, for example *sie* and *wie*. *Done when* each word is asked once per round and has one progress record.

**Choose a source for word levels (A1 to C2)** (stated 2026-12-31, [#43](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/43)). Levels must come from a source we may use. *Done when* the owner has chosen a source, and its licence allows the use.

**Word levels A1 to C2 in every category** (stated 2026-12-31, [#44](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/44)). Learners study by level, but the app only offers topics. *Done when* a learner can practise, for example, A2 food words only.

**Practice modes work with any word source** (stated 2026-12-31, [#45](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/45)). Bundled and online words take different paths through the code, and the modes know about both. *Done when* a new source can be added in one file, without touching a mode.

**Each mode says what a word needs** (stated 2026-12-31, [#46](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/46)). The der/die/das mode needs nouns with an article, a plural mode needs plurals, dictation needs a voice. *Done when* no mode can be started that has nothing to ask.

**Practise your own word list** (stated 2026-12-31, [#47](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/47)). Learners have lists from a course or a book, but can only use ours or an online topic. *Done when* a pasted list of ten words can be practised in every mode it fits, and is still there after a reload.

**Load words from a vocabulary database** (stated 2026-12-31, [#48](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/48)). The list is a file inside the app, so every new word needs a new version. *Done when* the app takes words from a versioned address and still works offline.

**Bring words back on the right day** (stated 2026-12-31, [#49](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/49)). Missed words come back more often within a session, but the app does not plan ahead. *Done when* a word answered correctly today returns after growing gaps.

**Practise only my mistakes** (stated 2026-12-31, [#50](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/50)). After a session there is no way to repeat just the words that went wrong. *Done when* the missed words of a session can be repeated with one tap.

**Back up progress and move it to another device** (stated 2026-12-31, [#51](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/51)). Progress lives in one browser. *Done when* progress exported on one device can be used on another.

**Find my level with a short test** (stated 2026-12-31, [#52](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/52)). With levels in place, a new learner does not know where to begin. *Done when* a new learner gets a sensible first level in under five minutes.

**Mode: plurals** (stated 2026-12-31, [#53](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/53)). 853 words have a plural, but no mode asks for it. *Done when* plurals can be practised with every noun that has one.

**Mode: verb forms** (stated 2026-12-31, [#54](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/54)). The list has only the infinitive. *Done when* the verbs of A1 and A2 can be practised in three forms.

**Hear every word** (stated 2026-12-31, [#55](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/55)). Pronunciation is missing. *Done when* a German word can be heard in every mode on a device with a German voice.

**Install the app and practise offline** (stated 2026-12-31, [#56](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/56)). The bundled words need no internet, but the page itself does. *Done when* the app opens and works without internet after the first visit.

**Example sentences.** Show one with a word. *Done when* the sentences are real and checked, and a test proves each contains its word.

## Not planned

**Accounts or cloud sync.** Progress stays in the browser.
