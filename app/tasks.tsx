import { Task, deleteTask, getTasks } from "@/lib/database";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";

export default function TaskScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTask = () => {
    try {
      setTasks(getTasks());
    } catch (error) {
      console.error("Error loading tasks:", error);
      Alert.alert("Error", "Failed to load tasks");
    }
  };

  const handleDelete = (id: number) => {
    try {
      deleteTask(id);
      loadTask();
    } catch (error) {
      console.error("Failed to delete task:", error);
      Alert.alert("Error", "Failed to delete task");
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadTask();
    }, []),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Task List</Text>
      
      <Pressable
        style={styles.addButton}
        onPress={() => router.push("/add-tasks")}
      >
        <Text style={styles.addButtonText}>Add Task</Text>
      </Pressable>

      <FlatList
        data={tasks}
        extraData={tasks}
        style={styles.list}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDescription}>{item.description}</Text>
            <Text style={styles.cardStatus}>{item.status}</Text>
            
            <View style={styles.buttonRow}>
              <Pressable
                style={styles.viewButton}
                onPress={() =>
                  router.push({
                    pathname: "/task-detail",
                    params: {
                      id: item.id.toString(),
                      title: item.title,
                      description: item.description,
                      status: item.status,
                    },
                  })
                }
              >
                <Text style={styles.viewButtonText}>View Task Details</Text>
              </Pressable>
              
              <Pressable
                style={styles.deleteButton}
                onPress={() => handleDelete(item.id)}
              >
                <Text style={styles.deleteButtonText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
    padding: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 20,
    color: "#1a1a1a",
    letterSpacing: -0.5,
  },
  addButton: {
    backgroundColor: "#1a1a1a",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginBottom: 20,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  list: {
    flex: 1,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#222",
    marginBottom: 6,
    textTransform: "uppercase",
  },
  cardDescription: {
    fontSize: 15,
    color: "#555",
    marginBottom: 12,
    textTransform: "uppercase",
  },
  cardStatus: {
    fontSize: 14,
    fontWeight: "700",
    color: "#333",
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },
  viewButton: {
    backgroundColor: "#1a73e8",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  viewButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  deleteButton: {
    backgroundColor: "#d32f2f",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
