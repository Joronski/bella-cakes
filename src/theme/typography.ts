import { TextStyle } from 'react-native';

// The only four text sizes used in the app.
export const typography: Record<'heading' | 'subheading' | 'body' | 'caption', TextStyle> = {
    heading: { fontSize: 28, fontWeight: '700' },
    subheading: { fontSize: 18, fontWeight: '700' },
    body: { fontSize: 16 },
    caption: { fontSize: 13 },
};