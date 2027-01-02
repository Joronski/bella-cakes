import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

// The only screen-level navigation is the bottom bar, so this component is always visible. App.tsx uses this type too.
export type Screen = 'home' | 'order' | 'status';

// One entry per tab. Width and radius make the three icon shapes.
const tabs: { id: Screen; label: string; width: number; radius: number }[] = [
    { id: 'home', label: 'Home', width: 24, radius: 12 },   // circle
    { id: 'order', label: 'Order', width: 24, radius: 4 },  // square
    { id: 'status', label: 'Status', width: 32, radius: 12 }, // pill
];

type Props = { current: Screen; onChange: (screen: Screen) => void };

export default function BottomNav({ current, onChange }: Props) {
    return (
        <View style={styles.bar}>
            {/* map builds one button per entry; the active one turns pink. */}
            {tabs.map((tab) => {
                const active = tab.id === current;
                const color = active ? colors.pink : colors.muted;
                return (
                    <Pressable key={tab.id} style={styles.tab} onPress={() => onChange(tab.id)}
                        accessibilityRole="tab" accessibilityState={{ selected: active }}>
                        <View style={{ width: tab.width, height: 24, borderRadius: tab.radius, borderWidth: 2, borderColor: color, backgroundColor: active ? colors.pinkSoft : 'transparent' }} />
                        <Text style={[typography.caption, { color, fontWeight: '700' }]}>{tab.label}</Text>
                    </Pressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    bar: { flexDirection: 'row', backgroundColor: colors.surface, borderTopWidth: 1, borderColor: colors.border },
    tab: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm, gap: spacing.sm },
});