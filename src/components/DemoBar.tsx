import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

const SHOW_DEMO = true; // set to false before taking screenshots

type Props = { options: string[]; onPick: (option: string) => void };

// Testing aid only: forces each screen state
export default function DemoBar({ options, onPick }: Props) {
    const { width } = useWindowDimensions();
    if (!SHOW_DEMO) return null;
    return (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: spacing.sm, padding: spacing.sm }}>
            <Text style={[typography.caption, { color: colors.muted }]}>{Math.round(width)}w</Text>
            {options.map((option) => (
                <Pressable key={option} onPress={() => onPick(option)}>
                    <Text style={[typography.caption, { color: colors.pink }]}>[{option}]</Text>
                </Pressable>
            ))}
        </View>
    );
}