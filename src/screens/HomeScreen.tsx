import { useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import CakeCard from '../components/CakeCard';
import DemoBar from '../components/DemoBar';
import OrderCard, { Order } from '../components/OrderCard';
import PrimaryButton from '../components/PrimaryButton';
import StateView from '../components/StateView';
import { colors } from '../theme/colors';
import { layout } from '../theme/layout';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

// Placeholder data. The real list arrives next module.
const cakes = [
  { id: '1', name: 'Chocolate Drip', price: 850, color: '#A0694B' },
  { id: '2', name: 'Ube Classic', price: 780, color: '#9775FA' },
  { id: '3', name: 'Mango Float', price: 900, color: '#FCC419' },
  { id: '4', name: 'Strawberry Cream', price: 880, color: '#F783AC' },
];

type Props = { order: Order | null; onStartOrder: () => void; onOpenOrder: () => void };

export default function HomeScreen({ order, onStartOrder, onOpenOrder }: Props) {
  // Height of the notch and status bar.
  const insets = useSafeAreaInsets();
  const [view, setView] = useState('loaded'); // loading | loaded | error | no order

  // Fakes a reload: show loading, then the list after 0.8 s.
  const retry = () => {
    setView('loading');
    setTimeout(() => setView('loaded'), 800);
  };

  return (
    <View style={{ flex: 1, paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <View style={[layout.column, { flex: 1, paddingTop: spacing.md, gap: spacing.md }]}>
        <Text style={[typography.heading, { color: colors.text }]}>Bella's Cakes</Text>
        {/* Each state shows its own content. */}
        {view === 'loading' && <StateView loading message="Loading cake designs" />}
        {view === 'error' && (
          <StateView message="We couldn't load the cake designs." actionLabel="Retry" onAction={retry} />
        )}
        {(view === 'loaded' || view === 'no order') && (
          // The recent order scrolls with the list, so short phones keep room for cakes
          // FlatList renders the cakes as a scrollable list; id is the unique key.
          <FlatList
            data={cakes}
            keyExtractor={(cake) => cake.id}
            renderItem={({ item }) => <CakeCard name={item.name} price={item.price} color={item.color} />}
            contentContainerStyle={{ gap: spacing.md, paddingBottom: spacing.md }}
            ListHeaderComponent={
              <View style={{ gap: spacing.md }}>
                {order && view !== 'no order' && (
                  <OrderCard order={order} label="Your recent order" onPress={onOpenOrder} />
                )}
                <Text style={[typography.subheading, { color: colors.text }]}>Cake designs</Text>
              </View>
            }
          />
        )}
      </View>
      {/* The button sits outside the list, so it stays within thumb reach. */}
      <DemoBar options={['loading', 'loaded', 'error', 'no order']} onPick={setView} />
      <View style={[layout.column, { paddingVertical: spacing.md }]}>
        <PrimaryButton label="Start a custom order" onPress={onStartOrder} />
      </View>
    </View>
  );
}