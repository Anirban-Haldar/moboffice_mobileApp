import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';
import { ThemedText } from '../components/themed-text';
import { ThemedView } from '../components/themed-view';

export default function NotFoundScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">404 - Not Found</ThemedText>
      <ThemedText>The page you are looking for does not exist.</ThemedText>
      <Link href="/" asChild>
        <ThemedText type="link">Go back to home</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});