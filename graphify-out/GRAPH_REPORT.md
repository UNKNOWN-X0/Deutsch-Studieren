# Graph Report - Deutsch-Studieren  (2026-12-14)

## Corpus Check
- 17 files · ~33,773 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 4, .css 1)

## Summary
- 152 nodes · 166 edges · 16 communities (14 shown, 2 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9ed0f73f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DOM and Progress State
- Practice Page and Modes
- checks.yml
- Answer and Progress Flow
- Online Vocabulary API
- Node Test Harness
- Spaced Repetition
- Roadmap
- Multiple Choice Mode
- Shared Session State
- Matching Mode
- Q: How should DeutschStudieren's architecture and graph cover its full learning journey, state, external services, and deployment?
- Project instructions
- deploy
- steps

## God Nodes (most connected - your core abstractions)
1. `init()` - 8 edges
2. `deploy` - 8 edges
3. `steps` - 6 edges
4. `steps` - 6 edges
5. `Roadmap` - 6 edges
6. `German vocabulary practice` - 6 edges
7. `German Word Practice page` - 6 edges
8. `Online topic-based vocabulary` - 5 edges
9. `handleStart()` - 4 edges
10. `newWord()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `handleSubmit()` --indirect_call--> `newWord()`  [INFERRED]
  js/answers-and-progress.js → js/practice.js
- `init()` --indirect_call--> `handleSubmit()`  [INFERRED]
  js/setup.js → js/answers-and-progress.js
- `init()` --indirect_call--> `resetProgress()`  [INFERRED]
  js/setup.js → js/answers-and-progress.js
- `init()` --indirect_call--> `handleStart()`  [INFERRED]
  js/setup.js → js/practice.js
- `Practice progress view` --conceptually_related_to--> `Local browser progress storage`  [INFERRED]
  index.html → README.md

## Import Cycles
- None detected.

## Communities (16 total, 2 thin omitted)

### Community 0 - "DOM and Progress State"
Cohesion: 0.07
Nodes (28): accuracyEl, answerInput, categoryGroup, categorySelect, contextExampleEl, correctCountEl, directionSelect, feedbackEl (+20 more)

### Community 1 - "Practice Page and Modes"
Cohesion: 0.14
Nodes (16): Typed, multiple-choice, and matching answer interfaces, Translation direction and practice mode controls, German Word Practice page, Practice progress view, Accuracy, answer count, and streak display, Online topic search control, Vocabulary source and category controls, Bundled German vocabulary and example sentences (+8 more)

### Community 2 - "checks.yml"
Cohesion: 0.15
Nodes (12): runs-on, jobs, checks, name, on, pull_request, push, workflow_dispatch (+4 more)

### Community 3 - "Answer and Progress Flow"
Cohesion: 0.21
Nodes (12): handleSubmit(), resetProgress(), updateProgressDisplay(), handleStart(), newWord(), setupInputQuestion(), showModeSection(), hideProgressSection() (+4 more)

### Community 4 - "Online Vocabulary API"
Cohesion: 0.48
Nodes (6): fetchOnlineVocabulary(), fetchRelatedWords(), showOnlineStatus(), translateSingleWord(), translateWordsToGerman(), worker()

### Community 5 - "Node Test Harness"
Cohesion: 0.20
Nodes (6): assert, de(), el(), fs, { test }, vm

### Community 6 - "Spaced Repetition"
Cohesion: 0.47
Nodes (4): getSRSWeight(), saveSRSData(), selectWordWithSRS(), updateSRS()

### Community 7 - "Roadmap"
Cohesion: 0.29
Nodes (6): Direction, Later, Next, Not planned, Now, Roadmap

### Community 8 - "Multiple Choice Mode"
Cohesion: 0.83
Nodes (3): generateMultipleChoiceOptions(), handleMultipleChoiceAnswer(), setupMultipleChoiceQuestion()

### Community 9 - "Shared Session State"
Cohesion: 0.50
Nodes (3): filtered, matchingPairs, usedWords

### Community 12 - "Q: How should DeutschStudieren's architecture and graph cover its full learning journey, state, external services, and deployment?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How should DeutschStudieren's architecture and graph cover its full learning journey, state, external services, and deployment?, Source Nodes

### Community 13 - "Project instructions"
Cohesion: 0.50
Nodes (3): Agents, Project data, Project instructions

### Community 14 - "deploy"
Cohesion: 0.15
Nodes (13): cancel-in-progress, group, concurrency, environment, if, needs, permissions, runs-on (+5 more)

### Community 15 - "steps"
Cohesion: 0.24
Nodes (11): steps, steps, ACTIONLINT, env, id, name, run, uses (+3 more)

## Knowledge Gaps
- **4 isolated node(s):** `Accuracy, answer count, and streak display`, `Datamuse related-word service`, `MyMemory translation service`, `Performance-weighted spaced repetition`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 80 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `deploy` connect `deploy` to `checks.yml`, `steps`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `init()` (e.g. with `handleSubmit()` and `resetProgress()`) actually correct?**
  _`init()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Accuracy, answer count, and streak display`, `Datamuse related-word service`, `MyMemory translation service` to the rest of the system?**
  _4 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DOM and Progress State` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Why does `jobs` connect `checks.yml` to `deploy`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Practice Page and Modes` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._
- **Why does `steps` connect `steps` to `deploy`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._