import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User as FirebaseUser,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { ExperienceMode, MEDIA_ASSETS, RoutePath } from '../data/interactupData';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';

export interface SpeakerAttempt {
  id: string;
  date: string;
  prompt: string;
  durationSec: number;
  paceScore: number;
  clarityScore: number;
  structureScore: number;
  overallScore: number;
  notes: string;
  wpm?: number | null;
  wordCount?: number;
  fillerCount?: number;
  fillersFound?: string[];
  pauseCount?: number;
  vocalActivityPct?: number | null;
  transcriptSource?: 'speech-recognition' | 'manual' | 'none';
  transcriptText?: string;
  isHeuristic?: boolean;
}

export interface SubmittedApplication {
  id: string;
  submittedAt: string;
  track: string;
  fullName: string;
  email: string;
  organization: string;
  status: 'Saved in Local Prototype Workspace' | 'Saved in Cloud Workspace';
}

export interface PollTally {
  totalVotes: number;
  counts: Record<string, number>;
}

export interface SkillExchangeOffer {
  id: string;
  teach: string;
  learn: string;
  consentMode: 'Direct Match' | 'Moderator Intro';
  handle: string;
}

export interface MemberProfileState {
  signedIn: boolean;
  uid: string | null;
  email: string | null;
  name: string;
  role: 'Student Member' | 'Campus Lead' | 'Professional Member';
  campusOrOrg: string;
  streakWeeks: number;
  completedMissions: string[];
  bookmarkedOpportunities: string[];
  speakerAttempts: SpeakerAttempt[];
  pollVotes: Record<string, string>;
  applications: SubmittedApplication[];
  skillExchangeOffers: SkillExchangeOffer[];
  journeyPlan: {
    horizon: '7-day' | '30-day' | '90-day';
    goal: string;
    completedSteps: string[];
  } | null;
}

const DEFAULT_POLL_OPTIONS: Record<string, string[]> = {
  'poll-1': ['opt-ai', 'opt-val', 'opt-pm', 'opt-policy'],
  'poll-2': ['opt-fear', 'opt-struct', 'opt-time', 'opt-eng'],
};

const DEFAULT_MEMBER_STATE: MemberProfileState = {
  signedIn: false,
  uid: null,
  email: null,
  name: 'Guest Explorer',
  role: 'Student Member',
  campusOrOrg: 'Local Workspace',
  streakWeeks: 0,
  completedMissions: [],
  bookmarkedOpportunities: ['signal-national-thinking', 'weekend-fluency-cohort'],
  speakerAttempts: [],
  pollVotes: {},
  applications: [],
  skillExchangeOffers: [],
  journeyPlan: null,
};

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/initiatives',
  '/students',
  '/professionals',
  '/opportunities',
  '/communication',
  '/mind-nutrients',
  '/entrepreneurship',
  '/international',
  '/community',
  '/colleges',
  '/companies',
  '/social-impact',
  '/about',
  '/committee',
  '/apply',
  '/portal',
  '/gallery',
];

function normalizeRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(clean as RoutePath)) {
    return clean as RoutePath;
  }
  return '/';
}

export type TransitionMotif =
  | 'portal'
  | 'microphone'
  | 'books'
  | 'workbench'
  | 'globe'
  | 'campus'
  | 'exhibition';

function routeToMotif(to: RoutePath): TransitionMotif {
  switch (to) {
    case '/communication':
      return 'microphone';
    case '/mind-nutrients':
      return 'books';
    case '/entrepreneurship':
    case '/companies':
      return 'workbench';
    case '/international':
    case '/social-impact':
      return 'globe';
    case '/colleges':
    case '/students':
      return 'campus';
    case '/initiatives':
    case '/gallery':
    case '/about':
    case '/committee':
      return 'exhibition';
    default:
      return 'portal';
  }
}

function routeToVisual(to: RoutePath): string {
  switch (to) {
    case '/communication':
      return MEDIA_ASSETS.warmAcousticStudio;
    case '/mind-nutrients':
      return MEDIA_ASSETS.warmLibrary;
    case '/entrepreneurship':
    case '/companies':
    case '/opportunities':
      return MEDIA_ASSETS.buildersWorkshop;
    case '/professionals':
    case '/portal':
      return MEDIA_ASSETS.mentorshipLounge;
    case '/social-impact':
      return MEDIA_ASSETS.socialImpact;
    case '/students':
    case '/committee':
      return MEDIA_ASSETS.debateForum;
    case '/community':
    case '/gallery':
      return MEDIA_ASSETS.speakingStage;
    default:
      return MEDIA_ASSETS.portalCampus;
  }
}

