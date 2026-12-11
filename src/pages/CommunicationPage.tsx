import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  ExternalLink,
  Flame,
  Info,
  Mic,
  RefreshCw,
  Square,
  Volume2,
} from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { StudioArtifact3D } from '../components/three/StudioArtifact3D';
import { SpeakerAttempt, useApp } from '../context/AppContext';
import { MEDIA_ASSETS, OFFICIAL_LINKS } from '../data/interactupData';

const SPEAKER_PROMPTS = [
  'Why structured listening is the most underrated public speaking superpower.',
  'Turncoat Prompt: First 15s argue FOR AI replacing classrooms; final 15s argue AGAINST.',
  'Describe a campus challenge you would solve in 30 days with zero budget.',
  'What does Development & Happiness mean to your generation in one real story?',
  'Pitch a peer-led learning habit that every first-year student should build.',
];

const STREAK_MILESTONES = [
  { weeks: 2, badge: 'First Voice Certificate', unlock: 'Fluency Cohort Evaluation Access' },
  { weeks: 4, badge: 'Consistent Speaker Credential', unlock: 'Mind Nutrients Nomination Eligible' },
  { weeks: 8, badge: 'Stage Fluency Distinction', unlock: 'Signal National Debate Seeding' },
  { weeks: 12, badge: 'InteractUp Moderator Merit', unlock: 'Weekend Batch Co-Host & Theatre Lead' },
];

const FILLER_REGEX = /\b(um+|uh+|er+|ah+|like|actually|basically|you know|sort of|kind of|literally)\b/gi;

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}
interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}
interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}
interface BrowserSpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  start: () => void;
  stop: () => void;
}

function getSpeechRecognitionCtor(): (new () => BrowserSpeechRecognition) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRecognition;
    webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function analyzeTranscriptAndAudio(params: {
  transcript: string;
  transcriptSource: 'speech-recognition' | 'manual' | 'none';
  spokenSec: number;
  pauseCount: number;
  vocalActivityPct: number | null;
}): {
  wpm: number | null;
  wordCount: number;
  fillerCount: number;
  fillersFound: string[];
  pauseCount: number;
  vocalActivityPct: number | null;
  paceScore: number;
  clarityScore: number;
  structureScore: number;
  overallScore: number;
  feedback: string;
} {
  const { transcript, transcriptSource, spokenSec, pauseCount, vocalActivityPct } = params;
  const trimmed = transcript.trim();
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const effectiveSec = Math.max(3, spokenSec);
  const wpm = wordCount > 0 ? Math.round((wordCount / effectiveSec) * 60) : null;

  const fillerMatches = trimmed ? Array.from(trimmed.matchAll(FILLER_REGEX)).map((m) => m[0].toLowerCase()) : [];
  const fillerCount = fillerMatches.length;
  const fillersFound = Array.from(new Set(fillerMatches)).slice(0, 6);

  // Heuristic Pace Score (grounded in WPM when available, otherwise duration + vocal cadence)
  let paceScore = 70;
  if (wpm !== null) {
    // Ideal conversational/public speaking pace ~ 125–155 WPM
    const dist = wpm < 125 ? 125 - wpm : wpm > 155 ? wpm - 155 : 0;
    paceScore = Math.max(48, Math.min(96, Math.round(93 - dist * 0.55)));
  } else if (vocalActivityPct !== null) {
    const idealActivity = Math.abs(vocalActivityPct - 68);
    paceScore = Math.max(52, Math.min(90, Math.round(86 - idealActivity * 0.45)));
  } else {
    paceScore = Math.min(82, Math.round(58 + (spokenSec / 30) * 20));
  }

  // Heuristic Clarity Score (penalizes measured filler density + excessive long pauses)
  let clarityScore = 72;
  if (wordCount > 0) {
    const fillerRatio = fillerCount / Math.max(1, wordCount);
    clarityScore = Math.max(
      45,
      Math.min(96, Math.round(94 - fillerRatio * 240 - Math.max(0, pauseCount - 4) * 3))
    );
  } else if (vocalActivityPct !== null) {
    clarityScore = Math.max(50, Math.min(88, Math.round(82 - Math.max(0, pauseCount - 5) * 4)));
  }

  // Heuristic Structure Score (checks sentence progression, transition cues, and duration framing)
  const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 3) : [];
  const hasReasoningCues = /\b(because|therefore|for example|first|second|however|finally|so that)\b/i.test(
    trimmed
  );
  let structureScore = 66;
  if (wordCount > 0) {
    structureScore = Math.max(
      48,
      Math.min(
        95,
        Math.round(
          68 +
            Math.min(14, sentences.length * 4) +
            (hasReasoningCues ? 8 : 0) +
            (spokenSec >= 20 ? 5 : 0)
        )
      )
    );
  } else {
    structureScore = Math.min(80, Math.round(56 + (spokenSec / 30) * 22));
  }

  const overallScore = Math.round((paceScore + clarityScore + structureScore) / 3);

  // Build contextual, transcript-grounded feedback
  const notes: string[] = [];
  if (wpm !== null) {
    if (wpm < 110) {
      notes.push(`Measured ${wpm} WPM across ${wordCount} words — slightly deliberate; tighten transitions to build momentum.`);
    } else if (wpm > 165) {
      notes.push(`Measured ${wpm} WPM across ${wordCount} words — brisk delivery; insert a deliberate 1-second pause after your main thesis.`);
    } else {
      notes.push(`Measured ${wpm} WPM across ${wordCount} words — balanced speaking cadence.`);
    }
  } else {
    notes.push(
      `Captured ${spokenSec}s session without a transcript (${transcriptSource === 'none' ? 'no speech text recognized' : transcriptSource}); add your spoken transcript below to compute real WPM and filler counts.`
    );
  }

  if (fillerCount > 0) {
    notes.push(
      `Detected ${fillerCount} filler occurrence${fillerCount > 1 ? 's' : ''} (${fillersFound.join(', ')}). Replace fillers with silent micro-pauses.`
    );
  } else if (wordCount >= 12) {
    notes.push('Zero common verbal fillers detected in your transcript.');
  }

  if (vocalActivityPct !== null) {
    notes.push(
      `Acoustic cadence: ${pauseCount} pause${pauseCount === 1 ? '' : 's'} (>=0.65s) with ${vocalActivityPct}% active vocal energy.`
    );
  }

  return {
    wpm,
    wordCount,
    fillerCount,
    fillersFound,
    pauseCount,
    vocalActivityPct,
    paceScore,
    clarityScore,
    structureScore,
    overallScore,
    feedback: notes.join(' '),
  };
}

