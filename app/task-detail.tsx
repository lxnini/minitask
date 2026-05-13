import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function TaskDetailScreen() {
  const { id, title, description, status } = useLocalSearchParams<{
    id: string;
    title: string;
    description: string;
    status: string;
  }>();

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Task Detail</Text>
      
      <Text style={styles.detailText}>ID: {id}</Text>
      <Text style={styles.detailText}>Title: {title}</Text>
      <Text style={styles.detailText}>Description: {description}</Text>
      <Text style={styles.detailText}>Status: {status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
    padding: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 24,
    color: "#1a1a1a",
    letterSpacing: -0.5,
  },
  detailText: {
    fontSize: 17,
    color: "#444",
    marginBottom: 14,
    lineHeight: 24,
  },
});
