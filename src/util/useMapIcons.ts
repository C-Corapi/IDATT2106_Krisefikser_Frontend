import { defineComponent, h } from 'vue';

const ICON_CIRCLE_SIZE = '35px';
const ICON_EMOJI_SIZE = '26px';

export const CRISIS_COLORS = {
  LOW: 'rgb(255, 196, 0)',
  MEDIUM: 'rgb(255, 145, 0)',
  HIGH: 'rgb(255, 89, 0)',
  CRITICAL: 'rgb(255, 0, 0)',
};

export const CRISIS_COLOR_LIST = Object.entries(CRISIS_COLORS).map(([level, color]) => ({
  level,
  color,
}));

// General design for MARKER icons
const MarkerIconBase = (emoji: string, background: string) =>
  defineComponent(() => () =>
    h(
      'div',
      {
        style: {
          width: ICON_CIRCLE_SIZE,
          height: ICON_CIRCLE_SIZE,
          borderRadius: '50%',
          backgroundColor: background,
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: ICON_EMOJI_SIZE,
          fontWeight: 'bold',
          boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
        },
      },
      emoji
    )
  );

// General design for EVENT icons
const EventIconBase = (emoji: string) =>
  defineComponent(() => () =>
    h(
      'div',
      {
        style: {
          width: ICON_CIRCLE_SIZE,
          height: ICON_CIRCLE_SIZE,
          borderRadius: '50%',
          backgroundColor: 'rgba(252, 0, 0, 0.8)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: ICON_EMOJI_SIZE,
          fontWeight: 'bold',
        },
      },
      emoji
    )
  );

  // Emoji mappings for events and markers
export const EMOJI_MAP = {
  // EVENTS
  OVERSVØMMELSE: '🌊',
  JORDSKJELV: '🌀',
  ORKAN: '🌪️',
  TORNADO: '🌪️',
  BRANN: '🔥',
  JORDSKRED: '⛰️',
  TSUNAMI: '🌊',
  SKYTEEPISODE: '🔫',
  BOMBING: '💣',
  ATOMUHELL: '☢️',
  STRØMBRUDD: '⚡',
  VANNMANGEL: '🚱',
  BROKOLLAPS: '🚧',
  SYKDOMSUTBRUDD: '🦠',

  // MARKERS
  PERSON: '👤',
  HJEM: '🏠',
  MØTESTED: '📍',
  SYKEHUS: '🏥',
  TILFLUKTSROM: '🛡️',
  BRANNSTASJON: '🚒',
  HJERTESTARTER: '❤️',
  DRIVSTOFF: '⛽',
  VANNFYLLING: '💧',
  MATSTASJON: '🍞',
  INFORMASJON: 'ℹ️',
  UTSTYRSENTRAL: '🛠️',
};

export const iconComponents = {
  // EVENTS
  OVERSVØMMELSE: EventIconBase(EMOJI_MAP.OVERSVØMMELSE),
  JORDSKJELV: EventIconBase(EMOJI_MAP.JORDSKJELV),
  ORKAN: EventIconBase(EMOJI_MAP.ORKAN),
  TORNADO: EventIconBase(EMOJI_MAP.TORNADO),
  BRANN: EventIconBase(EMOJI_MAP.BRANN),
  JORDSKRED: EventIconBase(EMOJI_MAP.JORDSKRED),
  TSUNAMI: EventIconBase(EMOJI_MAP.TSUNAMI),
  SKYTEEPISODE: EventIconBase(EMOJI_MAP.SKYTEEPISODE),
  BOMBING: EventIconBase(EMOJI_MAP.BOMBING),
  ATOMUHELL: EventIconBase(EMOJI_MAP.ATOMUHELL),
  STRØMBRUDD: EventIconBase(EMOJI_MAP.STRØMBRUDD),
  VANNMANGEL: EventIconBase(EMOJI_MAP.VANNMANGEL),
  BROKOLLAPS: EventIconBase(EMOJI_MAP.BROKOLLAPS),
  SYKDOMSUTBRUDD: EventIconBase(EMOJI_MAP.SYKDOMSUTBRUDD),

  // MARKERS
  PERSON: MarkerIconBase(EMOJI_MAP.PERSON, 'rgb(255, 255, 255)'),
  HJEM: MarkerIconBase(EMOJI_MAP.HJEM, 'rgb(255, 255, 255)'),
  MØTESTED: MarkerIconBase(EMOJI_MAP.MØTESTED, 'rgb(255, 255, 255)'),
  SYKEHUS: MarkerIconBase(EMOJI_MAP.SYKEHUS, 'rgb(255, 255, 255)'),
  TILFLUKTSROM: MarkerIconBase(EMOJI_MAP.TILFLUKTSROM, 'rgb(255, 255, 255)'),
  BRANNSTASJON: MarkerIconBase(EMOJI_MAP.BRANNSTASJON, 'rgb(255, 255, 255)'),
  HJERTESTARTER: MarkerIconBase(EMOJI_MAP.HJERTESTARTER, 'rgb(255, 255, 255)'),
  DRIVSTOFF: MarkerIconBase(EMOJI_MAP.DRIVSTOFF, 'rgb(255, 255, 255)'),
  VANNFYLLING: MarkerIconBase(EMOJI_MAP.VANNFYLLING, 'rgb(255, 255, 255)'),
  MATSTASJON: MarkerIconBase(EMOJI_MAP.MATSTASJON, 'rgb(255, 255, 255)'),
  INFORMASJON: MarkerIconBase(EMOJI_MAP.INFORMASJON, 'rgb(255, 255, 255)'),
  UTSTYRSENTRAL: MarkerIconBase(EMOJI_MAP.UTSTYRSENTRAL, 'rgb(255, 255, 255)'),
};



