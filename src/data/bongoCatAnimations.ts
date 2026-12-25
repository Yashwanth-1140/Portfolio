export type BongoCatState =
  | 'idle'
  | 'typing'
  | 'dancing'
  | 'waving'
  | 'sleeping'
  | 'surprised'
  | 'celebrating'
  | 'drinkingCoffee'
  | 'angry';

export interface BongoAnimationCommand {
  command: string;
  state: BongoCatState;
  label: string;
  description: string;
  durationMs: number;
  terminalReply: string;
  bubbleText: string;
}

export const BONGO_ANIMATIONS: BongoAnimationCommand[] = [
  {
    command: 'typing',
    state: 'typing',
    label: 'Typing',
    description: 'Typing on keyboard (also default on A–Z keys)',
    durationMs: 2600,
    terminalReply: 'Bongo Cat is furiously shipping code! ⌨️',
    bubbleText: 'Tip-tap, shipping bugs—err features!',
  },
  {
    command: 'dance',
    state: 'dancing',
    label: 'Dance',
    description: 'Dancing and bouncing to invisible lo-fi beats',
    durationMs: 4200,
    terminalReply: 'Bongo Cat hit the dance floor! 🎵',
    bubbleText: '♪ Vibing in 60fps ♪',
  },
  {
    command: 'wave',
    state: 'waving',
    label: 'Wave',
    description: 'Waving one paw happily',
    durationMs: 3600,
    terminalReply: 'Bongo Cat is waving at you! 👋',
    bubbleText: 'Hey hey! 👋',
  },
  {
    command: 'sleep',
    state: 'sleeping',
    label: 'Sleep',
    description: 'Sleeping peacefully with floating Zs',
    durationMs: 5000,
    terminalReply: 'Shhh... Bongo Cat is taking a quick nap. 😴',
    bubbleText: 'Zzz... dreaming of treats',
  },
  {
    command: 'surprised',
    state: 'surprised',
    label: 'Surprised',
    description: 'Quick startled jump with shocked expression',
    durationMs: 2800,
    terminalReply: 'WHOA! You startled Bongo Cat! 😲',
    bubbleText: 'Wait—prod has a bug?!',
  },
  {
    command: 'celebrate',
    state: 'celebrating',
    label: 'Celebrate',
    description: 'Joyful bouncing with confetti burst',
    durationMs: 4400,
    terminalReply: 'Confetti time! Bongo Cat is celebrating! 🎉',
    bubbleText: 'Build passed! 🎉',
  },
  {
    command: 'coffee',
    state: 'drinkingCoffee',
    label: 'Coffee',
    description: 'Holding a warm cup and taking a sip',
    durationMs: 4600,
    terminalReply: 'Fueling up with a fresh cup of coffee. ☕',
    bubbleText: 'Mmm... dark roast ☕',
  },
  {
    command: 'angry',
    state: 'angry',
    label: 'Angry',
    description: 'Funny irritated face with steam puffs',
    durationMs: 3800,
    terminalReply: 'Bongo Cat encountered a missing semicolon! 💢',
    bubbleText: 'Who pushed to main?!',
  },
];

export const BONGO_COMMAND_MAP: Record<string, BongoAnimationCommand> = Object.fromEntries(
  BONGO_ANIMATIONS.map((anim) => [anim.command, anim])
);

export function isSpecialBongoState(state: BongoCatState): boolean {
  return state !== 'idle' && state !== 'typing';
}
