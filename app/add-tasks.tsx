import { addTask } from "@/lib/database";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function AddTaskScreen() {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskStatus, setTaskStatus] = useState("Pending");

  const handleAddTask = () => {
    try {
      addTask(taskTitle, taskDescription, taskStatus);
      router.back();
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Add Task</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter task title"
        value={taskTitle}
        onChangeText={setTaskTitle}
      />
      
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Enter task description"
        multiline
        numberOfLines={4}
        textAlignVertical="top"
        value={taskDescription}
        onChangeText={setTaskDescription}
      />

      <Text style={styles.label}>Task Status</Text>

      <View style={styles.statusRow}>
        {["Pending", "Ongoing", "Completed"].map((status) => (
          <Pressable
            key={status}
            style={[
              styles.statusButton,
              taskStatus === status && styles.statusButtonActive,
            ]}
            onPress={() => setTaskStatus(status)}
          >
            <Text
              style={[
                styles.statusButtonText,
                taskStatus === status && styles.statusButtonTextActive,
              ]}
            >
              {status}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.submitButton} onPress={handleAddTask}>
        <Text style={styles.submitButtonText}>Add Task</Text>
      </Pressable>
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
    marginBottom: 24,
    color: "#1a1a1a",
    letterSpacing: -0.5,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e5e5",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    fontSize: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 2,
    elevation: 1,
  },
  textArea: {
    minHeight: 120,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
    marginBottom: 12,
  },
  statusRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 30,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: "#eeeeee",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  statusButtonActive: {
    backgroundColor: "#1a1a1a",
    borderColor: "#1a1a1a",
  },
  statusButtonText: {
    color: "#444",
    fontSize: 15,
    fontWeight: "600",
  },
  statusButtonTextActive: {
    color: "#fff",
  },
  submitButton: {
    backgroundColor: "#1a1a1a",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
