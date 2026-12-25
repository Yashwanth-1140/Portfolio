import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BONGO_COMMAND_MAP,
  isSpecialBongoState,
  type BongoAnimationCommand,
  type BongoCatState,
} from '../data/bongoCatAnimations';

const TYPING_IDLE_TIMEOUT_MS = 1500;
const GREETING_DURATION_MS = 4000;

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.id === 'portfolio-cli-input') return false; // Allow terminal CLI input!
  const tag = target.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest('[contenteditable="true"], [role="textbox"]'));
}

export interface BongoCatController {
  activated: boolean;
  visible: boolean;
  pose: BongoCatState;
  activePaw: 'left' | 'right' | 'both';
  greeting: string | null;
  summon: () => { alreadyActive: boolean };
  hide: () => boolean;
  show: () => boolean;
  dismiss: () => boolean;
  sayHello: () => boolean;
  triggerCommand: (cmd: string) => BongoAnimationCommand | null;
  handleTerminalInputKey: (key: string) => void;
}

export function useBongoCat(): BongoCatController {
  const [activated, setActivated] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pose, setPose] = useState<BongoCatState>('idle');
  const [activePaw, setActivePaw] = useState<'left' | 'right' | 'both'>('left');
  const [greeting, setGreeting] = useState<string | null>(null);

  // Refs to avoid stale closures inside keyboard & timer callbacks
  const poseRef = useRef<BongoCatState>('idle');
  const pawToggleRef = useRef<'left' | 'right'>('left');
  const lastTypingAtRef = useRef<number>(0);

  const idleTimerRef = useRef<number | null>(null);
  const specialTimerRef = useRef<number | null>(null);
  const greetingTimerRef = useRef<number | null>(null);
  const pawReleaseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    poseRef.current = pose;
  }, [pose]);

  const clearTimer = (ref: { current: number | null }) => {
    if (ref.current !== null) {
      window.clearTimeout(ref.current);
      ref.current = null;
    }
  };

  const clearAllTimers = useCallback(() => {
    clearTimer(idleTimerRef);
    clearTimer(specialTimerRef);
    clearTimer(greetingTimerRef);
    clearTimer(pawReleaseTimerRef);
  }, []);

  useEffect(() => clearAllTimers, [clearAllTimers]);

  const showBubble = useCallback((text: string, duration = GREETING_DURATION_MS) => {
    setGreeting(text);
    clearTimer(greetingTimerRef);
    greetingTimerRef.current = window.setTimeout(() => {
      setGreeting(null);
      greetingTimerRef.current = null;
    }, duration);
  }, []);

  const scheduleIdleAfterTyping = useCallback(() => {
    clearTimer(idleTimerRef);
    idleTimerRef.current = window.setTimeout(() => {
      idleTimerRef.current = null;
      if (!isSpecialBongoState(poseRef.current)) {
        setPose('idle');
      }
    }, TYPING_IDLE_TIMEOUT_MS);
  }, []);

  const pulseTypingPaw = useCallback(
    (forceBoth = false) => {
      lastTypingAtRef.current = Date.now();

      // Special animations have strict priority over ordinary keyboard input
      if (isSpecialBongoState(poseRef.current)) return;

      if (forceBoth) {
        setActivePaw('both');
      } else {
        const next = pawToggleRef.current;
        pawToggleRef.current = next === 'left' ? 'right' : 'left';
        setActivePaw(next);
      }

      setPose('typing');

      clearTimer(pawReleaseTimerRef);
      pawReleaseTimerRef.current = window.setTimeout(() => {
        // Flip slightly so repeated frames never look frozen
        setActivePaw((prev) => (prev === 'left' ? 'right' : 'left'));
        pawReleaseTimerRef.current = null;
      }, 160);

      scheduleIdleAfterTyping();
    },
    [scheduleIdleAfterTyping]
  );

  // Attach keyboard listener ONLY while Bongo Cat is activated & visible
  useEffect(() => {
    if (!activated || !visible) return;

    const onKeyDown = (e: KeyboardEvent) => {
      // Never interfere with browser shortcuts or modifiers
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      // Do not hijack unrelated forms, textareas, inputs, or contenteditable fields
      if (isEditableElement(e.target)) return;

      // Default typing reaction for A-Z letters (case-insensitive)
      if (/^[a-zA-Z]$/.test(e.key)) {
        pulseTypingPaw(false);
      }
    };

    window.addEventListener('keydown', onKeyDown, { passive: true });
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activated, visible, pulseTypingPaw]);

  const summon = useCallback(() => {
    const alreadyActive = activated && visible;
    setActivated(true);
    setVisible(true);
    clearTimer(specialTimerRef);
    setPose('surprised');
    setActivePaw('both');
    showBubble('Meow! Secret mode on! 🐾', 3200);

    specialTimerRef.current = window.setTimeout(() => {
      specialTimerRef.current = null;
      const elapsed = Date.now() - lastTypingAtRef.current;
      if (elapsed < TYPING_IDLE_TIMEOUT_MS) {
        setPose('typing');
        scheduleIdleAfterTyping();
      } else {
        setPose('idle');
      }
    }, 1100);

    return { alreadyActive };
  }, [activated, visible, scheduleIdleAfterTyping, showBubble]);

  const hide = useCallback(() => {
    if (!activated) return false;
    setVisible(false);
    clearTimer(idleTimerRef);
    clearTimer(specialTimerRef);
    clearTimer(pawReleaseTimerRef);
    setPose('idle');
    return true;
  }, [activated]);

  const show = useCallback(() => {
    if (!activated) return false;
    setVisible(true);
    setPose('waving');
    showBubble('I’m back! 👋', 2600);
    clearTimer(specialTimerRef);
    specialTimerRef.current = window.setTimeout(() => {
      specialTimerRef.current = null;
      setPose('idle');
    }, 1800);
    return true;
  }, [activated, showBubble]);

  const dismiss = useCallback(() => {
    if (!activated) return false;
    clearAllTimers();
    setActivated(false);
    setVisible(false);
    setPose('idle');
    setGreeting(null);
    return true;
  }, [activated, clearAllTimers]);

  const sayHello = useCallback(() => {
    if (!activated) return false;
    if (!visible) setVisible(true);
    clearTimer(specialTimerRef);
    setPose('waving');
    showBubble('Meow! Hello there, dev! ✨');
    specialTimerRef.current = window.setTimeout(() => {
      specialTimerRef.current = null;
      const elapsed = Date.now() - lastTypingAtRef.current;
      if (elapsed < TYPING_IDLE_TIMEOUT_MS) {
        setPose('typing');
        scheduleIdleAfterTyping();
      } else {
        setPose('idle');
      }
    }, 2800);
    return true;
  }, [activated, visible, scheduleIdleAfterTyping, showBubble]);

  const triggerCommand = useCallback(
    (rawCmd: string): BongoAnimationCommand | null => {
      const entry = BONGO_COMMAND_MAP[rawCmd.trim().toLowerCase()];
      if (!entry) return null;

      if (!activated) {
        setActivated(true);
      }
      setVisible(true);

      clearTimer(specialTimerRef);
      clearTimer(idleTimerRef);

      setPose(entry.state);
      showBubble(entry.bubbleText, Math.min(entry.durationMs, 3800));

      if (entry.state === 'typing') {
        lastTypingAtRef.current = Date.now();
        scheduleIdleAfterTyping();
      } else {
        specialTimerRef.current = window.setTimeout(() => {
          specialTimerRef.current = null;
          const elapsed = Date.now() - lastTypingAtRef.current;
          if (elapsed < TYPING_IDLE_TIMEOUT_MS) {
            setPose('typing');
            scheduleIdleAfterTyping();
          } else {
            setPose('idle');
          }
        }, entry.durationMs);
      }

      return entry;
    },
    [activated, scheduleIdleAfterTyping, showBubble]
  );

  const handleTerminalInputKey = useCallback(
    (key: string) => {
      if (!activated || !visible) return;
      if (key === 'Enter') {
        pulseTypingPaw(true);
      } else if (/^[a-zA-Z0-9]$/.test(key) || key === 'Backspace' || key === ' ') {
        pulseTypingPaw(false);
      }
    },
    [activated, visible, pulseTypingPaw]
  );

  return {
    activated,
    visible,
    pose,
    activePaw,
    greeting,
    summon,
    hide,
    show,
    dismiss,
    sayHello,
    triggerCommand,
    handleTerminalInputKey,
  };
}