function clampStr(value: string, maxLen: number, fallback = ''): string {
  const cleaned = value.trim().slice(0, maxLen);
  return cleaned || fallback;
}

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 96) || `id_${Date.now()}`;
}

export interface PersistResult {
  ok: boolean;
  storage: 'cloud' | 'local';
  error?: string;
}

interface AppContextValue {
  route: RoutePath;
  navigate: (to: RoutePath, transitionLabel?: string, applicationTrack?: string) => void;
  selectedApplicationTrack: string | null;
  setSelectedApplicationTrack: (track: string | null) => void;
  isTransitioning: boolean;
  transitionLabel: string;
  transitionMotif: TransitionMotif;
  transitionImage: string;
  portalBlend: number;
  setPortalBlend: (blend: number) => void;
  isArrivalTheme: boolean;
  experienceMode: ExperienceMode;
  setExperienceMode: (mode: ExperienceMode) => void;
  reducedMotion: boolean;
  discoveryOpen: boolean;
  setDiscoveryOpen: (open: boolean) => void;
  navigatorOpen: boolean;
  setNavigatorOpen: (open: boolean) => void;
  authReady: boolean;
  cloudSyncActive: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutMember: () => Promise<void>;
  updateMemberProfile: (
    displayName: string,
    role: MemberProfileState['role'],
    campusOrOrg: string
  ) => Promise<void>;
  pollTallies: Record<string, PollTally>;
  member: MemberProfileState;
  toggleBookmark: (opportunityId: string) => void;
  addSpeakerAttempt: (attempt: SpeakerAttempt) => void;
  toggleMissionComplete: (missionId: string) => void;
  votePoll: (pollId: string, optionId: string) => Promise<PersistResult>;
  submitApplication: (
    app: Omit<SubmittedApplication, 'id' | 'submittedAt' | 'status'>
  ) => Promise<PersistResult>;
  toggleMemberSignIn: (name?: string, role?: MemberProfileState['role'], org?: string) => void;
  addSkillExchangeOffer: (offer: Omit<SkillExchangeOffer, 'id'>) => Promise<PersistResult>;
  setJourneyPlan: (plan: MemberProfileState['journeyPlan']) => void;
  toggleJourneyStep: (stepId: string) => void;
  incrementStreak: () => void;
}

