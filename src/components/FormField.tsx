import { Text, TextInput, TextInputProps, View } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

// Accepts every normal TextInput prop, plus a label and an error.
type Props = TextInputProps & { label: string; error?: string };

export default function FormField({ label, error, style, ...inputProps }: Props) {
    return (
        <View style={{ gap: spacing.sm }}>
            <Text style={[typography.caption, { color: colors.text, fontWeight: '700' }]}>{label}</Text>
            <TextInput {...inputProps} accessibilityLabel={label} placeholderTextColor={colors.muted}
                style={[typography.body, { color: colors.text, backgroundColor: colors.surface, borderWidth: 1,
                    borderRadius: 16, padding: spacing.md, borderColor: error ? colors.red : colors.border }, style]} />
            {/* The inline message appears only when there is an error. */}
            {error && <Text style={[typography.caption, { color: colors.red, fontWeight: '700' }]}>{error}</Text>}
        </View>
    );
}