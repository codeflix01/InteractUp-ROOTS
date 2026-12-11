# InteractUp ROOTS V4 — Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Strict Ownership & PII Isolation**: `/users/{userId}`, `/users/{userId}/speakerAttempts/{attemptId}`, and `/users/{userId}/applications/{applicationId}` are readable and writable ONLY by the verified user whose `request.auth.uid == userId`. No blanket `isSignedIn()` read exists on any user or PII document.
2. **Master Gate Relational Sync**: Creating a `speakerAttempt` or `application` subcollection document requires that the parent `/users/{userId}` document already exists (`exists(...)`) and `ownerId == userId == request.auth.uid`.
3. **Immutable Single Vote + Atomic Tally**: A Youth Pulse vote in `/pollVotes/{voteId}` must have `voteId == pollId + '__' + request.auth.uid`, cannot be updated or deleted once cast, and `/pollStats/{pollId}` can only be created or incremented by `+1` in the same atomic batch (`!exists(vote)` before and `existsAfter(vote)` after).
4. **Verified Identity & Strict Server Timestamps**: Every write requires `request.auth != null && request.auth.token.email_verified == true`. All `createdAt` / `updatedAt` timestamps must equal `request.time`.
5. **Bounded Payload & Path ID Hardening**: Every document ID on single-doc ops must satisfy `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), every string enforces explicit `min/max` `.size()`, every array enforces explicit max `.size()` and element type validation, and every create/update enforces strict `hasOnly()` key allowlists.

## 2. The "Dirty Dozen" Adversarial Payloads (All MUST Return PERMISSION_DENIED)
1. **Unauthenticated Profile Read**: Unauthenticated client attempts `get /users/uid_alice`.
2. **Cross-User PII Read**: Signed-in `uid_bob` attempts `get /users/uid_alice/applications/app_1`.
3. **Unverified Email Write**: Signed-in `uid_alice` with `email_verified: false` attempts `create /users/uid_alice`.
4. **Identity Spoofing on Create**: `uid_alice` attempts `create /skillOffers/offer_1` with `ownerId: "uid_bob"`.
5. **Shadow Ghost Field Injection**: `uid_alice` attempts `create /users/uid_alice` with extra field `isAdmin: true`.
6. **Client Timestamp Forgery**: `uid_alice` attempts `create /users/uid_alice` with backdated client timestamp instead of `request.time`.
7. **Immutable Field Tampering**: `uid_alice` attempts `update /users/uid_alice` changing `createdAt` or `uid`.
8. **Orphaned Subcollection Write**: `uid_alice` attempts `create /users/uid_alice/speakerAttempts/att_1` before `/users/uid_alice` exists.
9. **Resource Exhaustion / ID Poisoning**: `uid_alice` attempts `create /skillOffers/bad$id...` with invalid characters or 150-char ID.
10. **Unbounded Array / Value Poisoning**: `uid_alice` attempts `update /users/uid_alice` with `bookmarkedOpportunities` containing 50 items or an integer element.
11. **Duplicate / Detached Poll Tally Inflation**: `uid_alice` attempts `update /pollStats/poll-1` incrementing `totalVotes` by `+10` or without creating `/pollVotes/poll-1__uid_alice` atomically.
12. **Poll Vote Mutation / Re-Voting**: `uid_alice` attempts `update` or `delete` on `/pollVotes/poll-1__uid_alice` after already voting.
