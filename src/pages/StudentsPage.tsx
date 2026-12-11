import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { useApp } from '../context/AppContext';
import { MEDIA_ASSETS, YOUTH_PULSE_POLLS } from '../data/interactupData';

const JOURNEY_BLUEPRINTS: Record<
  '7-day' | '30-day' | '90-day',
  Array<{ id: string; phase: string; initiative: string; action: string }>
> = {
  '7-day': [
    {
      id: 'j7-1',
      phase: 'Day 1–2',
      initiative: '30-Second Speaker Booth',
      action: 'Record your baseline 30-second diagnostic and note one pacing target.',
    },
    {
      id: 'j7-2',
      phase: 'Day 3–4',
      initiative: 'LinkedIn Personal Branding',
      action: 'Draft a clear proof-of-work headline and publish one learning reflection.',
    },
    {
      id: 'j7-3',
      phase: 'Day 5–7',
      initiative: 'Fluency & Weekend Sessions',
      action:
        'Attend your first weekend JAM or Turncoat debate batch and log Week 1 of your streak.',
    },
  ],
  '30-day': [
    {
      id: 'j30-1',
      phase: 'Week 1',
      initiative: 'Core Student Community',
      action: 'Complete baseline speaking diagnostic and join a Connect Circle peer table.',
    },
    {
      id: 'j30-2',
      phase: 'Week 2',
      initiative: 'Theatre Group & Fluency',
      action: 'Practice storytelling and vocal projection to remove stage hesitation.',
    },
    {
      id: 'j30-3',
      phase: 'Week 3',
      initiative: 'Live Projects',
      action: 'Apply to a 4-week research or strategy sprint to ship tangible portfolio evidence.',
    },
    {
      id: 'j30-4',
      phase: 'Week 4',
      initiative: 'Mind Nutrients Nomination',
      action:
        'Hit your 4-week Certificate Streak to qualify for hard-skill valuation & AI peer cohorts.',
    },
  ],
  '90-day': [
    {
      id: 'j90-1',
      phase: 'Month 1',
      initiative: 'Fluency + LinkedIn Branding',
      action:
        'Achieve 4 consecutive weekend sessions and build a verified Proof of Potential portfolio.',
    },
    {
      id: 'j90-2',
      phase: 'Month 2',
      initiative: 'Blueprint Syndicate / Live Projects',
      action:
        'Collaborate on a real venture blueprint or pan-India industry brief with peer builders.',
    },
    {
      id: 'j90-3',
      phase: 'Month 3',
      initiative: 'Campus Chapter / Signal Competition',
      action:
        'Compete in Signal national critical-thinking showcases or coordinate a chapter event.',
    },
  ],
};

