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
          backgroundColor: background, // Use rgba to apply background opacity only
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px', // Emoji size relative to icon size
          fontWeight: 'bold',
          border: '1px solid white',
          boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
        },
      },
      emoji
    )
  );

export const iconComponents = {
  Fire: IconBase('🔥', 'rgb(255, 4, 0)'),
  Flooding: IconBase('🌊', 'rgb(255, 0, 0)'),
  Earthquake: IconBase('🌍', 'rgb(255, 0, 0)'),
  Radiation: IconBase('☢️', 'rgba(255, 0, 0, 0.85)'),
  home: IconBase('🏠', 'rgb(255, 255, 255)'),
  hospital: IconBase('🏥', 'rgb(255, 255, 255)'),
  meeting_point: IconBase('📍', 'rgb(255, 255, 255)'),
  firestation: IconBase('🚒', 'rgb(255, 255, 255)'),
};
