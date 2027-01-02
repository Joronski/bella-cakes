import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import DemoBar from '../components/DemoBar';
import OrderCard, { Order } from '../components/OrderCard';
import StateView from '../components/StateView';
import { Status } from '../components/StatusBadge';
import { colors } from '../theme/colors';
import { layout } from '../theme/layout';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type Props = { order: Order | null; onChangeStatus: (status: Status) => void; onStartOrder: () => void };

export default function OrderStatusScreen({ order, onChangeStatus, onStartOrder }: Props) {
  const insets = useSafeAreaInsets();
  const [view, setView] = useState('loaded'); // loading | loaded | empty | error
  // The banner needs a loaded order whose status is Ready.
  const showReady = view === 'loaded' && order?.status === 'Ready';

  const retry = () => {
    setView('loading');
    setTimeout(() => setView('loaded'), 800);
  };

  // Demo buttons either change the order's status or the screen state.
  const pick = (option: string) => {
    if (option === 'Requested' || option === 'Confirmed' || option === 'Ready') {
      onChangeStatus(option);
      setView('loaded');
    } else {
      setView(option);
    }
  };

  // Small helper so Pickup and Deposit rows share one layout.
  const row = (label: string, value: string) => (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md,
      borderTopWidth: 1, borderColor: '#E9ECEF', marginTop: spacing.md, paddingTop: spacing.md }}>
      <Text style={[typography.body, { color: colors.muted }]}>{label}</Text>
      <Text style={[typography.body, { color: colors.text, fontWeight: '700', flexShrink: 1 }]}>{value}</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, paddingTop: showReady ? 0 : insets.top }}>
      <StatusBar style={showReady ? 'light' : 'dark'} />
      {showReady && (
        <View style={{ backgroundColor: colors.green, paddingTop: insets.top + spacing.md, paddingBottom: spacing.md }}>
          <Text style={[typography.subheading, layout.column, { color: colors.surface }]}>✓ Ready for pickup</Text>
        </View>
      )}
      <ScrollView contentContainerStyle={[layout.column, { flexGrow: 1, paddingVertical: spacing.md, gap: spacing.md }]}>
        <Text style={[typography.heading, { color: colors.text }]}>Order Status</Text>
        {/* Checked in order: loading, error, empty, then the order. */}
        {view === 'loading' ? (
          <StateView loading message="Loading your order" />
        ) : view === 'error' ? (
          <StateView message="We couldn't load your order." actionLabel="Retry" onAction={retry} />
        ) : view === 'empty' || !order ? (
          <StateView message="You have no active order." actionLabel="Start a new order" onAction={onStartOrder} />
        ) : (
          // Order detail is not one of the three screens: the tap only highlights (Deferred)
          <OrderCard order={order} onPress={() => {}}>
            {row('Pickup', order.pickup)}
            {row('Deposit', order.deposit)}
          </OrderCard>
        )}
      </ScrollView>
      <DemoBar options={['loading', 'empty', 'error', 'Requested', 'Confirmed', 'Ready']} onPick={pick} />
    </View>
  );
}