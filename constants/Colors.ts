export const Colors = {
  light: {
    background: '#F4F4F4',
    tint: '#FF4C4C',
    tabIconDefault: '#687076',
    tabIconSelected: '#FF4C4C',
    white: '#fff',
    black: '#333',
    darkGrey: '#666',
    lightGrey: '#999',
    softText: '#555',
    cardBackground: '#fff',
    searchBarBackground: '#E4E4E4',
    borderColor: '#F4F4F4',
  },
  dark: {
    background: '#121212',
    tint: '#FF6B6B',
    tabIconDefault: '#8E8E93',
    tabIconSelected: '#FF6B6B',
    white: '#fff', // Keep white as pure white for text on images/overlays
    black: '#fff', // Primary text color in dark mode
    darkGrey: '#A1A1A6',
    lightGrey: '#636366',
    softText: '#C7C7CC',
    cardBackground: '#1E1E1E', // Actual card/panel background
    searchBarBackground: '#2C2C2E',
    borderColor: '#2C2C2E',
  },
};

// Keep backward compatibility
export const LightColors = Colors.light;
export const DarkColors = Colors.dark;
