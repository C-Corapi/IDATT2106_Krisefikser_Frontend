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
  BRANN: IconBase('🔥', 'rgba(229, 57, 53, 0.85)'),
  OVERSVØMMELSE: IconBase('🌊', 'rgba(30, 136, 229, 0.85)'),
  JORDSKJELV: IconBase('🌍', 'rgba(251, 192, 45, 0.85)'),
  ATOMUHELL: IconBase('☢️', 'rgba(142, 36, 170, 0.85)'),
  ORKAN: IconBase('🌀', 'rgba(33, 150, 243, 0.85)'),
  TORNADO: IconBase('🌪️', 'rgba(66, 66, 66, 0.85)'),
  SKOGBRANN: IconBase('🌲', 'rgba(255, 87, 34, 0.85)'),
  JORDSKRED: IconBase('⛰️', 'rgba(121, 85, 72, 0.85)'),
  TSUNAMI: IconBase('🌊', 'rgba(3, 169, 244, 0.85)'),
  SKYTEEPISODE: IconBase('🔫', 'rgba(33, 33, 33, 0.85)'),
  BOMBING: IconBase('💣', 'rgba(244, 67, 54, 0.85)'),
  STRØMBRUDD: IconBase('⚡', 'rgba(158, 158, 158, 0.85)'),
  VANNMANGEL: IconBase('🚱', 'rgba(33, 150, 243, 0.85)'),
  BROKOLLAPS: IconBase('🌉', 'rgba(117, 117, 117, 0.85)'),
  SYKDOMSUTBRUDD: IconBase('🦠', 'rgba(0, 150, 136, 0.85)'),

  // Lokasjoner
  HJEM: IconBase('🏠', 'rgba(123, 31, 162, 0.85)'),
  SYKEHUS: IconBase('🏥', 'rgba(25, 118, 210, 0.85)'),
  MØTE_PUNKT: IconBase('📍', 'rgba(67, 160, 71, 0.85)'),
  BRANNSTASJON: IconBase('🚒', 'rgba(229, 57, 53, 0.85)'),

  // Nye lokasjonsikoner
  TILFLUKSROM: IconBase('🏚️', 'rgba(76, 175, 80, 0.85)'),
  HJERTESTARTER: IconBase('❤️', 'rgba(244, 67, 54, 0.85)'),
  FUEL_SUPPLY: IconBase('⛽', 'rgba(255, 152, 0, 0.85)'),
  VANN_STASJON: IconBase('💧', 'rgba(3, 169, 244, 0.85)'),
  MAT_STASJON: IconBase('🍞', 'rgba(255, 193, 7, 0.85)'),
  INFORMASJON: IconBase('ℹ️', 'rgba(33, 150, 243, 0.85)'),
  UTSTYRSSENTRAL: IconBase('🧰', 'rgba(96, 125, 139, 0.85)'),
};

