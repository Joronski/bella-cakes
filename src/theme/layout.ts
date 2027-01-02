import { StyleSheet } from "react-native";
import { maxContentWidth, spacing } from "./spacing";

// Centered column shared by all three screens
export const layout = StyleSheet.create({
    column: { width: '100%', maxWidth: maxContentWidth, alignSelf: 'center', paddingHorizontal: spacing.lg },
});