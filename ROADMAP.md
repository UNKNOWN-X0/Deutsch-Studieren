# Roadmap

Open directions for the German vocabulary trainer. Each item leaves this file when it ships; git keeps finished plans. Every item has an issue with its plan.

## Direction

A quick, free vocabulary trainer that runs in any browser with no account: practise both directions in three modes, bring back the words you miss, and fetch new topics online when the bundled list runs out. Stay dependency-free and keep progress in the browser.

## Now

**Umlauts without German keys** (stated 2026-11-19, [#8](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/8)). `tuer` and `strasse` should count, as German typists write them. *Done when* typed answers using ae, oe, ue, or ss are accepted, the real spelling is shown, and a test covers it.

**Corrupt progress breaks startup** (stated 2026-12-02, [#16](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/16)). A bad `germanSRS` value stops every button working. *Done when* the app starts with corrupt saved progress, with a test.

**Hidden messages** (stated 2026-12-02, [#17](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/17)). The empty-topic and reset messages are written into a hidden section, and a failed start leaves a stale question. *Done when* each message is visible and a failed start ends the old session.

**German capitals in feedback** (stated 2026-12-02, [#20](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/20)). Corrections print *die straße*. *Done when* feedback keeps the real spelling, with a test.

**Example sentences claim** (stated 2026-12-02, [#25](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/25)). No word has one, so the code is dead. *Done when* the code and README line are gone and the idea sits under Later.

## Next

**How articles count for nouns** (stated 2026-11-19, [#9](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/9)). The noun alone will count, with the article shown in the feedback, and a separate der/die/das mode will practise genders.

**Several meanings per word** (stated 2026-12-02, [#18](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/18)). *wie* is as/like/how; only one is accepted, and multiple choice can show two right options. *Done when* every listed meaning counts and no mode shows two right or identical options.

**English answers without "to" and notes** (stated 2026-12-02, [#19](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/19)). `surf` should count for *surfen* ("to surf"), and `teacher` for *der Lehrer* ("teacher (male)"). *Done when* both are accepted and tested.

**Matching counts** (stated 2026-12-02, [#21](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/21)). Matching never updates the score or spaced repetition. *Done when* it does, with tests.

**Keyboard and screen-reader access** (stated 2026-12-02, [#22](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/22)). Matching cards are not focusable, feedback is not announced, German text is not marked `lang="de"`. *Done when* a keyboard-only browser test completes a matching round.

**MyMemory quota and errors** (stated 2026-12-02, [#23](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/23)). Quota and error replies are not checked and echo translations are kept. *Done when* they are filtered and the user sees a quota message.

## Later

**Listening Dictation and Sentence Builder** (stated 2026-11-19, [#12](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/12)). Bring both modes back from the archived rewrite.

**One online load at a time** (stated 2026-12-02, [#24](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/24)). Start can run twice while online words load. *Done when* a double click sends one request.

**Design check findings** (stated 2026-12-02, [#26](https://github.com/UNKNOWN-X0/Deutsch-Studieren/issues/26)). Header contrast, looping motion without a reduced-motion switch, side-stripe boxes and glow. *Done when* the design check is clean for `index.html`.

## Not planned

**Accounts or cloud sync.** Progress stays in the browser.