export const CommunicationPage: React.FC = () => {
  const { member, addSpeakerAttempt, incrementStreak } = useApp();

  const [promptIndex, setPromptIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [micMode, setMicMode] = useState<'idle' | 'live-mic' | 'unavailable'>('idle');
  const [speechSupported] = useState<boolean>(() => Boolean(getSpeechRecognitionCtor()));
  const [liveTranscript, setLiveTranscript] = useState('');
  const [manualTranscript, setManualTranscript] = useState('');
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState(
    'Click Start 30-Second Session to record your voice, inspect acoustic pauses, and transcribe live where supported.'
  );

  // Streak Simulator state
  const [simWeeks, setSimWeeks] = useState<number>(Math.max(4, member.streakWeeks));
  const [simSessionsPerWeek, setSimSessionsPerWeek] = useState<number>(2);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  const elapsedSecRef = useRef<number>(0);
  const finalizedTranscriptRef = useRef<string>('');
  const interimTranscriptRef = useRef<string>('');
  const totalFramesRef = useRef<number>(0);
  const vocalFramesRef = useRef<number>(0);
  const silenceStartMsRef = useRef<number | null>(null);
  const pauseCountRef = useRef<number>(0);
  const hasSpokenOnceRef = useRef<boolean>(false);
  const liveMicActiveRef = useRef<boolean>(false);

  const stopAudioCapture = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore recognition stop errors
      }
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore recorder stop errors
      }
    }
    mediaRecorderRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => {});
    }
    audioCtxRef.current = null;
    analyserRef.current = null;
  };

  useEffect(() => {
    return () => {
      stopAudioCapture();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (recordedAudioUrl) {
        URL.revokeObjectURL(recordedAudioUrl);
      }
    };
  }, [recordedAudioUrl]);

  const drawWaveform = (liveAnalyser: AnalyserNode | null) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bufferLength = liveAnalyser ? liveAnalyser.frequencyBinCount : 64;
    const dataArray = new Uint8Array(bufferLength);

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#FBF8F2';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(25, 25, 22, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      if (liveAnalyser) {
        liveAnalyser.getByteTimeDomainData(dataArray);

        // Compute genuine RMS energy for real acoustic pause detection
        let sumSq = 0;
        for (let i = 0; i < bufferLength; i++) {
          const norm = (dataArray[i] - 128) / 128;
          sumSq += norm * norm;
        }
        const rms = Math.sqrt(sumSq / bufferLength);
        totalFramesRef.current += 1;

        const nowMs = performance.now();
        if (rms > 0.024) {
          vocalFramesRef.current += 1;
          hasSpokenOnceRef.current = true;
          if (silenceStartMsRef.current !== null) {
            if (nowMs - silenceStartMsRef.current >= 650) {
              pauseCountRef.current += 1;
            }
            silenceStartMsRef.current = null;
          }
        } else if (hasSpokenOnceRef.current && silenceStartMsRef.current === null) {
          silenceStartMsRef.current = nowMs;
        }
      }

      const barCount = 44;
      const barWidth = (w - 40) / barCount;
      for (let i = 0; i < barCount; i++) {
        let amp = 0.06;
        if (liveAnalyser) {
          const sample = dataArray[Math.floor((i / barCount) * bufferLength)] / 128 - 1;
          amp = Math.min(1, Math.max(0.06, Math.abs(sample) * 3.1));
        }
        const barH = Math.max(4, amp * (h - 24));
        const x = 20 + i * barWidth;
        const y = (h - barH) / 2;
        ctx.fillStyle = amp > 0.55 ? '#A34432' : liveAnalyser ? '#596344' : '#B5AD9E';
        ctx.fillRect(x, y, Math.max(3, barWidth - 4), barH);
      }

      rafRef.current = requestAnimationFrame(render);
    };

    render();
  };

  const finishSession = () => {
    const spokenSec = Math.max(3, Math.min(30, elapsedSecRef.current || 30));
    const recognizedText = `${finalizedTranscriptRef.current} ${interimTranscriptRef.current}`.trim();
    const chosenTranscript = recognizedText || manualTranscript.trim();
    const transcriptSource: 'speech-recognition' | 'manual' | 'none' = recognizedText
      ? 'speech-recognition'
      : manualTranscript.trim()
        ? 'manual'
        : 'none';

    const vocalActivityPct =
      liveMicActiveRef.current && totalFramesRef.current > 10
        ? Math.round((vocalFramesRef.current / totalFramesRef.current) * 100)
        : null;
    const pauseCount = liveMicActiveRef.current ? pauseCountRef.current : 0;

    stopAudioCapture();
    setIsRecording(false);

    const analysis = analyzeTranscriptAndAudio({
      transcript: chosenTranscript,
      transcriptSource,
      spokenSec,
      pauseCount,
      vocalActivityPct,
    });

    const attempt: SpeakerAttempt = {
      id: `spk-${Date.now()}`,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      prompt: SPEAKER_PROMPTS[promptIndex],
      durationSec: spokenSec,
      paceScore: analysis.paceScore,
      clarityScore: analysis.clarityScore,
      structureScore: analysis.structureScore,
      overallScore: analysis.overallScore,
      notes: analysis.feedback,
      wpm: analysis.wpm,
      wordCount: analysis.wordCount,
      fillerCount: analysis.fillerCount,
      fillersFound: analysis.fillersFound,
      pauseCount: analysis.pauseCount,
      vocalActivityPct: analysis.vocalActivityPct,
      transcriptSource,
      transcriptText: chosenTranscript,
      isHeuristic: true,
    };

    addSpeakerAttempt(attempt);

    if (transcriptSource === 'speech-recognition') {
      setManualTranscript(recognizedText);
      setStatusMessage(
        `Session complete (${spokenSec}s · ${analysis.wpm} WPM). Audio playback and transcript diagnostics are ready below.`
      );
    } else if (transcriptSource === 'manual') {
      setStatusMessage(
        `Session complete (${spokenSec}s · ${analysis.wpm} WPM from your provided transcript).`
      );
    } else {
      setStatusMessage(
        `Session complete (${spokenSec}s). Automatic speech recognition did not capture words — paste your spoken transcript below and click Re-Analyze Transcript for real WPM & filler analysis.`
      );
    }
  };

  const handleAnalyzeManualTranscript = () => {
    const trimmed = manualTranscript.trim();
    if (!trimmed) return;
    const baseDuration = member.speakerAttempts[0]?.durationSec || 30;
    const pauseCount = member.speakerAttempts[0]?.pauseCount ?? 0;
    const vocalActivityPct = member.speakerAttempts[0]?.vocalActivityPct ?? null;

    const analysis = analyzeTranscriptAndAudio({
      transcript: trimmed,
      transcriptSource: 'manual',
      spokenSec: baseDuration,
      pauseCount,
      vocalActivityPct,
    });

    addSpeakerAttempt({
      id: `spk-${Date.now()}`,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      prompt: SPEAKER_PROMPTS[promptIndex],
      durationSec: baseDuration,
      paceScore: analysis.paceScore,
      clarityScore: analysis.clarityScore,
      structureScore: analysis.structureScore,
      overallScore: analysis.overallScore,
      notes: analysis.feedback,
      wpm: analysis.wpm,
      wordCount: analysis.wordCount,
      fillerCount: analysis.fillerCount,
      fillersFound: analysis.fillersFound,
      pauseCount: analysis.pauseCount,
      vocalActivityPct: analysis.vocalActivityPct,
      transcriptSource: 'manual',
      transcriptText: trimmed,
      isHeuristic: true,
    });

    setStatusMessage(
      `Manual transcript analyzed (${analysis.wordCount} words · ${analysis.wpm} WPM · ${analysis.fillerCount} fillers).`
    );
  };

  const startSession = async () => {
    stopAudioCapture();
    if (recordedAudioUrl) {
      URL.revokeObjectURL(recordedAudioUrl);
      setRecordedAudioUrl(null);
    }

    elapsedSecRef.current = 0;
    finalizedTranscriptRef.current = '';
    interimTranscriptRef.current = '';
    totalFramesRef.current = 0;
    vocalFramesRef.current = 0;
    silenceStartMsRef.current = null;
    pauseCountRef.current = 0;
    hasSpokenOnceRef.current = false;
    liveMicActiveRef.current = false;
    audioChunksRef.current = [];

    setLiveTranscript('');
    setSecondsLeft(30);
    setIsRecording(true);

    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        liveMicActiveRef.current = true;

        const audioCtx = new AudioContext();
        audioCtxRef.current = audioCtx;
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        analyserRef.current = analyser;

        // Real MediaRecorder audio capture for playback & download
        if (typeof MediaRecorder !== 'undefined') {
          const recorder = new MediaRecorder(stream);
          recorder.ondataavailable = (ev) => {
            if (ev.data.size > 0) {
              audioChunksRef.current.push(ev.data);
            }
          };
          recorder.onstop = () => {
            if (audioChunksRef.current.length > 0) {
              const blob = new Blob(audioChunksRef.current, {
                type: recorder.mimeType || 'audio/webm',
              });
              const url = URL.createObjectURL(blob);
              setRecordedAudioUrl(url);
            }
          };
          recorder.start();
          mediaRecorderRef.current = recorder;
        }

        // Browser Web Speech API live transcription where supported
        const SpeechCtor = getSpeechRecognitionCtor();
        if (SpeechCtor) {
          try {
            const recognition = new SpeechCtor();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.lang = 'en-IN';
            recognition.onresult = (event) => {
              let interim = '';
              for (let i = event.resultIndex; i < event.results.length; i++) {
                const text = event.results[i][0]?.transcript || '';
                if (event.results[i].isFinal) {
                  finalizedTranscriptRef.current = `${finalizedTranscriptRef.current} ${text}`.trim();
                } else {
                  interim = `${interim} ${text}`.trim();
                }
              }
              interimTranscriptRef.current = interim;
              setLiveTranscript(`${finalizedTranscriptRef.current} ${interim}`.trim());
            };
            recognition.onerror = () => {
              // Gracefully allow manual transcript fallback without crashing recording
            };
            recognition.start();
            recognitionRef.current = recognition;
          } catch {
            // Browser denied SpeechRecognition start; mic recording continues normally
          }
        }

        setMicMode('live-mic');
        setStatusMessage(
          SpeechCtor
            ? 'Live microphone + speech recognition active — speak clearly for 30 seconds.'
            : 'Live microphone active (browser speech recognition unavailable) — your audio is being recorded for playback and pause analysis.'
        );
        drawWaveform(analyser);
      } else {
        throw new Error('No mic API');
      }
    } catch {
      setMicMode('unavailable');
      setStatusMessage(
        'Microphone permission unavailable or declined — timer is running cleanly without fabricated audio. Type or paste your spoken transcript below to compute real WPM and filler analysis.'
      );
      drawWaveform(null);
    }

    timerRef.current = window.setInterval(() => {
      elapsedSecRef.current += 1;
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          finishSession();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const latestAttempt = member.speakerAttempts[0];
  const projectedTotalSessions = simWeeks * simSessionsPerWeek;

  return (
    <div className="bg-[#F6F1E7] pb-24 text-[#191916]">
      <PageHero
        kicker="Communication Studio · Fluency, Debates & Theatre Group"
        title="Find your"
        editorialAccent="voice"
        subtitle="A sunlit oak-and-travertine acoustic studio featuring real audio recording and playback, browser speech transcription where supported, genuine WPM & filler-word diagnostics, acoustic pause analysis, and the Certificate Streak System."
        breadcrumb="Communication Studio"
        parentRoute={{ label: 'Initiatives', route: '/initiatives' }}
        image={MEDIA_ASSETS.warmAcousticStudio}
        actions={
          <a
            href={OFFICIAL_LINKS.speakerBooth}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#343D2B]/30 bg-[#FBF8F2] px-5 text-xs font-semibold text-[#343D2B] transition-colors hover:bg-[#343D2B] hover:text-[#F6F1E7]"
          >
            <span>Official InteractUp Booth</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        }
        rightSlot={
          <StudioArtifact3D
            variant="microphone"
            caption="Studio Broadcast Condenser · Interactive 3D"
          />
        }
      />

      <div className="mx-auto max-w-[1440px] space-y-16 px-5 pt-14 sm:px-8 lg:px-12">
        {/* 30-Second Speaker Booth & Live Scorecard */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Booth Console */}
          <div className="border border-[#191916]/14 bg-[#FBF8F2] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#191916]/12 pb-5">
              <div>
                <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#A34432]">
                  30-Second Speaker Booth
                </div>
                <h2 className="mt-1 text-2xl font-light text-[#191916]">
                  Real Audio &amp; Transcript Diagnostic
                </h2>
              </div>
              <div className="font-mono-tabular text-3xl font-semibold text-[#343D2B]">
                00:{String(secondsLeft).padStart(2, '0')}
              </div>
            </div>

            {/* Active Prompt Card */}
            <div className="mt-6 border border-[#191916]/12 bg-[#E9DDC9]/55 p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#654735]">
                  Prompt 0{promptIndex + 1} of 0{SPEAKER_PROMPTS.length}
                </span>
                <button
                  type="button"
                  disabled={isRecording}
                  onClick={() => setPromptIndex((prev) => (prev + 1) % SPEAKER_PROMPTS.length)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#343D2B] hover:text-[#A34432] disabled:opacity-40"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Next Prompt</span>
                </button>
              </div>
              <p className="mt-2 text-base font-semibold leading-relaxed text-[#191916]">
                “{SPEAKER_PROMPTS[promptIndex]}”
              </p>
            </div>

            {/* Acoustic Waveform Canvas */}
            <div className="mt-5 overflow-hidden border border-[#191916]/14 bg-[#FBF8F2]">
              <canvas
                ref={canvasRef}
                width={680}
                height={116}
                aria-label="Live microphone acoustic waveform"
                className="h-[116px] w-full"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#524C44]">
              <span className="flex items-center gap-2">
                <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#596344]" />
                <span>{statusMessage}</span>
              </span>
              {micMode !== 'idle' && (
                <span className="shrink-0 font-mono-tabular font-semibold text-[#A34432]">
                  {micMode === 'live-mic'
                    ? speechSupported
                      ? 'Live Mic + Speech API'
                      : 'Live Mic Only'
                    : 'No Mic — Transcript Mode'}
                </span>
              )}
            </div>

            {/* Live Speech Recognition Stream */}
            {isRecording && liveTranscript && (
              <div className="mt-4 border border-[#596344]/30 bg-[#F6F1E7] p-3.5 text-xs text-[#191916]">
                <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#596344]">
                  Live Speech Recognition
                </div>
                <p className="mt-1 leading-relaxed">{liveTranscript}</p>
              </div>
            )}

            {/* Real Audio Recording Playback */}
            {recordedAudioUrl && !isRecording && (
              <div className="mt-5 border border-[#343D2B]/25 bg-[#E9DDC9]/45 p-4">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#343D2B]">
                    Your Recorded Audio Playback
                  </span>
                  <a
                    href={recordedAudioUrl}
                    download="interactup-speaker-booth.webm"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A34432] hover:underline"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Audio</span>
                  </a>
                </div>
                <audio controls src={recordedAudioUrl} className="h-10 w-full" />
              </div>
            )}

            {/* Transcript Input & Manual Fallback */}
            <div className="mt-5">
              <label
                htmlFor="speaker-transcript"
                className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#343D2B]"
              >
                <span>
                  Spoken Transcript ({speechSupported ? 'auto-filled via Speech API or edit manually' : 'manual fallback — Speech API unsupported in this browser'})
                </span>
              </label>
              <textarea
                id="speaker-transcript"
                rows={3}
                value={manualTranscript}
                onChange={(e) => setManualTranscript(e.target.value)}
                placeholder="Your live transcript appears here after speaking, or paste/type what you spoke to compute real WPM and filler-word counts..."
                className="w-full border border-[#191916]/18 bg-[#F6F1E7] px-3.5 py-2.5 text-sm text-[#191916] placeholder:text-[#654735]/60 focus:border-[#343D2B] focus:outline-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {!isRecording ? (
                <>
                  <button
                    type="button"
                    onClick={startSession}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#343D2B] px-6 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#596344]"
                  >
                    <Mic className="h-4 w-4" />
                    <span>Start 30-Second Session</span>
                  </button>
                  {manualTranscript.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={handleAnalyzeManualTranscript}
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-[#343D2B]/35 bg-[#F6F1E7] px-5 text-xs font-semibold text-[#343D2B] transition-colors hover:bg-[#E9DDC9]"
                    >
                      <span>Re-Analyze Transcript</span>
                    </button>
                  )}
                </>
              ) : (
                <button
                  type="button"
                  onClick={finishSession}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#A34432] px-6 text-xs font-semibold text-[#F6F1E7] transition-colors hover:bg-[#8c3828]"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  <span>Stop &amp; Analyze Delivery</span>
                </button>
              )}
            </div>
          </div>

          {/* Speaking Scorecard & Measurable Metrics */}
          <div className="flex flex-col justify-between border border-[#191916]/14 bg-[#E9DDC9]/60 p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#596344]">
                  Speaking Scorecard
                </div>
                <h3 className="mt-1 text-xl font-semibold text-[#191916]">
                  Measurable Delivery Breakdown
                </h3>
                <div className="mt-2 flex items-start gap-2 border border-[#654735]/25 bg-[#FBF8F2] px-3 py-2 text-[11px] leading-relaxed text-[#524C44]">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#596344]" />
                  <span>
                    <strong className="text-[#191916]">Heuristic Delivery Estimates:</strong> WPM,
                    filler counts, and acoustic pauses are directly measured; percentage scores are
                    heuristic cadence estimates, not psychological confidence measurements.
                  </span>
                </div>
              </div>

              {!latestAttempt ? (
                <div className="border border-dashed border-[#191916]/20 bg-[#F6F1E7] p-6 text-center">
                  <div className="text-sm font-semibold text-[#191916]">
                    No recordings analyzed yet
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#524C44]">
                    Record a 30-second session (or paste a spoken transcript) to inspect your real
                    words-per-minute pace, verbal filler count, acoustic pause frequency, and
                    contextual coaching feedback.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Direct Measured Metrics Strip */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="border border-[#191916]/12 bg-[#F6F1E7] p-3">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#654735]">
                        Measured WPM
                      </div>
                      <div className="mt-1 font-mono-tabular text-xl font-semibold text-[#343D2B]">
                        {latestAttempt.wpm ?? '—'}
                      </div>
                    </div>
                    <div className="border border-[#191916]/12 bg-[#F6F1E7] p-3">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#654735]">
                        Filler Words
                      </div>
                      <div className="mt-1 font-mono-tabular text-xl font-semibold text-[#A34432]">
                        {latestAttempt.wordCount ? (latestAttempt.fillerCount ?? 0) : '—'}
                      </div>
                    </div>
                    <div className="border border-[#191916]/12 bg-[#F6F1E7] p-3">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#654735]">
                        Pauses ≥0.65s
                      </div>
                      <div className="mt-1 font-mono-tabular text-xl font-semibold text-[#191916]">
                        {latestAttempt.vocalActivityPct !== null &&
                        latestAttempt.vocalActivityPct !== undefined
                          ? (latestAttempt.pauseCount ?? 0)
                          : '—'}
                      </div>
                    </div>
                  </div>

                  {/* Composite Heuristic Score */}
                  <div className="flex items-end justify-between border border-[#191916]/12 bg-[#F6F1E7] p-5">
                    <div>
                      <div className="text-xs text-[#654735]">
                        Heuristic Delivery Index (Cadence Estimate)
                      </div>
                      <div className="mt-1 font-mono-tabular text-4xl font-semibold text-[#343D2B]">
                        {latestAttempt.overallScore}
                        <span className="text-base font-normal text-[#654735]"> / 100</span>
                      </div>
                    </div>
                    <div className="text-right text-xs text-[#524C44]">
                      <div>{latestAttempt.date}</div>
                      <div className="font-mono-tabular font-semibold text-[#A34432]">
                        {latestAttempt.durationSec}s ·{' '}
                        {latestAttempt.transcriptSource === 'speech-recognition'
                          ? 'Speech API'
                          : latestAttempt.transcriptSource === 'manual'
                            ? 'Manual Text'
                            : 'Audio Only'}
                      </div>
                    </div>
                  </div>

                  {[
                    { label: 'Pacing & Cadence (Heuristic)', val: latestAttempt.paceScore },
                    { label: 'Filler & Pause Clarity (Heuristic)', val: latestAttempt.clarityScore },
                    { label: 'Argument Progression (Heuristic)', val: latestAttempt.structureScore },
                  ].map((metric) => (
                    <div key={metric.label} className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-[#191916]">{metric.label}</span>
                        <span className="font-mono-tabular font-semibold text-[#343D2B]">
                          {metric.val}%
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden bg-[#D2C5AC]">
                        <div
                          className="h-full bg-[#596344]"
                          style={{ width: `${metric.val}%` }}
                        />
                      </div>
                    </div>
                  ))}

                  <div className="border border-[#191916]/12 bg-[#FBF8F2] p-4 text-xs leading-relaxed text-[#524C44]">
                    <span className="font-semibold text-[#191916]">Contextual Coaching: </span>
                    {latestAttempt.notes}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 border-t border-[#191916]/12 pt-5">
              <div className="text-xs text-[#524C44]">
                Recorded Sessions in Local Workspace:{' '}
                <span className="font-mono-tabular font-semibold text-[#191916]">
                  {member.speakerAttempts.length}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Sunlit Studio Visual Anchor + Certificate Streak System */}
        <section className="border border-[#191916]/14 bg-[#E9DDC9]/55 p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#596344]">
                Certificate Streak System &amp; Simulator
              </div>
              <h2 className="text-2xl font-light text-[#191916] sm:text-3xl">
                Consistency builds executive fluency.
              </h2>
              <p className="text-sm leading-relaxed text-[#524C44]">
                InteractUp rewards showing up every weekend. Simulate how weekly Fluency &amp;
                Weekend Sessions, Turncoat debates, and Theatre rehearsals unlock verified
                credentials and Mind Nutrients eligibility.
              </p>

              <div className="space-y-5 border border-[#191916]/12 bg-[#F6F1E7] p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#191916]">
                    <Flame className="h-4 w-4 text-[#A34432]" />
                    <span>Your Local Workspace Streak</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tabular text-lg font-semibold text-[#343D2B]">
                      {member.streakWeeks} weeks
                    </span>
                    <button
                      type="button"
                      onClick={incrementStreak}
                      className="border border-[#343D2B]/30 px-2.5 py-1 text-xs font-semibold text-[#343D2B] hover:bg-[#343D2B] hover:text-[#F6F1E7]"
                    >
                      + Log Weekend
                    </button>
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-xs text-[#524C44]">
                    <span>Simulated Consecutive Weeks</span>
                    <span className="font-mono-tabular font-semibold text-[#191916]">
                      {simWeeks} weeks
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={16}
                    value={simWeeks}
                    onChange={(e) => setSimWeeks(Number(e.target.value))}
                    aria-label="Simulated consecutive weeks"
                    className="w-full accent-[#343D2B]"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-xs text-[#524C44]">
                    <span>Sessions per Week (Fluency / Debate / Theatre)</span>
                    <span className="font-mono-tabular font-semibold text-[#191916]">
                      {simSessionsPerWeek} / week
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={4}
                    value={simSessionsPerWeek}
                    onChange={(e) => setSimSessionsPerWeek(Number(e.target.value))}
                    aria-label="Sessions per week"
                    className="w-full accent-[#343D2B]"
                  />
                </div>

                <div className="border-t border-[#191916]/12 pt-4 text-xs text-[#524C44]">
                  Projected Output:{' '}
                  <span className="font-mono-tabular font-semibold text-[#191916]">
                    {projectedTotalSessions} live speaking reps
                  </span>{' '}
                  across {simWeeks} weeks.
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {STREAK_MILESTONES.map((ms) => {
                const unlocked = simWeeks >= ms.weeks;
                return (
                  <div
                    key={ms.weeks}
                    className={`flex flex-col justify-between border p-5 transition-colors ${
                      unlocked
                        ? 'border-[#343D2B] bg-[#343D2B] text-[#F6F1E7]'
                        : 'border-[#191916]/12 bg-[#F6F1E7] text-[#524C44]'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono-tabular text-xs font-semibold ${
                            unlocked ? 'text-[#E9DDC9]' : 'text-[#596344]'
                          }`}
                        >
                          Week {ms.weeks} Milestone
                        </span>
                        {unlocked ? (
                          <CheckCircle2 className="h-4 w-4 text-[#A4AD8E]" />
                        ) : (
                          <Award className="h-4 w-4 text-[#654735]/45" />
                        )}
                      </div>
                      <h3
                        className={`text-base font-semibold ${
                          unlocked ? 'text-[#F6F1E7]' : 'text-[#191916]'
                        }`}
                      >
                        {ms.badge}
                      </h3>
                      <p
                        className={`text-xs leading-relaxed ${
                          unlocked ? 'text-[#E9DDC9]/85' : 'text-[#524C44]'
                        }`}
                      >
                        Unlocks: {ms.unlock}
                      </p>
                    </div>
                    <div
                      className={`mt-4 text-[11px] font-medium ${
                        unlocked ? 'text-[#A4AD8E]' : 'text-[#654735]'
                      }`}
                    >
                      {unlocked ? 'Projected to Unlock' : `${ms.weeks - simWeeks} more weeks needed`}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Fluency Formats & Theatre Group Overview */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: 'Just-A-Minute (JAM) & Extempore',
              meta: 'Fluency & Weekend Sessions',
              desc: 'Build rapid mental structuring and eliminate hesitation through timed 60-second impromptu speaking rounds with peer feedback.',
            },
            {
              title: 'Turncoat & Parliamentary Debates',
              meta: 'Critical Thinking',
              desc: 'Master intellectual agility by switching stances mid-speech, rebutting respectfully, and defending evidence-backed arguments.',
            },
            {
              title: 'Theatre Group & Mock Press',
              meta: 'Stage Anxiety Elimination',
              desc: 'Use improv theatre, voice modulation, storytelling, and mock-press hot seats to command high-stakes interviews and stages.',
            },
          ].map((card) => (
            <div key={card.title} className="border border-[#191916]/12 bg-[#FBF8F2] p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#596344]">
                {card.meta}
              </div>
              <h3 className="mt-2 text-lg font-semibold text-[#191916]">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#524C44]">{card.desc}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};
