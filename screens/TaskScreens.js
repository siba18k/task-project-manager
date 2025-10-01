import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet, Alert } from 'react-native';
import { useProjects } from '../context/ProjectContext';

const TasksScreen = ({ navigation }) => {
  const { selectedProject, addTask, deleteTask, checkProjectExists } = useProjects();
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    // Trick requirement: Check if project still exists
    if (selectedProject && !checkProjectExists(selectedProject.id)) {
      Alert.alert(
        'Project Deleted',
        'This project has been deleted.',
        [{ text: 'OK', onPress: () => navigation.navigate('Projects') }]
      );
    }
  }, [selectedProject, checkProjectExists]);

  const handleAddTask = async () => {
    if (newTask.trim() && selectedProject) {
      try {
        await addTask(selectedProject.id, newTask.trim());
        setNewTask('');
      } catch (error) {
        Alert.alert('Error', 'Failed to add task');
      }
    }
  };

  const handleDeleteTask = (taskName) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTask(selectedProject.id, taskName);
            } catch (error) {
              Alert.alert('Error', 'Failed to delete task');
            }
          }
        }
      ]
    );
  };

  if (!selectedProject) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>Please select a project</Text>
      </View>
    );
  }

  const tasks = selectedProject.tasks || [];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{selectedProject.name}</Text>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter new task"
          value={newTask}
          onChangeText={setNewTask}
          onSubmitEditing={handleAddTask}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {tasks.length === 0 ? (
        <View style={styles.centered}>
          <Text style={styles.emptyText}>No tasks found for this project.</Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item, index) => `${item}-${index}`}
          renderItem={({ item }) => (
            <View style={styles.taskCard}>
              <Text style={styles.taskText}>{item}</Text>
              <TouchableOpacity 
                style={styles.deleteButton}
                onPress={() => handleDeleteTask(item)}
              >
                <Text style={styles.deleteButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    paddingTop: 50,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
  },
  header: {
    fontSize: 34,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginBottom: 20,
    color: '#000',
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  taskCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  taskText: {
    fontSize: 16,
    color: '#000',
    flex: 1,
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
  },
});

export default TasksScreen;