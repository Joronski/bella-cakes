import { Text, View } from 'react-native';
import Card from './Card';
import CakeImage from './CakeImage';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type Props = { name: string; price: number; color: string };

// One row of the Home list, reused for every cake.
export default function CakeCard({ name, price, color }: Props) {
    return (
        // Cake detail is not one of the three screens: the tap only highlights (Deferred)
        <Card onPress={() => {}} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <CakeImage color={color} />
            <View style={{ flex: 1 }}>
                <Text style={[typography.subheading, { color: colors.text }]}>{name}</Text>
                <Text style={[typography.body, { color: colors.muted }]}>₱{price}</Text>
            </View>
        </Card>
    );
}