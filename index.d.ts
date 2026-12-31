export type EffectName =
  | 'liquid-silk' | 'aurora' | 'ripple-glass' | 'ember' | 'starfield' | 'oil-slick' | 'ink-drop'
  | 'caustics' | 'lava-lamp' | 'frost' | 'voronoi' | 'circuit' | 'kaleidoscope' | 'rain-glass'
  | 'galaxy' | 'stained-glass' | 'magnetic-fields' | 'embers-rising' | 'truchet' | 'neon-city' | 'galaxies'
  | 'rainstorm' | 'snowstorm' | 'lightning' | 'falling-leaves' | 'cherry-blossoms'
  | 'fireflies' | 'fog' | 'bubbles' | 'confetti' | 'hearts'
  | 'spectrum-bars' | 'oscilloscope' | 'pipes' | 'bouncing-curves'
  | 'brick-maze' | 'ribbons' | 'scrolling-text' | 'plasma'
  | 'fire' | 'metaballs' | 'rotozoomer' | 'copper-bars'
  | 'wireframe' | 'falling-code' | 'tv-static' | 'bouncing-logo'
  | 'synthwave' | 'pixel-starfield' | 'pixel-landscape' | 'falling-blocks'
  | 'fractal-zoom' | 'game-of-life' | 'looping-curves' | 'strange-attractors';
export type StormName = 'off' | 'light' | 'steady' | 'heavy';
export type PaletteName = 'original' | 'sunset' | 'ocean' | 'forest' | 'candy' | 'ember';
export type BlendMode = 'screen' | 'add' | 'normal' | 'multiply' | 'overlay' | 'lighten' | 'difference';
export type TransitionName = 'morph' | 'fade' | 'dissolve' | 'ripple' | 'cut';
/** What a morph bends besides the backgrounds beneath it. */
export type MorphType = 'none' | 'target' | 'provided' | 'page';
export type AudioBand = 'bass' | 'mid' | 'treble' | 'level' | 'beat';
export type AudioSource = HTMLMediaElement | MediaStream | AudioNode | string;
/** The name of a group, or the id of one background. */
export type Name = string | number;

/** What makes a group change by itself. Everything in the group changes at the same moment. */
export interface Triggers {
  /** Seconds between changes, or [low, high] for random timing. 0 is off, and is the default. */
  every: number | [number, number];
  /** Beats between changes while music is connected, or [low, high] for random timing. */
  beats: number | [number, number];
  /** Change on the big moments of connected music, such as a drop. `every` is then the longest wait. */
  moments: boolean;
}

