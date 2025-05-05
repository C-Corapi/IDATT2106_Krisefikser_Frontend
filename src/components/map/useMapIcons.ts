import { defineComponent, h } from 'vue';

const ICON_CIRCLE_SIZE = '35px';
const ICON_EMOJI_SIZE = '26px';

export const CRISIS_LEVELS = {
  LOW: 'rgb(255, 196, 0)',
  MEDIUM: 'rgb(255, 145, 0)',
  HIGH: 'rgb(255, 89, 0)',
  CRITICAL: 'rgb(255, 0, 0)',
};

export const CRISIS_LEVEL_LIST = Object.entries(CRISIS_LEVELS).map(([level, color]) => ({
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

export const iconComponents = {

  // EVENTS
  OVERSVØMMELSE: EventIconBase('🌊'),
  JORDSKJELV: EventIconBase('🌀'),
  ORKAN: EventIconBase('🌪️'),
  TORNADO: EventIconBase('🌪️'),
  BRANN: EventIconBase('🔥'),
  JORDSKRED: EventIconBase('⛰️'),
  TSUNAMI: EventIconBase('🌊'),
  SKYTEEPISODE: EventIconBase('🔫'),
  BOMBING: EventIconBase('💣'),
  ATOMUHELL: EventIconBase('☢️'),
  STRØMBRUDD: EventIconBase('⚡'),
  VANNMANGEL: EventIconBase('🚱'),
  BROKOLLAPS: EventIconBase('🌉'),
  SYKDOMSUTBRUDD: EventIconBase('🦠'),

  // MARKERS
  PERSON: MarkerIconBase('👤', 'rgb(255, 255, 255)'),
  HJEM: MarkerIconBase('🏠', 'rgb(255, 255, 255)'),
  MØTESTED: MarkerIconBase('📍', 'rgb(255, 255, 255)'),
  SYKEHUS: MarkerIconBase('🏥', 'rgb(255, 255, 255)'),
  TILFLUKTSROM: MarkerIconBase('🛡️', 'rgb(255, 255, 255)'),
  BRANNSTASJON: MarkerIconBase('🚒', 'rgb(255, 255, 255)'),
  HJERTESTARTER: MarkerIconBase('❤️', 'rgb(255, 255, 255)'),
  DRIVSTOFF: MarkerIconBase('⛽', 'rgb(255, 255, 255)'),
  VANNSTASJON: MarkerIconBase('💧', 'rgb(255, 255, 255)'),
  MATSTASJON: MarkerIconBase('🍞', 'rgb(255, 255, 255)'),
  INFORMASJON: MarkerIconBase('ℹ️', 'rgb(255, 255, 255)'),
  UTSTYRSENTRAL: MarkerIconBase('🛠️', 'rgb(255, 255, 255)'),
};

