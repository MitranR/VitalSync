export const theme = {
  colors: {
    primary: '#0056b3', // High contrast blue
    secondary: '#ffcc00', // High contrast yellow/gold
    background: '#ffffff',
    text: '#111111',
    textLight: '#444444',
    error: '#cc0000',
    success: '#007a00',
    border: '#dddddd',
  },
  typography: {
    fontFamily: 'System', // Will use native system fonts which scale well
    sizes: {
      small: 16, // Minimum size for WCAG compliance for body text is 16px usually
      body: 18, // Extra large body text for readability
      h3: 22,
      h2: 26,
      h1: 32,
    },
    weights: {
      regular: '400' as const,
      bold: '700' as const,
    }
  },
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    small: 4,
    medium: 8,
    large: 12,
    round: 50,
  }
};