/** Colours that change while the style stays. */
export interface ColorCycle {
  /** Palette names, single colours, lists of colours, or "random". Default "random". */
  colors?: 'random' | Array<PaletteName | 'random' | `#${string}` | string[]>;
  /** Seconds between new colours, or [low, high] for random timing. Default [3, 10]; at least a third of a second. */
  every?: number | [number, number];
  /** Beats between new colours, while music is connected. */
  beats?: number | [number, number];
  /** New colours on the big moments of connected music. */
  moments?: boolean;
  /** Two sets of colours fighting over the picture, a spread from the centre, or a fade. Default "tug". */
  style?: 'tug' | 'center' | 'fade';
  order?: 'sequence' | 'shuffle';
  /** Milliseconds a change takes. Default 800. */
  duration?: number;
}
/** The settings of one background. Every number without a note runs from 0 to 100. */
export interface Settings {
  text?: string;
  /** How it mixes with what is beneath it. Default "screen". */
  blend: BlendMode;
  /** 0 is solid and 100 is invisible. Default 0. */
  transparency: number;
  /** How strongly it bends what is beneath it. Works with every blend. Default 0. */
  morph: number;
  /** What it bends besides the backgrounds beneath. Default "none". Give only an amount to bend whichever background there is. */
  morphType: MorphType;
  /** How strongly it moves with the bass and the beat of connected music. Default 0. */
  bass: number;
  /** How strongly it moves with the mids. Default 0. */
  mid: number;
  /** How strongly it moves with the treble. Default 0. */
  treble: number;
  /** Let one part of the music open and close the whole background. Default "none". */
  pulse: AudioBand | 'none';
  /** 0 holds still, 50 is the normal pace, 100 is the fastest. */
  speed: number;
  /** Size of the pattern. 50 is normal; bigger numbers make it bigger. */
  scale: number;
  /** How much pattern there is. 50 is normal. */
  density: number;
  /** How strongly the pattern itself bends. 50 is normal. */
  distortion: number;
  /** 50 is normal. */
  brightness: number;
  /** 50 is normal. */
  contrast: number;
  /** How strongly the pointer disturbs the picture. Default 0. */
  pointer: number;
  palette: PaletteName | 'custom';
  /** One to 32 #RRGGBB colours. Giving them selects the custom palette. */
  colors: string[];
  /** Change the colours while the style stays. true is a tug of war between random colours. Default false. */
  colorCycle: boolean | ColorCycle | ColorCycle['colors'];
  /** Recolours the finished background. */
  tint: 'none' | 'warm' | 'cool' | 'rainbow' | 'mono';
  /** Rainstorm, Snowstorm and Lightning: how hard it rains or snows. */
  storm: StormName;
  /** Rainstorm, Snowstorm and Lightning: flashes, and thunder when their sound is on. */
  lightning: boolean;
  /** Galaxies only: fewest galaxies in a round, 2 to 8. */
  galaxyMin: number;
  /** Galaxies only: most galaxies in a round, 2 to 8. */
  galaxyMax: number;
  /** How it goes from one effect to another. "never" keeps the effect when its group changes. Default "morph". */
  transition: TransitionName | 'never';
  /** Milliseconds. Also the length of fades in and out. Default 1600. */
  transitionDuration: number;
  /** What an automatic change picks from. Default: every effect. */
  effects: EffectName[];
  order: 'sequence' | 'shuffle';
  /** Pick new colours and slider values with each automatic change as well. */
  vary: boolean;
  /** Keeps its place and settings, but is not drawn. */
  hidden: boolean;
}
/** Leave a setting out, or set it to null, to use the scene's default. */
export type OwnSettings = { [Key in keyof Settings]?: Settings[Key] | null };

export interface BackgroundOptions extends OwnSettings {
  /** Default "liquid-silk". */
  effect?: EffectName;
  /** Optional name for reaching this one background. No group or other id may share it. */
  id?: Name;
}
export interface GroupOptions {
  /** Optional name. The library makes up a number when you give none. */
  group?: Name;
  every?: Triggers['every'] | null;
  beats?: Triggers['beats'] | null;
  moments?: boolean | null;
  hidden?: boolean;
  /** One or more backgrounds, from the bottom up. */
  backgrounds: BackgroundOptions[];
}
/** Defaults for every background and group: any setting with `default` in front of its name. */
export type Defaults = { [Key in Exclude<keyof Settings, 'hidden'> as `default${Capitalize<Key>}`]?: Settings[Key] | null }
  & { [Key in keyof Triggers as `default${Capitalize<Key>}`]?: Triggers[Key] | null };

export interface Picture {
  /** The address of a picture or video, or an element on the page. */
  source: string | HTMLImageElement | HTMLVideoElement | HTMLCanvasElement;
  /** Default "cover". */
  fit?: 'cover' | 'contain' | 'fill';
  /** As CSS background-position. Default "center". */
  position?: string;
}
/**
 * What lies beneath every group: the address of a picture or video, a CSS colour or
 * gradient, an element, "target" for the target's own CSS background, or "none".
 */
export type Backing = string | Picture['source'] | Picture | null;

export interface SceneSettings {
  /** Whole-scene CRT filter, 0 to 100. Default 0. */
  scanlines?: number;
  background?: Backing;
  /** Behind the page's content, or above it with clicks passing through. Default "behind". */
  position?: 'behind' | 'above';
  /** Turn the dark parts into empty space. */
  clearDark?: boolean;
  /** Drawing resolution, 25 to 100. Default 100. */
  quality?: number;
}
export type StartOptions = SceneSettings & Defaults & {
  /** An element, a canvas or a selector. Left out, it is the whole page. */
  target?: HTMLElement | string;
  /** Bottom to top. A scene holds up to six backgrounds in all, hidden ones included. */
  groups?: GroupOptions[];
  audio?: AudioSource;
  /** Storm sound from the start. Browsers hold it until the first click or key press. */
  sound?: boolean | { volume?: number };
  /** Called after each change of effect, whether asked for or automatic. */
  onEffectChange?: (background: Background, scene: Scene) => void;
};
export type Config = SceneSettings & Defaults & { groups: GroupOptions[] };
export type AudioLevels = Record<AudioBand, number>;
export interface Fade { /** Milliseconds. */ duration?: number; }

