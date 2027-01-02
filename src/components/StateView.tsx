import { ActivityIndicator, Text, View } from 'react-native';
import PrimaryButton from './PrimaryButton';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type Props = { loading?: boolean; message?: string; actionLabel?: string; onAction?: () => void };

// Loading, error and empty states
export default function StateView({ loading, message, actionLabel, onAction }: Props) {
    return (
        <View style={{ flex: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.md }}>
            {loading && <ActivityIndicator size="large" color={colors.pink} />}
            {message && <Text style={[typography.body, { color: colors.text, textAlign: 'center' }]}>{message}</Text>}
            {actionLabel && onAction && <PrimaryButton label={actionLabel} onPress={onAction} />}
        </View>
    );
}