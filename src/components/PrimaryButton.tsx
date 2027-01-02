import { Pressable, Text } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type Props = { label: string; onPress: () => void; disabled?: boolean };

// "disabled" greys the button but still reports taps, so the form can show which required field is empty.
export default function PrimaryButton({ label, onPress, disabled = false }: Props) {
    return (
        <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ disabled }}
            style={({ pressed }) => ({ backgroundColor: disabled ? colors.disabled : colors.pink,
                borderRadius: 16, padding: spacing.md, alignItems: 'center', opacity: pressed && !disabled ? 0.8 : 1 })}>
            <Text style={[typography.subheading, { color: colors.surface }]}>{label}</Text>
        </Pressable>
    );
}