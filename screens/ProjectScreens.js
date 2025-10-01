import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useProjects } from '../context/ProjectContext';

const ProjectsScreen = ({ navigation }) => {
  const { projects, loading, setSelectedProject } = useProjects();

  const handleProjectPress = (project) => {
    setSelectedProject(project);
    navigation.navigate('TasksStack', { screen: 'Tasks' });
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading projects...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Projects</Text>
      <FlatList
        data={projects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.projectCard}
            onPress={() => handleProjectPress(item)}
          >
            <Text style={styles.projectName}>{item.name}</Text>
            <Text style={styles.taskCount}>
              {item.tasks?.length || 0} {item.tasks?.length === 1 ? 'task' : 'tasks'}
            </Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}
      />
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
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#8E8E93',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  projectCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  projectName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 6,
  },
  taskCount: {
    fontSize: 14,
    color: '#8E8E93',
  },
});

export default ProjectsScreen;