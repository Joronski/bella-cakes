import { useEffect, useRef, useState } from 'react';
import { Animated, KeyboardAvoidingView, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import CakeImage from '../components/CakeImage';
import FormField from '../components/FormField';
import { Order } from '../components/OrderCard';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme/colors';
import { layout } from '../theme/layout';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

export default function CustomOrderScreen({ onSubmit }: { onSubmit: (order: Order) => void }) {
  const insets = useSafeAreaInsets();
  // Form values (controlled inputs: state holds what is typed).
  const [description, setDescription] = useState('');
  const [occasion, setOccasion] = useState('Birthday');
  const [pickup, setPickup] = useState('Sat, 10am');
  const [hasPhoto, setHasPhoto] = useState(false);
  // tried: errors show only after a submit attempt. sending: submit in progress.
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  // Animated value for the "Request sent" text: 0 is hidden, 1 is visible.
  const opacity = useRef(new Animated.Value(0)).current;

  // Leaving the screen mid-animation cancels the jump to Order Status
  useEffect(() => () => opacity.stopAnimation(), [opacity]);

  // trim() stops a field of only spaces from counting as filled.
  const ready = description.trim() !== '' && pickup.trim() !== '';

  // Runs on every tap of Request order.
  const requestOrder = () => {
    if (sending) return; // blocks double taps
    if (!ready) {
      setTried(true);
      return;
    }
    setSending(true);
    // Success vibration, then fade in and pause.
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      Animated.delay(700),
    // start() runs this callback after the animation, so the message is seen.
    ]).start(({ finished }) => {
      if (finished) {
        onSubmit({ name: description.trim(), status: 'Requested', pickup: pickup.trim(), deposit: 'Not paid' });
      }
    });
  };

  return (
    // Keeps the button above the keyboard.
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <ScrollView keyboardShouldPersistTaps="handled"
        contentContainerStyle={[layout.column, { paddingVertical: spacing.md, gap: spacing.md }]}>
        <Text style={[typography.heading, { color: colors.text }]}>Start a custom order</Text>
        <FormField label="Cake description" placeholder="Describe the cake you want" multiline
          value={description} onChangeText={setDescription}
          style={{ minHeight: 96, textAlignVertical: 'top' }}
          error={tried && !description.trim() ? 'Please add a cake description.' : undefined} />
        <FormField label="Occasion" value={occasion} onChangeText={setOccasion} />
        <FormField label="Preferred pickup date" value={pickup} onChangeText={setPickup}
          error={tried && !pickup.trim() ? 'Please add a pickup date.' : undefined} />
        <Text style={[typography.caption, { color: colors.text, fontWeight: '700' }]}>Reference photo</Text>
        {/* Thumbnail with × when attached; otherwise the attach button. */}
        {hasPhoto ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <View>
              <CakeImage />
              <Pressable onPress={() => setHasPhoto(false)} hitSlop={16} accessibilityLabel="Remove photo"
                style={{ position: 'absolute', top: -8, right: -8, width: 24, height: 24, borderRadius: 12,
                  backgroundColor: colors.text, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={[typography.caption, { color: colors.surface }]}>×</Text>
              </Pressable>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[typography.body, { color: colors.text, fontWeight: '700' }]}>Photo attached</Text>
              <Text style={[typography.caption, { color: colors.muted }]}>Tap × to remove it</Text>
            </View>
          </View>
        ) : (
          <Pressable onPress={() => setHasPhoto(true)} accessibilityRole="button"
            style={{ borderWidth: 1, borderStyle: 'dashed', borderColor: colors.pink, borderRadius: 16,
              padding: spacing.md, alignItems: 'center' }}>
            <Text style={[typography.body, { color: colors.pink }]}>Attach a reference photo</Text>
          </Pressable>
        )}
      </ScrollView>
      <View style={[layout.column, { paddingVertical: spacing.md, gap: spacing.sm }]}>
        <Animated.Text style={[typography.body, { opacity, color: colors.green, textAlign: 'center', fontWeight: '700' }]}>
          ✓ Request sent
        </Animated.Text>
        <PrimaryButton label="Request order" onPress={requestOrder} disabled={!ready || sending} />
      </View>
    </KeyboardAvoidingView>
  );
}