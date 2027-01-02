import { View } from 'react-native';
import { colors } from '../theme/colors';

// Placeholder cake drawn with Views (real photos come in a later module)
export default function CakeImage({ color = '#A0694B' }: { color?: string }) {
    // Helper: both cake layers share a style and differ only in width.
    const tier = (width: number) => ({ width, height: 16, borderRadius: 4, backgroundColor: color });
    return(
        <View style={{ width: 64, height: 64, borderRadius: 16, backgroundColor: colors.pinkSoft,
            alignItems: 'center', justifyContent: 'center' }}>
            <View style={{ width: 4, height: 12, backgroundColor: '#F59F00' }} />
            <View style={tier(28)} />
            <View style={tier(40)} />
        </View>
    );
}