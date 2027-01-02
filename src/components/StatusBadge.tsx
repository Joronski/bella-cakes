import { Text } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

export type Status = 'Requested' | 'Confirmed' | 'Ready';

// Lookup table: each status has its own colours, so no if/else is needed.
const looks: Record<Status, { color: string; backgroundColor: string }> = {
  Requested: { color: colors.text, backgroundColor: '#E9ECEF' },
  Confirmed: { color: colors.pink, backgroundColor: colors.pinkSoft },
  Ready: { color: colors.green, backgroundColor: colors.greenSoft },
};

export default function StatusBadge({ status }: { status: Status }) {
    return (
        <Text style={[typography.caption, looks[status], { alignSelf: 'flex-start', fontWeight: '700',
            paddingHorizontal: spacing.md, borderRadius: 16, overflow: 'hidden' }]}>
            {status}
        </Text>
    );
}