/**
 * Apple logo for "Sign in with Apple" buttons.
 *
 * We used to render the private-use glyph U+F8FF in a <Text>, but that
 * character only exists in Apple's system fonts and is easily stripped by
 * editors/tooling — it ended up as an empty string and the button rendered
 * as a plain black circle. Ionicons ships a proper vector `logo-apple`.
 */
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function AppleLogo({ size = 26, color = '#fff' }: { size?: number; color?: string }) {
  return <Ionicons name="logo-apple" size={size} color={color} />;
}
