import { defineComponent, h } from 'vue';

// Reusable Icon Base with emoji and color
const IconBase = (emoji: string, color: string) =>
  defineComponent(() => () =>
    h(
      'div',
      {
        style: {
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: color,
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '20px',
          fontWeight: 'bold',
          border: '2px solid white',
          boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
        },
      },
      emoji
    )
  );

// Event icons
export const iconComponents = {
  Fire: IconBase('🔥', '#e53935'),       // Fire icon with red color
  Flooding: IconBase('🌊', '#1e88e5'),   // Flooding icon with blue color
  Earthquake: IconBase('🌍', '#fbc02d'),  // Earthquake icon with yellow color
  Radiation: IconBase('☢️', '#8e24aa'),  // Radiation icon with purple color
  // Other existing icons
  home: IconBase('🏠', '#7b1fa2'),       // Example home icon with purple color
  hospital: IconBase('🏥', '#1976d2'),   // Hospital icon with blue color
  meeting_point: IconBase('📍', '#43a047'), // Meeting point icon with green color
  firestation: IconBase('🚒', '#e53935'), // Fire station icon with red color
};
