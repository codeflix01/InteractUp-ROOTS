import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Bookmark,
  CheckCircle2,
  Download,
  Flame,
  LogIn,
  LogOut,
  ShieldAlert,
  User,
} from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { useApp } from '../context/AppContext';
import {
  CAREER_VAULT_RESOURCES,
  IMPACT_IN_15_MISSIONS,
  MEDIA_ASSETS,
  OFFICIAL_LINKS,
  OPPORTUNITIES,
} from '../data/interactupData';

const APPLICATION_TRACKS = [
  'Core Student Community Membership',
  'InteractUp Professionals Circle',
  'Fluency & Weekend Sessions Cohort',
  'Mind Nutrients (Invite / Nomination Inquiry)',
  'Blueprint Syndicate / Start-Up Group',
  'Official College Chapter & Immersion MoU',
  'Corporate Collaboration / Market Research',
  'InteractUp International Delegation',
];

export const ApplyPage: React.FC = () => {
  const {
    member,
    cloudSyncActive,
    submitApplication,
    selectedApplicationTrack,
    setSelectedApplicationTrack,
    navigate,
  } = useApp();

  const [track, setTrack] = useState(
    selectedApplicationTrack && APPLICATION_TRACKS.includes(selectedApplicationTrack)
      ? selectedApplicationTrack
      : APPLICATION_TRACKS[0]
  );
  const [fullName, setFullName] = useState(member.signedIn ? member.name : '');
  const [email, setEmail] = useState(member.email || '');
  const [organization, setOrganization] = useState(
    member.signedIn ? member.campusOrOrg : ''
  );
  const [motivation, setMotivation] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    track: string;
    storage: 'cloud' | 'local';
  } | null>(null);

  useEffect(() => {
    if (selectedApplicationTrack && APPLICATION_TRACKS.includes(selectedApplicationTrack)) {
      setTrack(selectedApplicationTrack);
      setSelectedApplicationTrack(null);
    }
  }, [selectedApplicationTrack, setSelectedApplicationTrack]);

  useEffect(() => {
    if (member.signedIn) {
      setFullName((prev) => prev || member.name);
      setEmail((prev) => prev || member.email || '');
      setOrganization((prev) => prev || member.campusOrOrg);
    }
  }, [member.signedIn, member.name, member.email, member.campusOrOrg]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmittedResult(null);
    if (!fullName.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    if (!organization.trim()) {
      setError('Please enter your college, university, or company name.');
      return;
    }

    setSubmitting(true);
    const chosenTrack = track;
    const res = await submitApplication({
      track: chosenTrack,
      fullName: fullName.trim(),
      email: email.trim(),
      organization: organization.trim(),
    });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error || 'Could not save your application draft. Please try again.');
      return;
    }

    setSubmittedResult({ track: chosenTrack, storage: res.storage });
    setMotivation('');
  };

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="Membership & Centralized Application Portal"
        title="Begin your"
        editorialAccent="chapter"
        subtitle="One unified portal for student membership, weekend speaking cohorts, Mind Nutrients nominations, startup incubation, campus chapters, and corporate partnerships."
        breadcrumb="Apply / Join"
        image={MEDIA_ASSETS.portalCampus}
        imageCaption="Centralized membership, cohort, campus, and partner onboarding desk"
      />

      <div className="mx-auto max-w-[1440px] px-5 pt-12 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Application Desk Form */}
          <div className="border border-[#191916]/12 bg-[#FBF8F2] p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex items-start gap-3 border border-[#654735]/30 bg-[#E9DDC9]/65 p-4 text-xs leading-relaxed text-[#524C44]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#A34432]" />
              <div>
                <strong className="text-[#191916]">
                  {cloudSyncActive
                    ? 'Private Cloud Workspace Active:'
                    : 'Local Workspace Mode (Sign in on Member Portal for Cloud Sync):'}
                </strong>{' '}
                {cloudSyncActive
                  ? 'Application drafts save privately to your Firebase Firestore workspace under your authenticated account.'
                  : 'Application drafts save locally in your browser until you sign in with Google in the Member Portal.'}{' '}
                They are separate from InteractUp’s official production intake — for live official
                registration, use{' '}
                <a
                  href={OFFICIAL_LINKS.membership}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#A34432] underline"
                >
                  InteractUp Official Community
                </a>
                .
              </div>
            </div>

            {submittedResult && (
              <div className="mb-6 border border-[#343D2B] bg-[#E9DDC9]/70 p-4 text-sm text-[#191916]">
                <div className="flex items-center gap-2 font-medium text-[#343D2B]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    {submittedResult.storage === 'cloud'
                      ? 'Application Draft Saved to Firebase Cloud Workspace'
                      : 'Application Draft Saved Locally in This Browser'}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#524C44]">
                  Your draft for <strong className="text-[#191916]">{submittedResult.track}</strong>{' '}
                  is recorded in your Member Portal ledger. For official live registration with
                  InteractUp, complete submission via{' '}
                  <a
                    href={OFFICIAL_LINKS.membership}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#A34432] underline"
                  >
                    InteractUp Official Community
                  </a>
                  .
                </p>
              </div>
            )}

            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="app-track"
                  className="mb-1.5 block text-xs font-medium text-[#524C44]"
                >
                  Select Initiative / Partnership Track
                </label>
                <select
                  id="app-track"
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="h-11 w-full border border-[#191916]/18 bg-[#F6F1E7] px-3.5 text-sm text-[#191916] focus:border-[#343D2B] focus:outline-none"
                >
                  {APPLICATION_TRACKS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="app-name"
                    className="mb-1.5 block text-xs font-medium text-[#524C44]"
                  >
                    Full Name
                  </label>
                  <input
                    id="app-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="h-11 w-full border border-[#191916]/18 bg-[#F6F1E7] px-3.5 text-sm text-[#191916] placeholder:text-[#654735]/55 focus:border-[#343D2B] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="app-email"
                    className="mb-1.5 block text-xs font-medium text-[#524C44]"
                  >
                    Email Address
                  </label>
                  <input
                    id="app-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@university.edu"
                    className="h-11 w-full border border-[#191916]/18 bg-[#F6F1E7] px-3.5 text-sm text-[#191916] placeholder:text-[#654735]/55 focus:border-[#343D2B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="app-org"
                  className="mb-1.5 block text-xs font-medium text-[#524C44]"
                >
                  College / University / Organization
                </label>
                <input
                  id="app-org"
                  type="text"
                  required
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Institution or company name"
                  className="h-11 w-full border border-[#191916]/18 bg-[#F6F1E7] px-3.5 text-sm text-[#191916] placeholder:text-[#654735]/55 focus:border-[#343D2B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="app-why"
                  className="mb-1.5 block text-xs font-medium text-[#524C44]"
                >
                  What do you hope to learn, build, or contribute?
                </label>
                <textarea
                  id="app-why"
                  rows={3}
                  value={motivation}
                  onChange={(e) => setMotivation(e.target.value)}
                  placeholder="Share your goals, skills, or campus context..."
                  className="w-full border border-[#191916]/18 bg-[#F6F1E7] px-3.5 py-2.5 text-sm text-[#191916] placeholder:text-[#654735]/55 focus:border-[#343D2B] focus:outline-none"
                />
              </div>

              {error && (
                <div role="alert" className="text-xs font-semibold text-[#A34432]">
                  {error}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344] disabled:opacity-60"
                >
                  <span>
                    {submitting
                      ? 'Saving Draft…'
                      : cloudSyncActive
                        ? 'Save Draft to Cloud Workspace'
                        : 'Save Draft Locally'}
                  </span>
                </button>
                <a
                  href={OFFICIAL_LINKS.membership}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#191916]/20 bg-[#F6F1E7] px-5 text-xs font-medium text-[#191916] transition-colors hover:border-[#343D2B]"
                >
                  <span>Official interactup.in Registration</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </form>
          </div>

          {/* Right Sidebar: Application Draft Dossier */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-4 border border-[#191916]/14 bg-[#E9DDC9]/70 p-6 sm:p-8">
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
                Local Workspace Ledger
              </div>
              <h2 className="text-lg font-medium text-[#191916]">
                Your Prototype Applications ({member.applications.length})
              </h2>
              {member.applications.length === 0 ? (
                <p className="text-xs leading-relaxed text-[#524C44]">
                  No prototype application drafts saved yet. Submit the form to test the tracking
                  workflow.
                </p>
              ) : (
                <div className="space-y-3">
                  {member.applications.map((a) => (
                    <div
                      key={a.id}
                      className="space-y-1 border border-[#191916]/12 bg-[#FBF8F2] p-4 text-xs"
                    >
                      <div className="font-semibold text-[#191916]">{a.track}</div>
                      <div className="text-[#524C44]">
                        {a.fullName} · {a.organization}
                      </div>
                      <div className="font-medium text-[#596344]">
                        {a.status} · {a.submittedAt}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={() => navigate('/portal', 'Opening Member Portal')}
                className="text-xs font-semibold text-[#A34432] transition-colors hover:text-[#191916]"
              >
                Open Member Portal Workspace →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PROTOTYPE_LEADERBOARD = [
  {
    rank: '01',
    alias: 'Campus Speaking Moderator (Demo)',
    points: 420,
    highlight: '12-Week Fluency Streak',
  },
  {
    rank: '02',
    alias: 'Live Project Lead (Demo)',
    points: 385,
    highlight: '3 Industry Audits Delivered',
  },
  {
    rank: '03',
    alias: 'InteractUp Social Volunteer (Demo)',
    points: 340,
    highlight: '18 School Mentorship Hours',
  },
  {
    rank: '04',
    alias: 'Blueprint Syndicate Builder (Demo)',
    points: 310,
    highlight: 'Campus MVP Launch',
  },
];

export const MemberPortalPage: React.FC = () => {
  const {
    member,
    cloudSyncActive,
    authError,
    signInWithGoogle,
    signOutMember,
    updateMemberProfile,
    navigate,
  } = useApp();

  const [editName, setEditName] = useState(member.name);
  const [editOrg, setEditOrg] = useState(member.campusOrOrg);
  const [profileSaved, setProfileSaved] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  useEffect(() => {
    setEditName(member.name);
    setEditOrg(member.campusOrOrg);
  }, [member.name, member.campusOrOrg]);

  const savedOpps = OPPORTUNITIES.filter((o) => member.bookmarkedOpportunities.includes(o.id));
  const completedMissionObjs = IMPACT_IN_15_MISSIONS.filter((m) =>
    member.completedMissions.includes(m.id)
  );

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);
    setProfileSaved(false);
    try {
      await updateMemberProfile(editName, member.role, editOrg);
      setProfileSaved(true);
      window.setTimeout(() => setProfileSaved(false), 2200);
    } catch {
      setProfileError('Could not update profile in Firestore. Please verify your connection and try again.');
    }
  };

  const exportProofOfPotential = () => {
    const doc = `# Proof of Potential — InteractUp ROOTS Portfolio

Member: ${member.name} (${member.role})
Affiliation: ${member.campusOrOrg}
Storage Mode: ${cloudSyncActive ? 'Firebase Cloud Workspace' : 'Local Browser Workspace'}

## Activity Summary
- Active Fluency Streak: ${member.streakWeeks} weeks
- 30-Second Speaker Booth Diagnostics Logged: ${member.speakerAttempts.length}
- Latest Speaking Scorecard (Heuristic): ${member.speakerAttempts[0]?.overallScore ?? 'N/A'} / 100
- Impact in 15 Missions Completed: ${completedMissionObjs.length}
- Saved Opportunities: ${savedOpps.length}

## Speaking Diagnostics
${
  member.speakerAttempts.length
    ? member.speakerAttempts
        .map(
          (s) =>
            `- [${s.date}] Heuristic ${s.overallScore}/100 (${s.durationSec}s${s.wpm ? ` · ${s.wpm} WPM` : ''}) — "${s.prompt}"`
        )
        .join('\n')
    : '- Record a 30-Second Speaker Booth session to populate this section.'
}

## Completed Volunteering Missions
${
  completedMissionObjs.length
    ? completedMissionObjs.map((m) => `- ${m.title} (${m.duration} min · ${m.domain})`).join('\n')
    : '- Complete missions on the Social Impact page to populate this section.'
}

---
Exported from the InteractUp ROOTS Member Workspace.`;

    const blob = new Blob([doc], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'interactup-proof-of-potential.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="Member Portal · Firebase Cloud Workspace"
        title="Proof of"
        editorialAccent="potential"
        subtitle="Sign in with Google via Firebase Authentication to sync your speaking diagnostics, certificate streak, Impact in 15 milestones, saved opportunities, Youth Pulse votes, and application drafts across devices."
        breadcrumb="Member Portal"
        image={MEDIA_ASSETS.mentorshipLounge}
        imageCaption="Authenticated cloud workspace tracking speaking fluency, service, and opportunities"
        actions={
          <button
            type="button"
            onClick={exportProofOfPotential}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344]"
          >
            <Download className="h-4 w-4" />
            <span>Export Proof of Potential (.md)</span>
          </button>
        }
      />

      <div className="mx-auto max-w-[1440px] space-y-12 px-5 pt-12 sm:px-8 lg:px-12">
        {/* Real Firebase Auth Session Bar */}
        <section className="space-y-4 border border-[#191916]/14 bg-[#E9DDC9]/75 p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#343D2B]/35 bg-[#FBF8F2] text-[#343D2B]">
                <User className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[#596344]">
                  {cloudSyncActive
                    ? 'Firebase Auth Verified · Synced to Firestore Cloud'
                    : 'Local Browser Session · Sign in with Google for Cloud Sync'}
                </div>
                <div className="text-lg font-medium text-[#191916]">
                  {member.name} ·{' '}
                  <span className="text-sm font-normal text-[#524C44]">
                    {member.email || member.campusOrOrg}
                  </span>
                </div>
              </div>
            </div>

            {!member.signedIn ? (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344]"
              >
                <LogIn className="h-4 w-4" />
                <span>Sign In with Google</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void signOutMember()}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#191916]/20 bg-[#FBF8F2] px-4 text-xs font-medium text-[#191916] transition-colors hover:border-[#343D2B]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            )}
          </div>

          {authError && (
            <div role="alert" className="text-xs font-semibold text-[#A34432]">
              {authError}
            </div>
          )}

          {member.signedIn && (
            <form
              onSubmit={(e) => void handleSaveProfile(e)}
              className="flex flex-wrap items-center gap-2 border-t border-[#191916]/12 pt-4"
            >
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                aria-label="Display name"
                placeholder="Display Name"
                className="h-10 border border-[#191916]/18 bg-[#FBF8F2] px-3 text-xs text-[#191916] focus:border-[#343D2B] focus:outline-none"
              />
              <input
                type="text"
                value={editOrg}
                onChange={(e) => setEditOrg(e.target.value)}
                aria-label="Campus or Organization"
                placeholder="Campus / Organization"
                className="h-10 min-w-[220px] border border-[#191916]/18 bg-[#FBF8F2] px-3 text-xs text-[#191916] focus:border-[#343D2B] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-10 items-center rounded-full bg-[#343D2B] px-4 text-xs font-semibold text-[#F6F1E7] hover:bg-[#596344]"
              >
                {profileSaved ? 'Saved to Firestore' : 'Update Profile'}
              </button>
              {profileError && (
                <span role="alert" className="text-xs font-semibold text-[#A34432]">
                  {profileError}
                </span>
              )}
            </form>
          )}
        </section>

        {/* Proof of Potential KPI Strip */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="border border-[#191916]/12 bg-[#FBF8F2] p-5">
            <div className="flex items-center justify-between text-xs text-[#654735]">
              <span>Certificate Streak</span>
              <Flame className="h-4 w-4 text-[#A34432]" />
            </div>
            <div className="mt-2 font-mono-tabular text-3xl font-semibold text-[#191916]">
              {member.streakWeeks} wks
            </div>
          </div>
          <div className="border border-[#191916]/12 bg-[#FBF8F2] p-5">
            <div className="flex items-center justify-between text-xs text-[#654735]">
              <span>Speaker Scorecards</span>
              <Award className="h-4 w-4 text-[#596344]" />
            </div>
            <div className="mt-2 font-mono-tabular text-3xl font-semibold text-[#191916]">
              {member.speakerAttempts.length}
            </div>
          </div>
          <div className="border border-[#191916]/12 bg-[#FBF8F2] p-5">
            <div className="flex items-center justify-between text-xs text-[#654735]">
              <span>Impact in 15 Done</span>
              <CheckCircle2 className="h-4 w-4 text-[#596344]" />
            </div>
            <div className="mt-2 font-mono-tabular text-3xl font-semibold text-[#191916]">
              {completedMissionObjs.length}
            </div>
          </div>
          <div className="border border-[#191916]/12 bg-[#FBF8F2] p-5">
            <div className="flex items-center justify-between text-xs text-[#654735]">
              <span>Saved Opportunities</span>
              <Bookmark className="h-4 w-4 text-[#A34432]" />
            </div>
            <div className="mt-2 font-mono-tabular text-3xl font-semibold text-[#191916]">
              {savedOpps.length}
            </div>
          </div>
        </section>

        {/* Appreciation Leaderboard + Saved Bookmarks + Career Vault */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Appreciation Leaderboard */}
          <div className="space-y-4 border border-[#191916]/12 bg-[#FBF8F2] p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#191916]/10 pb-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#596344]">
                  Appreciation Leaderboard
                </div>
                <h2 className="mt-1 text-xl font-medium text-[#191916]">
                  Peer Contribution Highlights (Demo Records)
                </h2>
              </div>
            </div>

            <div className="divide-y divide-[#191916]/10">
              {PROTOTYPE_LEADERBOARD.map((row) => (
                <div key={row.rank} className="flex items-center justify-between py-3.5 text-sm">
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono-tabular text-xs font-semibold text-[#A34432]">
                      {row.rank}
                    </span>
                    <div>
                      <div className="font-medium text-[#191916]">{row.alias}</div>
                      <div className="text-xs text-[#654735]">{row.highlight}</div>
                    </div>
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#343D2B]">
                    {row.points} pts
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Saved Opportunities & Quick Career Vault */}
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-4 border border-[#191916]/12 bg-[#FBF8F2] p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-[#191916]">Saved Opportunities</h2>
                <button
                  type="button"
                  onClick={() => navigate('/opportunities')}
                  className="text-xs font-semibold text-[#A34432] transition-colors hover:text-[#191916]"
                >
                  Browse All →
                </button>
              </div>
              {savedOpps.length === 0 ? (
                <p className="text-xs text-[#524C44]">
                  Bookmark any competition or fellowship in the Opportunity Arena to track it here.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {savedOpps.map((o) => (
                    <div
                      key={o.id}
                      className="flex items-center justify-between border border-[#191916]/10 bg-[#F6F1E7] px-4 py-3 text-xs"
                    >
                      <div>
                        <div className="font-medium text-[#191916]">{o.title}</div>
                        <div className="text-[#654735]">{o.deadline}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate('/apply')}
                        className="font-semibold text-[#343D2B] hover:text-[#A34432]"
                      >
                        Apply
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-3 border border-[#191916]/14 bg-[#E9DDC9]/65 p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-[#191916]">Career Vault Quick Access</h2>
                <button
                  type="button"
                  onClick={() => navigate('/professionals')}
                  className="text-xs font-semibold text-[#343D2B] transition-colors hover:text-[#A34432]"
                >
                  Open Vault →
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CAREER_VAULT_RESOURCES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => navigate('/professionals')}
                    className="border border-[#191916]/12 bg-[#FBF8F2] p-3 text-left text-xs transition-colors hover:border-[#343D2B]"
                  >
                    <div className="font-medium text-[#596344]">{r.category}</div>
                    <div className="mt-0.5 font-medium text-[#191916]">{r.title}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
