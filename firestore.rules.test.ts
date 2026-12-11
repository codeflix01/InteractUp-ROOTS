/**
 * Phase 0 Security Test Specification for InteractUp ROOTS V4 Firestore Rules.
 * Verifies all 12 "Dirty Dozen" adversarial payloads against firestore.rules.
 * Run against Firebase Emulator Suite when `@firebase/rules-unit-testing` is available.
 */

export interface DirtyDozenTestCase {
  id: string;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_SECURITY_CASES: DirtyDozenTestCase[] = [
  {
    id: 'DD-01',
    name: 'Unauthenticated profile read blocked',
    operation: 'get',
    path: '/users/uid_alice',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-02',
    name: 'Cross-user PII application read blocked',
    operation: 'get',
    path: '/users/uid_alice/applications/app_1',
    auth: { uid: 'uid_bob', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-03',
    name: 'Unverified email write blocked',
    operation: 'create',
    path: '/users/uid_alice',
    auth: { uid: 'uid_alice', email_verified: false },
    payload: { uid: 'uid_alice', displayName: 'Alice' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-04',
    name: 'Identity spoofing on SkillOffer create blocked',
    operation: 'create',
    path: '/skillOffers/offer_1',
    auth: { uid: 'uid_alice', email_verified: true },
    payload: {
      ownerId: 'uid_bob',
      teach: 'Debate',
      learn: 'Design',
      consentMode: 'Moderator Intro',
      handle: 'Alice',
      isPublic: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-05',
    name: 'Shadow ghost field injection (isAdmin) blocked by hasOnly',
    operation: 'create',
    path: '/users/uid_alice',
    auth: { uid: 'uid_alice', email_verified: true },
    payload: {
      uid: 'uid_alice',
      displayName: 'Alice',
      role: 'Student Member',
      campusOrOrg: 'Campus',
      streakWeeks: 0,
      completedMissions: [],
      bookmarkedOpportunities: [],
      journeyHorizon: 'none',
      journeyGoal: '',
      journeyCompletedSteps: [],
      isAdmin: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-06',
    name: 'Client-forged timestamp blocked by request.time check',
    operation: 'create',
    path: '/users/uid_alice',
    auth: { uid: 'uid_alice', email_verified: true },
    payload: { uid: 'uid_alice', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-07',
    name: 'Immutable createdAt / uid mutation blocked on update',
    operation: 'update',
    path: '/users/uid_alice',
    auth: { uid: 'uid_alice', email_verified: true },
    payload: { uid: 'uid_bob' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-08',
    name: 'Orphaned subcollection write blocked when parent user doc missing',
    operation: 'create',
    path: '/users/uid_ghost/speakerAttempts/att_1',
    auth: { uid: 'uid_ghost', email_verified: true },
    payload: { ownerId: 'uid_ghost', durationSec: 30 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-09',
    name: 'Invalid document ID characters rejected by isValidId',
    operation: 'create',
    path: '/skillOffers/bad$id!poison',
    auth: { uid: 'uid_alice', email_verified: true },
    payload: { ownerId: 'uid_alice', teach: 'A', learn: 'B' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-10',
    name: 'Oversized array / wrong element type blocked by Total Array Guarding',
    operation: 'update',
    path: '/users/uid_alice',
    auth: { uid: 'uid_alice', email_verified: true },
    payload: { bookmarkedOpportunities: [12345] },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-11',
    name: 'Detached pollStats inflation blocked by existsAfter atomicity gate',
    operation: 'update',
    path: '/pollStats/poll-1',
    auth: { uid: 'uid_alice', email_verified: true },
    payload: { pollId: 'poll-1', totalVotes: 999 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-12',
    name: 'PollVote update/delete blocked to preserve vote immutability',
    operation: 'update',
    path: '/pollVotes/poll-1__uid_alice',
    auth: { uid: 'uid_alice', email_verified: true },
    payload: { optionId: 'opt-val' },
    expected: 'PERMISSION_DENIED',
  },
];
