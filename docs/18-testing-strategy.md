# Testing Strategy

We test the engine more than the pixels. Search quality is the product.

---

## Layers

### Unit

- Intent JSON parse / validate (reject extra product ids, clamp confidence)
- Ranking math (weights, category boost, exact title boost)
- Query normalization
- Insight opportunity template
- Token overlap / keyword score

No network.

### Integration

- Mongo in Docker (or the same local URI)
- Catalog upsert + get
- Traditional search returns lexical hits
- Event write + analytics aggregation
- Search persistence

### Eval (the real test)

`npm run eval` against `data/benchmark-queries.json`.

This is not optional polish. If eval is red, we do not demo.

### Smoke / manual demo script

See `docs/21-demo-script.md`. Before any walkthrough:

1. Health green
2. One Hinglish purpose query
3. One English purpose query
4. One brand exact query
5. Compare mode gap
6. Admin shows the searches

---

## What we do not do in MVP

- Full Playwright suite
- Visual regression
- Load tests at 10k QPS
- Snapshotting LLM output (unstable). Eval judges structured fields and retrieved categories, not prose.

---

## Fixtures

Tests inject a fake `AiProvider` that returns a valid `ProductIntent` for a given query. That is a test double, not a product hardcoded path.

Eval uses the real provider when a key is present.
