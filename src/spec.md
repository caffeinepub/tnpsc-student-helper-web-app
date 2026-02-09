# Specification

## Summary
**Goal:** Add canister-backed storage and APIs for school-book lesson/topic content and per-user topic progress, plus a stubbed “Ask AI” backend/frontend hook and selected-text capture logic—without any UI/layout/styling changes.

**Planned changes:**
- Implement stable canister state in `backend/main.mo` to persist lesson/topic content keyed by deterministic identifiers (class/standard + subject + lesson + topic), storing topic titles and body text (including PDF-extracted text).
- Add backend read APIs to fetch an ordered lesson topic list and a single topic’s content by deterministic keys, and a per-user mutation API to mark a topic completed with consistent authorization.
- Add backend admin-restricted write APIs to upsert/replace lesson topics for a given lesson while keeping read access available for the lesson reading flow.
- Add minimal frontend non-UI service/hook modules to call the new canister APIs (get topics/content, mark completed, upload topics where applicable) via the existing actor pattern.
- Update lesson/topic reading logic to prefer canister-backed content when available, while preserving the existing Lesson 8 PDF upload/extraction UX; after extraction, persist the extracted topics to the canister via the new write API, with fallback behavior if canister content is missing.
- Add `askAI(contextText)` as a deterministic placeholder API in the backend and a minimal frontend hook/function to call it (no external AI/RAG).
- Implement logic-only selected-text capture within the topic reader content area so normal copy behavior remains unchanged and the selected text becomes available to the Ask AI stub handler (no new UI elements).

**User-visible outcome:** The app continues to look and behave the same, but lesson topics/content can load from canister storage (including persisted Lesson 8 PDF-extracted topics), topic completion can be tracked per user, and an “Ask AI” handler can be invoked programmatically (including from selected text) with placeholder responses.