/** One background of a running scene. */
export interface Background {
  readonly id: Name | undefined;
  /** The name of the group it is in. */
  readonly group: Name;
  readonly effect: EffectName;
  /** Its place in its group. 0 is the bottom. */
  readonly index: number;
  readonly changing: boolean;
  readonly removed: boolean;
  /** Every setting in effect now, defaults included. */
  get(): Omit<Settings, 'effects' | 'morphType'> & { effect: EffectName; id?: Name; effects: EffectName[] | null; morphType: MorphType | 'auto' };
  set(settings: BackgroundOptions): this;
  hide(options?: Fade): this;
  show(options?: Fade): this;
  /** Another place in its group, or another group. `group: null` gives it one of its own. */
  move(index?: number, options?: { group?: Name | null }): this;
  remove(options?: Fade): void;
}
export interface Group extends Triggers {
  readonly group: Name;
  readonly hidden: boolean;
  readonly backgrounds: Background[];
}

export interface Scene {
  readonly canvas: HTMLCanvasElement;
  readonly target: HTMLElement;
  readonly supported: boolean;
  readonly paused: boolean;
  readonly destroyed: boolean;
  readonly effects: EffectName[];
  /** Bottom to top. */
  readonly groups: Group[];
  /** Every background of every group, bottom to top. */
  readonly backgrounds: Background[];
  readonly changing: boolean;
  readonly sounding: boolean;
  /** 0 to 100 each. */
  readonly needsDetailedAudio: boolean;
  readonly audioLevels: AudioLevels;
  /** Everything needed to start the same scene again. */
  getConfig(): Config;
  /** Fade a group in, on top or at `index`. Returns its name. */
  add(group: GroupOptions, options?: { index?: number }): Name;
  /** Change every background in a group, or the one background with this id. */
  change(name: Name, settings: OwnSettings & Partial<GroupOptions> & { effect?: EffectName; id?: Name }): this;
  /** Let a group change now, as its own trigger would. */
  next(name: Name): this;
  hide(name: Name, options?: Fade): this;
  show(name: Name, options?: Fade): this;
  remove(name: Name, options?: Fade): this;
  /** Move a group to another place in the stack. 0 is the bottom. */
  move(name: Name, index: number): this;
  /** Change the whole scene. `groups` replaces the list, keeping what can stay. */
  set(settings: SceneSettings & Defaults & { groups?: GroupOptions[] }): this;
  connectAudio(source: AudioSource): this;
  /** Your own levels, 0 to 100. A beat above 80 counts as a beat. */
  setAudio(levels: Partial<AudioLevels> & {
    /** Low to high, 0 to 100. Resampled to 64 bands. */
    spectrum?: ArrayLike<number>;
    /** Signed PCM samples, -1 to 1. */
    waveform?: ArrayLike<number>;
  } | null): this;
  disconnectAudio(): this;
  /** Rain, wind and thunder for the storm styles on screen. Call it from a click. */
  playSound(options?: { volume?: number }): this;
  stopSound(): this;
  /** Make lightning strike now. */
  strike(): this;
  pause(): this;
  resume(): this;
  resize(): this;
  destroy(): void;
}

/** Start a scene. */
export function start(options?: StartOptions): Scene;
export const effects: ReadonlyArray<{ readonly slug: EffectName; readonly name: string; readonly description: string; readonly needsDetailedAudio: boolean }>;
export const palettes: ReadonlyArray<PaletteName>;
export const blendModes: ReadonlyArray<BlendMode>;
export const morphTypes: ReadonlyArray<MorphType>;
export const transitions: ReadonlyArray<TransitionName>;
export const version: string;

export as namespace GrandBackgrounds;
