# NyxGenIT

## Code map (graphify)
A knowledge graph of this repo lives in `graphify-out/` (not committed; a git hook refreshes it after every commit).

- For questions about how the code fits together (what calls X, what breaks if Y changes, where data flows), check the graph before opening files:
  - `graphify callers NAME`, `graphify callees NAME`, `graphify def NAME`, `graphify importers FILE`, `graphify tests NAME` print a few `file:line` lines.
  - `graphify query "<question>"` for questions that span many files.
  - `graphify-out/GRAPH_REPORT.md` gives the overview: main areas, most connected parts.
- Then read only the lines it points to. For literal strings, config values and one-off lookups, plain search is fine.
- If `graphify-out/` is missing, run `/graphify` to rebuild it. After doc changes (IDEAS.md, docs/), run `/graphify --update`; the hook only refreshes code.