export const StudentsPage: React.FC = () => {
  const {
    navigate,
    member,
    cloudSyncActive,
    pollTallies,
    signInWithGoogle,
    votePoll,
    addSkillExchangeOffer,
    setJourneyPlan,
    toggleJourneyStep,
  } = useApp();

  const [horizon, setHorizon] = useState<'7-day' | '30-day' | '90-day'>(
    member.journeyPlan?.horizon || '30-day'
  );
  const [journeyGoal, setJourneyGoal] = useState(
    member.journeyPlan?.goal || 'Build executive communication and ship a verified live project'
  );

  const [liName, setLiName] = useState('Ananya Verma');
  const [liMajor, setLiMajor] = useState('Computer Science & Economics Undergraduate');
  const [liProject, setLiProject] = useState(
    'Led a 4-student Live Project consumer audit across 3 campuses and completed an 8-week Fluency speaking streak'
  );
  const [liTarget, setLiTarget] = useState('Product Strategy & Consulting Internships');
  const [copiedLi, setCopiedLi] = useState(false);

  const [teachSkill, setTeachSkill] = useState('');
  const [learnSkill, setLearnSkill] = useState('');
  const [consentMode, setConsentMode] = useState<'Moderator Intro' | 'Direct Match'>(
    'Moderator Intro'
  );
  const [skillStatus, setSkillStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [pollSubmittingId, setPollSubmittingId] = useState<string | null>(null);
  const [pollError, setPollError] = useState<string | null>(null);

  const activeSteps = JOURNEY_BLUEPRINTS[horizon];
  const completedIds = member.journeyPlan?.completedSteps || [];

  const generatedHeadline = `${liMajor} | Building Proof-of-Work via InteractUp Live Projects & Public Speaking | Exploring ${liTarget}`;
  const generatedAbout = `I’m ${liName}, a ${liMajor} focused on turning academic frameworks into real-world execution.\n\nRecent Proof of Potential:\n• ${liProject}.\n• Active member in the InteractUp ROOTS ecosystem sharpening structured communication, critical debate, and collaborative delivery.\n\nOpen to collaborating on ${liTarget} and peer-learning exchanges.`;

  const copyPortfolio = async () => {
    try {
      await navigator.clipboard?.writeText(`${generatedHeadline}\n\n${generatedAbout}`);
      setCopiedLi(true);
      window.setTimeout(() => setCopiedLi(false), 1800);
    } catch {
      setCopiedLi(false);
    }
  };

  const handleSaveJourney = () => {
    setJourneyPlan({ horizon, goal: journeyGoal, completedSteps: completedIds });
  };

  const handleAddSkillOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    setSkillStatus(null);
    if (teachSkill.trim().length < 2 || learnSkill.trim().length < 2) {
      setSkillStatus({ ok: false, text: 'Enter at least 2 characters for both skills.' });
      return;
    }
    const res = await addSkillExchangeOffer({
      teach: teachSkill.trim(),
      learn: learnSkill.trim(),
      consentMode,
      handle: `${member.name} · ${cloudSyncActive ? 'Verified Member' : 'Local Preview'}`,
    });
    if (!res.ok) {
      setSkillStatus({ ok: false, text: res.error || 'Could not post skill offer.' });
      return;
    }
    setSkillStatus({
      ok: true,
      text:
        res.storage === 'cloud'
          ? 'Skill offer published to Firestore community board.'
          : 'Skill offer saved locally in this browser.',
    });
    setTeachSkill('');
    setLearnSkill('');
  };

  const handleVote = async (pollId: string, optionId: string) => {
    setPollError(null);
    setPollSubmittingId(pollId);
    const res = await votePoll(pollId, optionId);
    setPollSubmittingId(null);
    if (!res.ok && res.error) {
      setPollError(res.error);
    }
  };

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="Students · Your Next Chapter"
        title="Accelerate from classroom theory to"
        editorialAccent="real execution"
        subtitle="Built for ambitious undergraduates and postgraduates: personalize your ROOTS 7/30/90 Journey, craft a proof-of-work LinkedIn Portfolio, exchange skills safely with peers, and shape upcoming cohorts via Youth Pulse."
        breadcrumb="Students"
        image={MEDIA_ASSETS.debateForum}
        imageCaption="Campus Debate Roundtable · Core Student Community"
        actions={
          <>
            <button
              type="button"
              onClick={() => navigate('/communication', 'Entering Speaking Studio')}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] hover:bg-[#596344]"
            >
              <span>Enter 30s Speaker Booth</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/opportunities', 'Opening Opportunity Arena')}
              className="inline-flex h-11 items-center rounded-full border border-[#191916]/22 bg-[#FBF8F2] px-5 text-xs font-semibold text-[#191916] hover:bg-[#E9DDC9]"
            >
              Browse Opportunities
            </button>
          </>
        }
      />

      <div className="mx-auto max-w-[1440px] space-y-16 px-5 pt-14 sm:px-8 lg:px-12">
        {/* Innovation 1: ROOTS Journey (7-day / 30-day / 90-day) */}
        <section className="border border-[#191916]/14 bg-[#E9DDC9]/65 p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#191916]/12 pb-6 lg:flex-row lg:items-end">
            <div className="space-y-2">
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
                ROOTS Journey · Personalized Growth Roadmap
              </div>
              <h2 className="text-2xl font-light text-[#191916] sm:text-3xl">
                Choose your 7-day, 30-day, or 90-day pathway.
              </h2>
            </div>

            <div className="flex gap-1.5 border border-[#191916]/12 bg-[#F6F1E7] p-1">
              {(['7-day', '30-day', '90-day'] as const).map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => {
                    setHorizon(h);
                    setJourneyPlan({ horizon: h, goal: journeyGoal, completedSteps: completedIds });
                  }}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    horizon === h
                      ? 'bg-[#343D2B] text-[#F6F1E7]'
                      : 'text-[#524C44] hover:bg-[#E9DDC9] hover:text-[#191916]'
                  }`}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={journeyGoal}
              onChange={(e) => setJourneyGoal(e.target.value)}
              aria-label="Your personal growth goal"
              className="h-11 flex-1 border border-[#191916]/18 bg-[#F6F1E7] px-4 text-sm text-[#191916] focus:border-[#343D2B] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleSaveJourney}
              className="h-11 bg-[#343D2B] px-5 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344]"
            >
              Save to Member Portal
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {activeSteps.map((step) => {
              const done = completedIds.includes(step.id);
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    if (!member.journeyPlan) {
                      setJourneyPlan({ horizon, goal: journeyGoal, completedSteps: [step.id] });
                    } else {
                      toggleJourneyStep(step.id);
                    }
                  }}
                  className={`flex flex-col justify-between border p-5 text-left transition-colors ${
                    done
                      ? 'border-[#343D2B] bg-[#343D2B] text-[#F6F1E7]'
                      : 'border-[#191916]/12 bg-[#F6F1E7] text-[#191916] hover:border-[#596344]'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={`font-mono-tabular font-semibold ${
                          done ? 'text-[#E9DDC9]' : 'text-[#A34432]'
                        }`}
                      >
                        {step.phase}
                      </span>
                      <CheckCircle2
                        className={`h-4 w-4 ${done ? 'text-[#A4AD8E]' : 'text-[#654735]/35'}`}
                      />
                    </div>
                    <div className="text-sm font-semibold">{step.initiative}</div>
                    <p
                      className={`text-xs leading-relaxed ${
                        done ? 'text-[#E9DDC9]/85' : 'text-[#524C44]'
                      }`}
                    >
                      {step.action}
                    </p>
                  </div>
                  <div
                    className={`mt-4 text-[11px] font-medium ${
                      done ? 'text-[#A4AD8E]' : 'text-[#654735]'
                    }`}
                  >
                    {done ? 'Completed in Workspace' : 'Click to mark milestone done'}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Preserved Original Feature: LinkedIn Portfolio Builder */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 border border-[#191916]/12 bg-[#FBF8F2] p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#596344]">
                Original Feature · LinkedIn Personal Branding
              </div>
              <h2 className="mt-1 text-2xl font-light text-[#191916]">
                LinkedIn Portfolio Builder
              </h2>
              <p className="mt-1.5 text-sm text-[#524C44]">
                Translate your InteractUp speaking streaks, live projects, and campus work into a
                crisp, buzzword-free professional narrative.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#343D2B]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={liName}
                    onChange={(e) => setLiName(e.target.value)}
                    className="h-10 w-full border border-[#191916]/18 bg-[#F6F1E7] px-3 text-sm text-[#191916] focus:border-[#343D2B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#343D2B]">
                    Degree / Discipline
                  </label>
                  <input
                    type="text"
                    value={liMajor}
                    onChange={(e) => setLiMajor(e.target.value)}
                    className="h-10 w-full border border-[#191916]/18 bg-[#F6F1E7] px-3 text-sm text-[#191916] focus:border-[#343D2B] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#343D2B]">
                  Signature Project / Speaking Proof
                </label>
                <textarea
                  rows={2}
                  value={liProject}
                  onChange={(e) => setLiProject(e.target.value)}
                  className="w-full border border-[#191916]/18 bg-[#F6F1E7] px-3 py-2 text-sm text-[#191916] focus:border-[#343D2B] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#343D2B]">
                  Target Opportunities
                </label>
                <input
                  type="text"
                  value={liTarget}
                  onChange={(e) => setLiTarget(e.target.value)}
                  className="h-10 w-full border border-[#191916]/18 bg-[#F6F1E7] px-3 text-sm text-[#191916] focus:border-[#343D2B] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between border border-[#191916]/14 bg-[#E9DDC9]/55 p-6 sm:p-8 lg:col-span-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#596344]">
                  Live Portfolio Preview
                </span>
                <button
                  type="button"
                  onClick={() => void copyPortfolio()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#343D2B]/30 bg-[#F6F1E7] px-3.5 py-1.5 text-xs font-semibold text-[#343D2B] hover:bg-[#343D2B] hover:text-[#F6F1E7]"
                >
                  {copiedLi ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedLi ? 'Copied' : 'Copy Copy-Ready Text'}</span>
                </button>
              </div>

              <div className="space-y-4 border border-[#191916]/12 bg-[#F6F1E7] p-5">
                <div>
                  <div className="text-lg font-semibold text-[#191916]">{liName}</div>
                  <div className="mt-1 text-xs font-medium leading-relaxed text-[#596344]">
                    {generatedHeadline}
                  </div>
                </div>
                <div className="border-t border-[#191916]/10 pt-4">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#654735]">
                    About Section
                  </div>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#191916]">
                    {generatedAbout}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Innovation 2: Skill for Skill Peer Exchange + Innovation 3: Youth Pulse */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Skill for Skill */}
          <div className="space-y-6 border border-[#191916]/12 bg-[#FBF8F2] p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#596344]">
                <Users className="h-3.5 w-3.5" />
                <span>Skill for Skill · Peer Exchange</span>
              </div>
              <h2 className="mt-1 text-2xl font-light text-[#191916]">
                Complementary peer learning with mutual consent &amp; privacy controls.
              </h2>
            </div>

            <form onSubmit={(e) => void handleAddSkillOffer(e)} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={teachSkill}
                onChange={(e) => setTeachSkill(e.target.value)}
                placeholder="Skill you can teach..."
                className="h-10 border border-[#191916]/18 bg-[#F6F1E7] px-3 text-xs text-[#191916] placeholder:text-[#654735]/60 focus:border-[#343D2B] focus:outline-none"
              />
              <input
                type="text"
                value={learnSkill}
                onChange={(e) => setLearnSkill(e.target.value)}
                placeholder="Skill you want to learn..."
                className="h-10 border border-[#191916]/18 bg-[#F6F1E7] px-3 text-xs text-[#191916] placeholder:text-[#654735]/60 focus:border-[#343D2B] focus:outline-none"
              />
              <div className="flex gap-2">
                <select
                  value={consentMode}
                  onChange={(e) => setConsentMode(e.target.value as typeof consentMode)}
                  aria-label="Privacy introduction preference"
                  className="h-10 flex-1 border border-[#191916]/18 bg-[#F6F1E7] px-2 text-xs text-[#191916]"
                >
                  <option value="Moderator Intro">Moderator Intro</option>
                  <option value="Direct Match">Direct Match</option>
                </select>
                <button
                  type="submit"
                  className="h-10 bg-[#343D2B] px-4 text-xs font-semibold text-[#F6F1E7] hover:bg-[#596344]"
                >
                  Post
                </button>
              </div>
            </form>

            {skillStatus && (
              <div
                role={skillStatus.ok ? 'status' : 'alert'}
                className={`text-xs font-semibold ${skillStatus.ok ? 'text-[#596344]' : 'text-[#A34432]'}`}
              >
                {skillStatus.text}
              </div>
            )}

            <div className="space-y-3">
              {member.skillExchangeOffers.length === 0 ? (
                <div className="border border-dashed border-[#191916]/18 bg-[#F6F1E7] p-5 text-xs text-[#524C44]">
                  No community skill offers posted yet.{' '}
                  {cloudSyncActive
                    ? 'Post the first live offer above — it will persist in Firestore.'
                    : 'Sign in with Google to publish live offers to Firestore, or post locally to preview.'}
                </div>
              ) : (
                member.skillExchangeOffers.map((sk) => (
                  <div
                    key={sk.id}
                    className="flex flex-col justify-between gap-3 border border-[#191916]/12 bg-[#F6F1E7] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="text-xs text-[#654735]">
                        {sk.handle} · <ShieldCheck className="inline h-3.5 w-3.5 text-[#596344]" />{' '}
                        {sk.consentMode}
                      </div>
                      <div className="text-sm text-[#191916]">
                        <span className="font-semibold text-[#343D2B]">Teaches:</span> {sk.teach}{' '}
                        <span className="mx-2 text-[#191916]/30">/</span>
                        <span className="font-semibold text-[#A34432]">Seeks:</span> {sk.learn}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('/apply', 'Requesting Mutual Skill Exchange Intro')}
                      className="shrink-0 rounded-full border border-[#343D2B]/30 px-3.5 py-1.5 text-xs font-semibold text-[#343D2B] hover:bg-[#343D2B] hover:text-[#F6F1E7]"
                    >
                      Request Mutual Match
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Youth Pulse Community Polls */}
          <div className="space-y-6 border border-[#191916]/12 bg-[#E9DDC9]/60 p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#596344]">
                Youth Pulse · Live Firestore Polls
              </div>
              <h2 className="mt-1 text-2xl font-light text-[#191916]">
                Shape upcoming InteractUp cohorts.
              </h2>
              <p className="mt-2 text-[11px] leading-relaxed text-[#654735]">
                {cloudSyncActive
                  ? 'Connected to Firebase Firestore: one atomic, tamper-proof vote per verified account with live shared tallies.'
                  : 'Zero fabricated preset votes. Sign in with Google to record your verified vote in Firestore, or vote locally.'}
              </p>
              {!cloudSyncActive && (
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="mt-3 inline-flex h-8 items-center rounded-full bg-[#343D2B] px-3.5 text-[11px] font-semibold text-[#F6F1E7] hover:bg-[#596344]"
                >
                  Sign In with Google to Vote Live
                </button>
              )}
              {pollError && (
                <div role="alert" className="mt-2 text-xs font-semibold text-[#A34432]">
                  {pollError}
                </div>
              )}
            </div>

            <div className="space-y-6">
              {YOUTH_PULSE_POLLS.map((poll) => {
                const chosen = member.pollVotes[poll.id];
                const tally = pollTallies[poll.id];
                const totalCloudVotes = tally?.totalVotes ?? 0;

                return (
                  <div
                    key={poll.id}
                    className="space-y-3 border-t border-[#191916]/12 pt-4 first:border-t-0 first:pt-0"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-semibold text-[#191916]">{poll.question}</div>
                      <span className="shrink-0 font-mono-tabular text-[11px] font-semibold text-[#596344]">
                        {totalCloudVotes} {totalCloudVotes === 1 ? 'vote' : 'votes'}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#654735]">{poll.context}</div>
                    <div className="space-y-2">
                      {poll.options.map((opt) => {
                        const isVoted = chosen === opt.id;
                        const locked = Boolean(chosen) || pollSubmittingId === poll.id;
                        const optVotes = tally?.counts?.[opt.id] ?? 0;
                        const pct =
                          totalCloudVotes > 0 ? Math.round((optVotes / totalCloudVotes) * 100) : 0;

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={locked}
                            onClick={() => void handleVote(poll.id, opt.id)}
                            className={`relative w-full overflow-hidden border px-3.5 py-2.5 text-left text-xs transition-colors ${
                              isVoted
                                ? 'border-[#343D2B] bg-[#343D2B] font-semibold text-[#F6F1E7]'
                                : locked
                                  ? 'cursor-default border-[#191916]/10 bg-[#F6F1E7]/75 text-[#524C44]'
                                  : 'border-[#191916]/14 bg-[#F6F1E7] text-[#191916] hover:border-[#596344]'
                            }`}
                          >
                            {totalCloudVotes > 0 && !isVoted && (
                              <div
                                className="pointer-events-none absolute inset-y-0 left-0 bg-[#596344]/14"
                                style={{ width: `${pct}%` }}
                              />
                            )}
                            <div className="relative z-10 flex items-center justify-between gap-2">
                              <span>{opt.label}</span>
                              {totalCloudVotes > 0 ? (
                                <span
                                  className={`shrink-0 font-mono-tabular text-[11px] font-semibold ${
                                    isVoted ? 'text-[#D8B48A]' : 'text-[#343D2B]'
                                  }`}
                                >
                                  {pct}% ({optVotes})
                                </span>
                              ) : isVoted ? (
                                <span className="shrink-0 font-mono-tabular text-[11px] font-semibold text-[#D8B48A]">
                                  Recorded
                                </span>
                              ) : null}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    {chosen && (
                      <div className="text-[11px] font-medium text-[#596344]">
                        {cloudSyncActive
                          ? 'Verified vote locked in Firestore (one vote per account).'
                          : 'Vote locked for this local session.'}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
