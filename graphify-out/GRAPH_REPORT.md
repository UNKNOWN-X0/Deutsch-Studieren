# Graph Report - Deutsch-Studieren  (2026-12-31)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 226 nodes · 289 edges · 18 communities (15 shown, 3 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d2a05fe8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DOM and Progress State
- Practice Page and Modes
- Checks and Publishing Workflow
- Answer and Progress Flow
- Online Vocabulary API
- Node Test Harness
- Spaced Repetition
- Roadmap
- Multiple Choice Mode
- Shared Session State
- Matching Mode
- Architecture Question
- Project Instructions
- Test Page Helpers
- Workflow Steps
- Quick Check Script
- Word List Tests

## God Nodes (most connected - your core abstractions)
1. `createPage()` - 13 edges
2. `init()` - 8 edges
3. `deploy` - 8 edges
4. `Roadmap` - 7 edges
5. `word()` - 6 edges
6. `steps` - 6 edges
7. `steps` - 6 edges
8. `German vocabulary practice` - 6 edges
9. `German Word Practice page` - 6 edges
10. `translate()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `startMatching()` --calls--> `createPage()`  [EXTRACTED]
  tests/matching.test.cjs → tests/helpers.cjs
- `dogSelections()` --calls--> `createPage()`  [EXTRACTED]
  tests/spaced-repetition.test.cjs → tests/helpers.cjs
- `handleSubmit()` --indirect_call--> `newWord()`  [INFERRED]
  js/answers-and-progress.js → js/practice.js
- `init()` --indirect_call--> `handleSubmit()`  [INFERRED]
  js/setup.js → js/answers-and-progress.js
- `init()` --indirect_call--> `resetProgress()`  [INFERRED]
  js/setup.js → js/answers-and-progress.js

## Import Cycles
- None detected.

## Communities (18 total, 3 thin omitted)

### Community 0 - "DOM and Progress State"
Cohesion: 0.07
Nodes (28): accuracyEl, answerInput, categoryGroup, categorySelect, contextExampleEl, correctCountEl, directionSelect, feedbackEl (+20 more)

### Community 1 - "Practice Page and Modes"
Cohesion: 0.14
Nodes (16): Typed, multiple-choice, and matching answer interfaces, Translation direction and practice mode controls, German Word Practice page, Practice progress view, Accuracy, answer count, and streak display, Online topic search control, Vocabulary source and category controls, Bundled German vocabulary and example sentences (+8 more)

### Community 2 - "Checks and Publishing Workflow"
Cohesion: 0.08
Nodes (25): runs-on, cancel-in-progress, group, concurrency, environment, if, needs, permissions (+17 more)

### Community 3 - "Answer and Progress Flow"
Cohesion: 0.21
Nodes (12): handleSubmit(), resetProgress(), updateProgressDisplay(), handleStart(), newWord(), setupInputQuestion(), showModeSection(), hideProgressSection() (+4 more)

### Community 4 - "Online Vocabulary API"
Cohesion: 0.48
Nodes (6): fetchOnlineVocabulary(), fetchRelatedWords(), showOnlineStatus(), translateSingleWord(), translateWordsToGerman(), worker()

### Community 5 - "Node Test Harness"
Cohesion: 0.20
Nodes (7): assert, de(), el(), fs, startPractice(), { test }, vm

### Community 6 - "Spaced Repetition"
Cohesion: 0.39
Nodes (7): getSRSWeight(), progressNotice, readProgress(), saveSRSData(), selectWordWithSRS(), updateSRS(), useSessionProgress()

### Community 7 - "Roadmap"
Cohesion: 0.25
Nodes (7): Direction, Later, Milestones, Next, Not planned, Now, Roadmap

### Community 8 - "Multiple Choice Mode"
Cohesion: 0.83
Nodes (3): generateMultipleChoiceOptions(), handleMultipleChoiceAnswer(), setupMultipleChoiceQuestion()

### Community 9 - "Shared Session State"
Cohesion: 0.40
Nodes (4): filtered, matchingPairs, srsData, usedWords

### Community 12 - "Architecture Question"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How should DeutschStudieren's architecture and graph cover its full learning journey, state, external services, and deployment?, Source Nodes

### Community 13 - "Project Instructions"
Cohesion: 0.50
Nodes (3): Agents, Project data, Project instructions

### Community 14 - "Test Page Helpers"
Cohesion: 0.06
Nodes (42): appendMarkup(), createPage(), createStorage(), element(), node, html, { join }, read() (+34 more)

### Community 15 - "Workflow Steps"
Cohesion: 0.24
Nodes (11): steps, steps, ACTIONLINT, env, id, name, run, uses (+3 more)

### Community 17 - "Word List Tests"
Cohesion: 0.21
Nodes (10): assert, duplicates(), entryKey(), knownCategories, knownDuplicate, label(), nounCategories, plural() (+2 more)

## Knowledge Gaps
- **4 isolated node(s):** `Accuracy, answer count, and streak display`, `Datamuse related-word service`, `MyMemory translation service`, `Performance-weighted spaced repetition`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 113 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `createPage()` connect `Test Page Helpers` to `Word List Tests`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `init()` (e.g. with `handleSubmit()` and `resetProgress()`) actually correct?**
  _`init()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Accuracy, answer count, and streak display`, `Datamuse related-word service`, `MyMemory translation service` to the rest of the system?**
  _4 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DOM and Progress State` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Why does `deploy` connect `Checks and Publishing Workflow` to `Workflow Steps`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `Practice Page and Modes` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._
- **Should `Checks and Publishing Workflow` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._