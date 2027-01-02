import { ReactNode } from 'react';
import { Text, View } from 'react-native';
import Card from './Card';
import CakeImage from './CakeImage';
import StatusBadge, { Status } from './StatusBadge';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

// Shape of an order, shared by App and the screens.
export type Order = { name: string; status: Status; pickup: string; deposit: string };

type Props = { order: Order; label?: string; onPress: () => void; children?: ReactNode };

// Used on Home (with a label and chevron) and on Order Status (with detail rows as children).
export default function OrderCard({ order, label, onPress, children }: Props) {
    return (
        <Card onPress={onPress} style={label ? { borderColor: '#F3B6CB' } : undefined}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                <CakeImage />
                <View style={{ flex: 1 }}>
                    <Text style={[typography.subheading, { color: colors.text }]}>{order.name}</Text>
                    <StatusBadge status={order.status} />
                </View>
                {label && <Text style={[typography.heading, { color: colors.muted }]}>›</Text>}
            </View>
            {children}
        </Card>
    );
}