const STORAGE_KEY = 'interactup_roots_workspace_v4';

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RoutePath>(() => normalizeRoute(window.location.pathname));
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionLabel, setTransitionLabel] = useState('');
  const [transitionMotif, setTransitionMotif] = useState<TransitionMotif>('portal');
  const [transitionImage, setTransitionImage] = useState<string>(MEDIA_ASSETS.portalCampus);
  const [portalBlend, setPortalBlendState] = useState<number>(() =>
    normalizeRoute(window.location.pathname) === '/' ? 0 : 1
  );
  const [discoveryOpen, setDiscoveryOpen] = useState(false);
  const [navigatorOpen, setNavigatorOpen] = useState(false);
  const [selectedApplicationTrack, setSelectedApplicationTrack] = useState<string | null>(null);

  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [pollTallies, setPollTallies] = useState<Record<string, PollTally>>({});

  const userDocReadyRef = useRef<boolean>(false);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [experienceMode, setExperienceModeState] = useState<ExperienceMode>(() => {
    if (typeof window === 'undefined') return 'Cinematic';
    const saved = window.localStorage.getItem('interactup_experience_mode') as ExperienceMode | null;
    if (saved === 'Cinematic' || saved === 'Balanced' || saved === 'Lightweight') return saved;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'Lightweight';
    return 'Cinematic';
  });

  const [member, setMember] = useState<MemberProfileState>(() => {
    if (typeof window === 'undefined') return DEFAULT_MEMBER_STATE;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_MEMBER_STATE;
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_MEMBER_STATE, ...parsed, signedIn: false, uid: null, email: null };
    } catch {
      return DEFAULT_MEMBER_STATE;
    }
  });
  const memberRef = useRef(member);
  memberRef.current = member;

  const cloudSyncActive = Boolean(firebaseUser && firebaseUser.emailVerified);

  const loadPublicCommunityData = useCallback(async () => {
    // Load shared Youth Pulse poll tallies (poll-1 & poll-2 via direct doc gets)
    const nextTallies: Record<string, PollTally> = {};
    for (const pollId of ['poll-1', 'poll-2']) {
      try {
        const snap = await getDoc(doc(db, 'pollStats', pollId));
        if (snap.exists()) {
          const d = snap.data();
          nextTallies[pollId] = {
            totalVotes: typeof d.totalVotes === 'number' ? d.totalVotes : 0,
            counts: (d.counts as Record<string, number>) || {},
          };
        }
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.GET, `pollStats/${pollId}`);
        } catch {
          // Non-fatal on initial load
        }
      }
    }
    setPollTallies(nextTallies);

    // Load shared public Skill-for-Skill Exchange offers (bounded to 25)
    try {
      const offersQuery = query(
        collection(db, 'skillOffers'),
        where('isPublic', '==', true),
        orderBy('createdAt', 'desc'),
        limit(25)
      );
      const snap = await getDocs(offersQuery);
      const offers: SkillExchangeOffer[] = snap.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          teach: String(d.teach || ''),
          learn: String(d.learn || ''),
          consentMode:
            d.consentMode === 'Direct Match' ? 'Direct Match' : 'Moderator Intro',
          handle: String(d.handle || 'Community Member'),
        };
      });
      setMember((prev) => ({ ...prev, skillExchangeOffers: offers }));
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'skillOffers');
      } catch {
        // Non-fatal if composite index is building or offline
      }
    }
  }, []);

  const ensureUserWorkspaceDoc = useCallback(async (u: FirebaseUser) => {
    const userPath = `users/${u.uid}`;
    const userRef = doc(db, 'users', u.uid);
    try {
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        userDocReadyRef.current = true;
        return snap.data();
      }
      const initialDoc = {
        uid: u.uid,
        displayName: clampStr(u.displayName || 'InteractUp Member', 100, 'InteractUp Member'),
        role: 'Student Member' as const,
        campusOrOrg: 'Partner Campus Chapter',
        streakWeeks: 0,
        completedMissions: [] as string[],
        bookmarkedOpportunities: ['signal-national-thinking', 'weekend-fluency-cohort'],
        journeyHorizon: 'none' as const,
        journeyGoal: '',
        journeyCompletedSteps: [] as string[],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(userRef, initialDoc);
      userDocReadyRef.current = true;
      return initialDoc;
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, userPath);
    }
  }, []);

  const hydrateCloudUser = useCallback(
    async (u: FirebaseUser) => {
      try {
        const profile = await ensureUserWorkspaceDoc(u);

        // Fetch user's speaking attempts (bounded to 30)
        const attemptsPath = `users/${u.uid}/speakerAttempts`;
        let speakerAttempts: SpeakerAttempt[] = [];
        try {
          const attemptsQ = query(
            collection(db, attemptsPath),
            where('ownerId', '==', u.uid),
            orderBy('createdAt', 'desc'),
            limit(30)
          );
          const attemptsSnap = await getDocs(attemptsQ);
          speakerAttempts = attemptsSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              date: String(data.dateLabel || ''),
              prompt: String(data.prompt || ''),
              durationSec: Number(data.durationSec || 30),
              paceScore: Number(data.paceScore || 0),
              clarityScore: Number(data.clarityScore || 0),
              structureScore: Number(data.structureScore || 0),
              overallScore: Number(data.overallScore || 0),
              notes: String(data.notes || ''),
              wpm: Number(data.wpm || 0) || null,
              wordCount: Number(data.wordCount || 0),
              fillerCount: Number(data.fillerCount || 0),
              pauseCount: Number(data.pauseCount || 0),
              transcriptSource:
                data.transcriptSource === 'speech-recognition' ||
                data.transcriptSource === 'manual'
                  ? data.transcriptSource
                  : 'none',
              transcriptText: String(data.transcriptText || ''),
              isHeuristic: Boolean(data.isHeuristic ?? true),
            };
          });
        } catch (err) {
          try {
            handleFirestoreError(err, OperationType.LIST, attemptsPath);
          } catch {
            // Keep empty on first load
          }
        }

        // Fetch user's application drafts (bounded to 30)
        const appsPath = `users/${u.uid}/applications`;
        let applications: SubmittedApplication[] = [];
        try {
          const appsQ = query(
            collection(db, appsPath),
            where('ownerId', '==', u.uid),
            orderBy('createdAt', 'desc'),
            limit(30)
          );
          const appsSnap = await getDocs(appsQ);
          applications = appsSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              submittedAt: String(data.submittedAtLabel || ''),
              track: String(data.track || ''),
              fullName: String(data.fullName || ''),
              email: String(data.email || ''),
              organization: String(data.organization || ''),
              status: 'Saved in Cloud Workspace',
            };
          });
        } catch (err) {
          try {
            handleFirestoreError(err, OperationType.LIST, appsPath);
          } catch {
            // Keep empty
          }
        }

        // Fetch user's Youth Pulse votes (bounded to 10)
        const pollVotes: Record<string, string> = {};
        try {
          const votesQ = query(
            collection(db, 'pollVotes'),
            where('voterId', '==', u.uid),
            limit(10)
          );
          const votesSnap = await getDocs(votesQ);
          votesSnap.docs.forEach((d) => {
            const data = d.data();
            if (typeof data.pollId === 'string' && typeof data.optionId === 'string') {
              pollVotes[data.pollId] = data.optionId;
            }
          });
        } catch (err) {
          try {
            handleFirestoreError(err, OperationType.LIST, 'pollVotes');
          } catch {
            // Ignore
          }
        }

        const horizonRaw = String(profile?.journeyHorizon || 'none');
        const journeyPlan =
          horizonRaw === '7-day' || horizonRaw === '30-day' || horizonRaw === '90-day'
            ? {
                horizon: horizonRaw as '7-day' | '30-day' | '90-day',
                goal: String(profile?.journeyGoal || ''),
                completedSteps: Array.isArray(profile?.journeyCompletedSteps)
                  ? (profile.journeyCompletedSteps as string[])
                  : [],
              }
            : null;

        setMember((prev) => ({
          ...prev,
          signedIn: true,
          uid: u.uid,
          email: u.email,
          name: String(profile?.displayName || u.displayName || 'InteractUp Member'),
          role:
            profile?.role === 'Campus Lead' || profile?.role === 'Professional Member'
              ? profile.role
              : 'Student Member',
          campusOrOrg: String(profile?.campusOrOrg || 'Partner Campus Chapter'),
          streakWeeks: Number(profile?.streakWeeks || 0),
          completedMissions: Array.isArray(profile?.completedMissions)
            ? (profile.completedMissions as string[])
            : [],
          bookmarkedOpportunities: Array.isArray(profile?.bookmarkedOpportunities)
            ? (profile.bookmarkedOpportunities as string[])
            : [],
          speakerAttempts,
          applications,
          pollVotes,
          journeyPlan,
        }));
      } catch (err) {
        setAuthError(
          err instanceof Error
            ? 'Signed in, but cloud workspace sync encountered a permissions check. Refresh or try again.'
            : 'Cloud sync interrupted.'
        );
      }
    },
    [ensureUserWorkspaceDoc]
  );

  useEffect(() => {
    void loadPublicCommunityData();
  }, [loadPublicCommunityData]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setFirebaseUser(u);
      setAuthReady(true);
      if (u && u.emailVerified) {
        setAuthError(null);
        void hydrateCloudUser(u);
      } else {
        userDocReadyRef.current = false;
        setMember((prev) => ({
          ...prev,
          signedIn: false,
          uid: null,
          email: null,
          name: 'Guest Explorer',
        }));
      }
    });
    return () => unsubscribe();
  }, [hydrateCloudUser]);

  // Persist anonymous local workspace to localStorage when signed out
  useEffect(() => {
    if (cloudSyncActive) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(member));
    } catch {
      // Ignore storage quota errors
    }
  }, [member, cloudSyncActive]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const next = normalizeRoute(window.location.pathname);
      setRoute(next);
      setPortalBlendState(next === '/' ? 0 : 1);
      setDiscoveryOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code = typeof err === 'object' && err !== null && 'code' in err ? String((err as { code: unknown }).code) : '';
      if (code === 'auth/popup-blocked') {
        setAuthError('Browser blocked the sign-in popup. Please allow popups for this site and try again.');
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          'This domain is not yet authorized in Firebase Console → Authentication → Settings → Authorized domains. Continuing in Local Workspace mode.'
        );
      } else if (code === 'auth/popup-closed-by-user') {
        setAuthError('Sign-in popup was closed before completing authentication.');
      } else {
        const msg = err instanceof Error ? err.message : 'Google sign-in could not be completed.';
        setAuthError(msg);
      }
    }
  }, []);

  const signOutMember = useCallback(async () => {
    setAuthError(null);
    try {
      await signOut(auth);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Could not sign out.');
    }
  }, []);

  const updateMemberProfile = useCallback(
    async (displayName: string, role: MemberProfileState['role'], campusOrOrg: string) => {
      const safeName = clampStr(displayName, 100, 'InteractUp Member');
      const safeOrg = clampStr(campusOrOrg, 140, 'Partner Campus Chapter');

      setMember((prev) => ({
        ...prev,
        name: safeName,
        role,
        campusOrOrg: safeOrg,
      }));

      if (firebaseUser && firebaseUser.emailVerified) {
        const userPath = `users/${firebaseUser.uid}`;
        try {
          if (!userDocReadyRef.current) {
            await ensureUserWorkspaceDoc(firebaseUser);
          }
          await updateDoc(doc(db, 'users', firebaseUser.uid), {
            displayName: safeName,
            role,
            campusOrOrg: safeOrg,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, userPath);
        }
      }
    },
    [firebaseUser, ensureUserWorkspaceDoc]
  );

  const setPortalBlend = useCallback((blend: number) => {
    const clamped = Math.max(0, Math.min(1, blend));
    setPortalBlendState((prev) => (Math.abs(prev - clamped) > 0.015 ? clamped : prev));
  }, []);

  const setExperienceMode = useCallback((mode: ExperienceMode) => {
    setExperienceModeState(mode);
    try {
      window.localStorage.setItem('interactup_experience_mode', mode);
    } catch {
      // Ignore
    }
  }, []);

  const navigate = useCallback(
    (to: RoutePath, label?: string, applicationTrack?: string) => {
      setDiscoveryOpen(false);
      if (applicationTrack) {
        setSelectedApplicationTrack(applicationTrack);
      }
      if (to === route) {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }

      const commitRoute = () => {
        window.history.pushState({}, '', to);
        setRoute(to);
        setPortalBlendState(to === '/' ? 0 : 1);
        window.scrollTo({ top: 0, behavior: 'auto' });
      };

      if (reducedMotion || experienceMode === 'Lightweight') {
        commitRoute();
        return;
      }

      setTransitionLabel(label || 'Entering Destination');
      setTransitionMotif(routeToMotif(to));
      setTransitionImage(routeToVisual(to));
      setIsTransitioning(true);

      window.setTimeout(() => {
        const docWithVT = document as Document & {
          startViewTransition?: (cb: () => void) => { finished: Promise<void> };
        };
        if (typeof docWithVT.startViewTransition === 'function') {
          docWithVT.startViewTransition(() => {
            commitRoute();
          });
        } else {
          commitRoute();
        }
        window.setTimeout(() => {
          setIsTransitioning(false);
        }, 210);
      }, 170);
    },
    [route, reducedMotion, experienceMode]
  );

  const isArrivalTheme = route === '/' && portalBlend < 0.52;

  const toggleBookmark = useCallback(
    (opportunityId: string) => {
      const safeId = clampStr(opportunityId, 80);
      if (!safeId) return;
      const cur = memberRef.current.bookmarkedOpportunities;
      const exists = cur.includes(safeId);
      const nextBookmarks = (
        exists ? cur.filter((id) => id !== safeId) : [...cur, safeId]
      ).slice(0, 30);

      setMember((prev) => ({ ...prev, bookmarkedOpportunities: nextBookmarks }));

      if (firebaseUser && firebaseUser.emailVerified) {
        const userPath = `users/${firebaseUser.uid}`;
        void (async () => {
          try {
            if (!userDocReadyRef.current) await ensureUserWorkspaceDoc(firebaseUser);
            await updateDoc(doc(db, 'users', firebaseUser.uid), {
              bookmarkedOpportunities: nextBookmarks,
              updatedAt: serverTimestamp(),
            });
          } catch (err) {
            try {
              handleFirestoreError(err, OperationType.UPDATE, userPath);
            } catch {
              // Logged cleanly
            }
          }
        })();
      }
    },
    [firebaseUser, ensureUserWorkspaceDoc]
  );

  const addSpeakerAttempt = useCallback(
    (attempt: SpeakerAttempt) => {
      const safeAttemptId = sanitizeId(attempt.id);
      const nextStreak = Math.max(member.streakWeeks, 1);

      setMember((prev) => ({
        ...prev,
        speakerAttempts: [attempt, ...prev.speakerAttempts],
        streakWeeks: Math.max(prev.streakWeeks, 1),
      }));

      if (firebaseUser && firebaseUser.emailVerified) {
        const attemptPath = `users/${firebaseUser.uid}/speakerAttempts/${safeAttemptId}`;
        void (async () => {
          try {
            if (!userDocReadyRef.current) await ensureUserWorkspaceDoc(firebaseUser);
            await setDoc(doc(db, 'users', firebaseUser.uid, 'speakerAttempts', safeAttemptId), {
              ownerId: firebaseUser.uid,
              dateLabel: clampStr(attempt.date, 40, 'Today'),
              prompt: clampStr(attempt.prompt, 260, 'Speaker Booth Prompt'),
              durationSec: clampInt(attempt.durationSec, 1, 300),
              paceScore: clampInt(attempt.paceScore, 0, 100),
              clarityScore: clampInt(attempt.clarityScore, 0, 100),
              structureScore: clampInt(attempt.structureScore, 0, 100),
              overallScore: clampInt(attempt.overallScore, 0, 100),
              notes: clampStr(attempt.notes, 600),
              wpm: clampInt(attempt.wpm ?? 0, 0, 400),
              wordCount: clampInt(attempt.wordCount ?? 0, 0, 2000),
              fillerCount: clampInt(attempt.fillerCount ?? 0, 0, 500),
              pauseCount: clampInt(attempt.pauseCount ?? 0, 0, 200),
              transcriptSource:
                attempt.transcriptSource === 'speech-recognition' ||
                attempt.transcriptSource === 'manual'
                  ? attempt.transcriptSource
                  : 'none',
              transcriptText: clampStr(attempt.transcriptText || '', 3000),
              isHeuristic: true,
              createdAt: serverTimestamp(),
            });
            if (nextStreak !== member.streakWeeks) {
              await updateDoc(doc(db, 'users', firebaseUser.uid), {
                streakWeeks: clampInt(nextStreak, 0, 52),
                updatedAt: serverTimestamp(),
              });
            }
          } catch (err) {
            try {
              handleFirestoreError(err, OperationType.CREATE, attemptPath);
            } catch {
              // Logged cleanly
            }
          }
        })();
      }
    },
    [firebaseUser, ensureUserWorkspaceDoc, member.streakWeeks]
  );

  const toggleMissionComplete = useCallback(
    (missionId: string) => {
      const safeId = clampStr(missionId, 80);
      if (!safeId) return;
      const cur = memberRef.current.completedMissions;
      const exists = cur.includes(safeId);
      const nextMissions = (
        exists ? cur.filter((id) => id !== safeId) : [...cur, safeId]
      ).slice(0, 30);

      setMember((prev) => ({ ...prev, completedMissions: nextMissions }));

      if (firebaseUser && firebaseUser.emailVerified) {
        const userPath = `users/${firebaseUser.uid}`;
        void (async () => {
          try {
            if (!userDocReadyRef.current) await ensureUserWorkspaceDoc(firebaseUser);
            await updateDoc(doc(db, 'users', firebaseUser.uid), {
              completedMissions: nextMissions,
              updatedAt: serverTimestamp(),
            });
          } catch (err) {
            try {
              handleFirestoreError(err, OperationType.UPDATE, userPath);
            } catch {
              // Logged cleanly
            }
          }
        })();
      }
    },
    [firebaseUser, ensureUserWorkspaceDoc]
  );

  // Atomic single-vote per verified user via Firestore transaction + local single-vote fallback when signed out
  const votePoll = useCallback(
    async (pollId: string, optionId: string): Promise<PersistResult> => {
      const validOpts = DEFAULT_POLL_OPTIONS[pollId];
      if (!validOpts || !validOpts.includes(optionId)) {
        return { ok: false, storage: 'local', error: 'Invalid poll option selected.' };
      }

      if (memberRef.current.pollVotes[pollId]) {
        return {
          ok: false,
          storage: firebaseUser && firebaseUser.emailVerified ? 'cloud' : 'local',
          error: 'You have already voted in this poll.',
        };
      }

      if (firebaseUser && firebaseUser.emailVerified) {
        const voteId = `${pollId}__${firebaseUser.uid}`;
        try {
          const statsRef = doc(db, 'pollStats', pollId);
          const voteRef = doc(db, 'pollVotes', voteId);

          const result = await runTransaction(db, async (tx) => {
            const existingVote = await tx.get(voteRef);
            if (existingVote.exists()) {
              const prevOpt = String(existingVote.data()?.optionId || '');
              return { alreadyVoted: true as const, existingOption: prevOpt };
            }

            const statsSnap = await tx.get(statsRef);
            const nextCounts: Record<string, number> = {};
            validOpts.forEach((k) => {
              const prevVal = statsSnap.exists()
                ? Number((statsSnap.data().counts as Record<string, number>)?.[k] || 0)
                : 0;
              nextCounts[k] = prevVal + (k === optionId ? 1 : 0);
            });
            const nextTotal = validOpts.reduce((acc, k) => acc + nextCounts[k], 0);

            tx.set(voteRef, {
              pollId,
              optionId,
              voterId: firebaseUser.uid,
              createdAt: serverTimestamp(),
            });

            if (statsSnap.exists()) {
              tx.update(statsRef, {
                totalVotes: nextTotal,
                counts: nextCounts,
                updatedAt: serverTimestamp(),
              });
            } else {
              tx.set(statsRef, {
                pollId,
                totalVotes: 1,
                counts: nextCounts,
                updatedAt: serverTimestamp(),
              });
            }

            return { alreadyVoted: false as const, nextTotal, nextCounts };
          });

          if (result.alreadyVoted) {
            if (result.existingOption) {
              setMember((prev) => ({
                ...prev,
                pollVotes: { ...prev.pollVotes, [pollId]: result.existingOption },
              }));
            }
            return {
              ok: false,
              storage: 'cloud',
              error: 'Your verified account has already recorded a vote for this poll.',
            };
          }

          setMember((prev) => ({
            ...prev,
            pollVotes: { ...prev.pollVotes, [pollId]: optionId },
          }));
          setPollTallies((prev) => ({
            ...prev,
            [pollId]: { totalVotes: result.nextTotal, counts: result.nextCounts },
          }));
          return { ok: true, storage: 'cloud' };
        } catch (err) {
          try {
            handleFirestoreError(err, OperationType.WRITE, `pollVotes/${voteId}`);
          } catch {
            // Logged cleanly
          }
          return {
            ok: false,
            storage: 'cloud',
            error: 'Could not record vote in Firestore right now. Please check your connection and try again.',
          };
        }
      }

      setMember((prev) => {
        if (prev.pollVotes[pollId]) return prev;
        return {
          ...prev,
          pollVotes: { ...prev.pollVotes, [pollId]: optionId },
        };
      });
      return { ok: true, storage: 'local' };
    },
    [firebaseUser]
  );

  const submitApplication = useCallback(
    async (
      app: Omit<SubmittedApplication, 'id' | 'submittedAt' | 'status'>
    ): Promise<PersistResult> => {
      const appId = `app_${Date.now()}`;
      const submittedAtLabel = new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
      const isCloud = Boolean(firebaseUser && firebaseUser.emailVerified);

      const newApp: SubmittedApplication = {
        ...app,
        id: appId,
        submittedAt: submittedAtLabel,
        status: isCloud ? 'Saved in Cloud Workspace' : 'Saved in Local Prototype Workspace',
      };

      if (firebaseUser && firebaseUser.emailVerified) {
        const appPath = `users/${firebaseUser.uid}/applications/${appId}`;
        try {
          if (!userDocReadyRef.current) await ensureUserWorkspaceDoc(firebaseUser);
          await setDoc(doc(db, 'users', firebaseUser.uid, 'applications', appId), {
            ownerId: firebaseUser.uid,
            track: clampStr(app.track, 120, 'General Application'),
            fullName: clampStr(app.fullName, 120, 'Applicant'),
            email: clampStr(app.email, 160),
            organization: clampStr(app.organization, 160, 'Institution'),
            submittedAtLabel: clampStr(submittedAtLabel, 40, 'Today'),
            status: 'Saved in Cloud Workspace',
            createdAt: serverTimestamp(),
          });
          setMember((prev) => ({
            ...prev,
            applications: [newApp, ...prev.applications],
          }));
          return { ok: true, storage: 'cloud' };
        } catch (err) {
          try {
            handleFirestoreError(err, OperationType.CREATE, appPath);
          } catch {
            // Logged cleanly
          }
          return {
            ok: false,
            storage: 'cloud',
            error:
              'Could not save your application draft to Firestore. Please verify your connection or use the official InteractUp link.',
          };
        }
      }

      setMember((prev) => ({
        ...prev,
        applications: [newApp, ...prev.applications],
      }));
      return { ok: true, storage: 'local' };
    },
    [firebaseUser, ensureUserWorkspaceDoc]
  );

  const toggleMemberSignIn = useCallback(() => {
    if (firebaseUser) {
      void signOutMember();
    } else {
      void signInWithGoogle();
    }
  }, [firebaseUser, signInWithGoogle, signOutMember]);

  const addSkillExchangeOffer = useCallback(
    async (offer: Omit<SkillExchangeOffer, 'id'>): Promise<PersistResult> => {
      const offerId = `sk_${Date.now()}`;
      const safeTeach = clampStr(offer.teach, 120);
      const safeLearn = clampStr(offer.learn, 120);
      const safeHandle = clampStr(offer.handle, 80, memberRef.current.name || 'Community Member');
      if (safeTeach.length < 2 || safeLearn.length < 2) {
        return {
          ok: false,
          storage: firebaseUser && firebaseUser.emailVerified ? 'cloud' : 'local',
          error: 'Please enter at least 2 characters for both skills.',
        };
      }

      const created: SkillExchangeOffer = {
        id: offerId,
        teach: safeTeach,
        learn: safeLearn,
        consentMode: offer.consentMode,
        handle: safeHandle,
      };

      if (firebaseUser && firebaseUser.emailVerified) {
        const offerPath = `skillOffers/${offerId}`;
        try {
          await setDoc(doc(db, 'skillOffers', offerId), {
            ownerId: firebaseUser.uid,
            teach: safeTeach,
            learn: safeLearn,
            consentMode: offer.consentMode,
            handle: safeHandle,
            isPublic: true,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          setMember((prev) => ({
            ...prev,
            skillExchangeOffers: [created, ...prev.skillExchangeOffers],
          }));
          return { ok: true, storage: 'cloud' };
        } catch (err) {
          try {
            handleFirestoreError(err, OperationType.CREATE, offerPath);
          } catch {
            // Logged cleanly
          }
          return {
            ok: false,
            storage: 'cloud',
            error: 'Could not publish offer to Firestore. Please try again.',
          };
        }
      }

      setMember((prev) => ({
        ...prev,
        skillExchangeOffers: [created, ...prev.skillExchangeOffers],
      }));
      return { ok: true, storage: 'local' };
    },
    [firebaseUser]
  );

  const setJourneyPlan = useCallback(
    (plan: MemberProfileState['journeyPlan']) => {
      setMember((prev) => ({ ...prev, journeyPlan: plan }));

      if (firebaseUser && firebaseUser.emailVerified) {
        const userPath = `users/${firebaseUser.uid}`;
        void (async () => {
          try {
            if (!userDocReadyRef.current) await ensureUserWorkspaceDoc(firebaseUser);
            await updateDoc(doc(db, 'users', firebaseUser.uid), {
              journeyHorizon: plan ? plan.horizon : 'none',
              journeyGoal: plan ? clampStr(plan.goal, 240) : '',
              journeyCompletedSteps: plan ? plan.completedSteps.slice(0, 20) : [],
              updatedAt: serverTimestamp(),
            });
          } catch (err) {
            try {
              handleFirestoreError(err, OperationType.UPDATE, userPath);
            } catch {
              // Logged cleanly
            }
          }
        })();
      }
    },
    [firebaseUser, ensureUserWorkspaceDoc]
  );

  const toggleJourneyStep = useCallback(
    (stepId: string) => {
      const safeId = clampStr(stepId, 80);
      if (!safeId || !member.journeyPlan) return;
      const exists = member.journeyPlan.completedSteps.includes(safeId);
      const nextPlan = {
        ...member.journeyPlan,
        completedSteps: (
          exists
            ? member.journeyPlan.completedSteps.filter((id) => id !== safeId)
            : [...member.journeyPlan.completedSteps, safeId]
        ).slice(0, 20),
      };

      setMember((prev) => ({ ...prev, journeyPlan: nextPlan }));

      if (firebaseUser && firebaseUser.emailVerified) {
        const userPath = `users/${firebaseUser.uid}`;
        void (async () => {
          try {
            if (!userDocReadyRef.current) await ensureUserWorkspaceDoc(firebaseUser);
            await updateDoc(doc(db, 'users', firebaseUser.uid), {
              journeyHorizon: nextPlan.horizon,
              journeyGoal: clampStr(nextPlan.goal, 240),
              journeyCompletedSteps: nextPlan.completedSteps,
              updatedAt: serverTimestamp(),
            });
          } catch (err) {
            try {
              handleFirestoreError(err, OperationType.UPDATE, userPath);
            } catch {
              // Logged cleanly
            }
          }
        })();
      }
    },
    [firebaseUser, ensureUserWorkspaceDoc, member.journeyPlan]
  );

  const incrementStreak = useCallback(() => {
    const nextStreak = Math.min(memberRef.current.streakWeeks + 1, 52);
    setMember((prev) => ({ ...prev, streakWeeks: Math.min(prev.streakWeeks + 1, 52) }));

    if (firebaseUser && firebaseUser.emailVerified) {
      const userPath = `users/${firebaseUser.uid}`;
      void (async () => {
        try {
          if (!userDocReadyRef.current) await ensureUserWorkspaceDoc(firebaseUser);
          await updateDoc(doc(db, 'users', firebaseUser.uid), {
            streakWeeks: clampInt(nextStreak, 0, 52),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          try {
            handleFirestoreError(err, OperationType.UPDATE, userPath);
          } catch {
            // Logged cleanly
          }
        }
      })();
    }
  }, [firebaseUser, ensureUserWorkspaceDoc]);

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        selectedApplicationTrack,
        setSelectedApplicationTrack,
        isTransitioning,
        transitionLabel,
        transitionMotif,
        transitionImage,
        portalBlend,
        setPortalBlend,
        isArrivalTheme,
        experienceMode,
        setExperienceMode,
        reducedMotion,
        discoveryOpen,
        setDiscoveryOpen,
        navigatorOpen,
        setNavigatorOpen,
        authReady,
        cloudSyncActive,
        authError,
        signInWithGoogle,
        signOutMember,
        updateMemberProfile,
        pollTallies,
        member,
        toggleBookmark,
        addSpeakerAttempt,
        toggleMissionComplete,
        votePoll,
        submitApplication,
        toggleMemberSignIn,
        addSkillExchangeOffer,
        setJourneyPlan,
        toggleJourneyStep,
        incrementStreak,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
