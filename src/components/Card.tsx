import { ReactNode } from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

type Props = { children: ReactNode; onPress?: () => void; style?: StyleProp<ViewStyle> };

// Shared white box. With onPress it is tappable and highlights while pressed.
export default function Card({ children, onPress, style }: Props) {
    return (
        <Pressable onPress={onPress} disabled={!onPress}
            style={({ pressed }) => [{ backgroundColor: pressed ? colors.pinkSoft : colors.surface,
                borderRadius: 16, padding: spacing.md, borderWidth: 1, borderColor: '#E9ECEF' }, style]}>
            {children}
        </Pressable>
    )
}