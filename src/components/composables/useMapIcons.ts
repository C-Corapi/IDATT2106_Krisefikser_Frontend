import { defineComponent, h } from 'vue';

const ICON_SIZE = '35px';

const IconBase = (emoji: string, background: string) =>
  defineComponent(() => () =>
    h(
      'div',
      {
        style: {
          width: ICON_SIZE,
          height: ICON_SIZE,
          borderRadius: '50%',
          backgroundColor: background,
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          fontWeight: 'bold',
          border: '1px solid white',
          boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
        },
      },
      emoji
    )
  );

export const iconComponents = {
  // Hendelser
  BRANN: IconBase('🔥', 'rgb(209, 0, 0)'),
  OVERSVØMMELSE: IconBase('🌊', 'rgb(209, 0, 0)'),
  JORDSKJELV: IconBase('🌍', 'rgb(209, 0, 0)'),
  ATOMUHELL: IconBase('☢️', 'rgb(209, 0, 0)'),
  ORKAN: IconBase('🌀', 'rgb(209, 0, 0)'),
  TORNADO: IconBase('🌪️', 'rgb(209, 0, 0)'),
  SKOGBRANN: IconBase('🌲', 'rgb(209, 0, 0)'),
  JORDSKRED: IconBase('⛰️', 'rgb(209, 0, 0)'),
  SKYTEEPISODE: IconBase('🔫', 'rgb(209, 0, 0)'),
  BOMBING: IconBase('💣', 'rgb(209, 0, 0)'),
  STRØMBRUDD: IconBase('⚡', 'rgb(209, 0, 0)'),
  VANNMANGEL: IconBase('🚱', 'rgb(209, 0, 0)'),
  BROKOLLAPS: IconBase('🌉', 'rgb(209, 0, 0)'),
  SYKDOMSUTBRUDD: IconBase('🦠', 'rgb(209, 0, 0)'),

  // Lokasjoner
  HJEM: IconBase('🏠', 'rgb(255, 255, 255)'),
  SYKEHUS: IconBase('🏥', 'rgb(255, 255, 255)'),
  MØTE_PUNKT: IconBase('📍', 'rgb(255, 255, 255)'),
  BRANNSTASJON: IconBase('🚒', 'rgb(255, 255, 255)'),

  // Nye lokasjonsikoner
  TILFLUKSROM: IconBase('🏚️', 'rgb(255, 255, 255)'),
  HJERTESTARTER: IconBase('❤️', 'rgb(255, 255, 255)'),
  BENSIN_STASJON: IconBase('⛽', 'rgb(255, 255, 255)'),
  VANN_STASJON: IconBase('💧', 'rgb(255, 255, 255)'),
  MAT_STASJON: IconBase('🍞', 'rgb(255, 255, 255)'),
  INFORMASJON: IconBase('ℹ️', 'rgb(255, 255, 255)'),
  UTSTYRSSENTRAL: IconBase('🧰', 'rgb(255, 255, 255)'),
};

