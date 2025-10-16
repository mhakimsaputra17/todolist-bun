import { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, Pressable, Platform, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Check, Edit2, Trash2, X } from 'lucide-react-native';
import { todoService } from '../services/todoService';
import type { Todo, CreateTodoDto, UpdateTodoDto } from '../types/todo';
import {
  Button,
  Card,
  Input,
  TodoSkeleton,
  Toast,
  useToast,
} from '../components/ui';
import { DeleteConfirmation } from '../components/ui/DeleteConfirmation';

export default function HomeScreen() {
  // States
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  // Add Form States
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTodoTitle, setNewTodoTitle] = useState('');
  const [newTodoDescription, setNewTodoDescription] = useState('');
  const [addingTodo, setAddingTodo] = useState(false);

  // Edit States
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [updatingTodo, setUpdatingTodo] = useState(false);

  // Delete States
  const [deleteConfirm, setDeleteConfirm] = useState<{
    visible: boolean;
    todo: Todo | null;
  }>({ visible: false, todo: null });
  const [deletingTodo, setDeletingTodo] = useState(false);

  // Toast
  const { toast, showToast, hideToast } = useToast();

  const isWeb = Platform.OS === 'web';

  // Fetch Todos
  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      const response = await todoService.getAllTodos();
      if (response.success && response.data) {
        setTodos(response.data);
      }
    } catch (error) {
      showToast('Failed to fetch todos', 'error');
      console.error('Failed to fetch todos:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchTodos();
    setRefreshing(false);
  }, [fetchTodos]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  // Add Todo
  const handleAddTodo = async () => {
    if (!newTodoTitle.trim()) {
      showToast('Title is required', 'error');
      return;
    }

    try {
      setAddingTodo(true);
      const newTodo: CreateTodoDto = {
        title: newTodoTitle.trim(),
        description: newTodoDescription.trim() || undefined,
      };

      const response = await todoService.createTodo(newTodo);
      if (response.success && response.data) {
        setTodos([response.data, ...todos]);
        setNewTodoTitle('');
        setNewTodoDescription('');
        setShowAddForm(false);
        showToast('Todo created successfully', 'success');
      }
    } catch (error) {
      showToast('Failed to create todo', 'error');
      console.error('Failed to create todo:', error);
    } finally {
      setAddingTodo(false);
    }
  };

  // Toggle Complete
  const handleToggleTodo = async (id: number) => {
    try {
      const response = await todoService.toggleTodo(id);
      if (response.success && response.data) {
        setTodos(todos.map((todo) => (todo.id === id ? response.data! : todo)));
        showToast(
          response.data.completed ? 'Todo completed!' : 'Todo reopened',
          'success'
        );
      }
    } catch (error) {
      showToast('Failed to update todo', 'error');
      console.error('Failed to toggle todo:', error);
    }
  };

  // Edit Todo
  const handleStartEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setShowAddForm(false);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
  };

  const handleSaveEdit = async (id: number) => {
    if (!editTitle.trim()) {
      showToast('Title is required', 'error');
      return;
    }

    try {
      setUpdatingTodo(true);
      const updateData: UpdateTodoDto = {
        title: editTitle.trim(),
        description: editDescription.trim() || undefined,
      };

      const response = await todoService.updateTodo(id, updateData);
      if (response.success && response.data) {
        setTodos(todos.map((todo) => (todo.id === id ? response.data! : todo)));
        handleCancelEdit();
        showToast('Todo updated successfully', 'success');
      }
    } catch (error) {
      showToast('Failed to update todo', 'error');
      console.error('Failed to update todo:', error);
    } finally {
      setUpdatingTodo(false);
    }
  };

  // Delete Todo
  const handleRequestDelete = (todo: Todo) => {
    setDeleteConfirm({ visible: true, todo });
  };

  const handleConfirmDelete = async () => {
    if (!deleteConfirm.todo) return;

    try {
      setDeletingTodo(true);
      const response = await todoService.deleteTodo(deleteConfirm.todo.id);
      if (response.success) {
        setTodos(todos.filter((todo) => todo.id !== deleteConfirm.todo!.id));
        setDeleteConfirm({ visible: false, todo: null });
        showToast('Todo deleted successfully', 'success');
      }
    } catch (error) {
      showToast('Failed to delete todo', 'error');
      console.error('Failed to delete todo:', error);
    } finally {
      setDeletingTodo(false);
    }
  };

  const handleCancelDelete = () => {
    if (!deletingTodo) {
      setDeleteConfirm({ visible: false, todo: null });
    }
  };

  // Filter Todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Toast */}
      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onDismiss={hideToast}
      />

      {/* Delete Confirmation */}
      <DeleteConfirmation
        visible={deleteConfirm.visible}
        title="Delete Todo"
        message={`Are you sure you want to delete "${deleteConfirm.todo?.title}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        loading={deletingTodo}
      />

      {/* Header */}
      <View className={`bg-white px-5 py-4 border-b border-gray-200 ${isWeb ? 'max-w-3xl w-full self-center shadow-sm rounded-t-2xl mt-4' : ''}`}>
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-3xl font-bold text-gray-900">My Todos</Text>
            <Text className="text-sm text-gray-600 mt-1">
              {stats.active} active · {stats.completed} completed
            </Text>
          </View>
          <Pressable
            onPress={() => {
              setShowAddForm(!showAddForm);
              setEditingId(null);
            }}
            className="w-14 h-14 bg-primary-600 rounded-full items-center justify-center shadow-lg active:bg-primary-700"
          >
            {showAddForm ? <X size={24} color="white" /> : <Plus size={24} color="white" />}
          </Pressable>
        </View>
      </View>

      {/* Add Form */}
      {showAddForm && (
        <View className={`bg-white px-5 py-4 border-b border-gray-200 ${isWeb ? 'max-w-3xl w-full self-center shadow-sm' : ''}`}>
          <Card variant="flat" className="gap-3">
            <Input
              label="Title"
              value={newTodoTitle}
              onChangeText={setNewTodoTitle}
              placeholder="Enter todo title *"
            />
            <Input
              label="Description (optional)"
              value={newTodoDescription}
              onChangeText={setNewTodoDescription}
              placeholder="Enter description"
              multiline
              numberOfLines={3}
            />
            <View className="flex-row gap-3 mt-2">
              <Button
                onPress={() => setShowAddForm(false)}
                variant="secondary"
                className="flex-1"
                disabled={addingTodo}
              >
                Cancel
              </Button>
              <Button
                onPress={handleAddTodo}
                variant="primary"
                className="flex-1"
                loading={addingTodo}
                disabled={!newTodoTitle.trim()}
              >
                Add Todo
              </Button>
            </View>
          </Card>
        </View>
      )}

      {/* Filter Tabs */}
      <View className={`bg-white px-5 py-3 border-b border-gray-200 ${isWeb ? 'max-w-3xl w-full self-center shadow-sm' : ''}`}>
        <View className="flex-row gap-2">
          {(['all', 'active', 'completed'] as const).map((f) => (
            <Pressable
              key={f}
              onPress={() => setFilter(f)}
              className={`px-4 py-2 rounded-full ${
                filter === f ? 'bg-primary-600' : 'bg-gray-100'
              }`}
            >
              <Text
                className={`text-sm font-semibold ${
                  filter === f ? 'text-white' : 'text-gray-700'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Todo List */}
      <ScrollView
        className="flex-1"
        contentContainerClassName={`p-5 ${isWeb ? 'max-w-3xl w-full self-center' : ''}`}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {loading && todos.length === 0 ? (
          <>
            <TodoSkeleton />
            <TodoSkeleton />
            <TodoSkeleton />
          </>
        ) : filteredTodos.length === 0 ? (
          <Card className="py-12 items-center">
            <Text className="text-base text-gray-400 text-center">
              {filter === 'all'
                ? 'No todos yet. Create one to get started!'
                : `No ${filter} todos`}
            </Text>
          </Card>
        ) : (
          filteredTodos.map((todo) => (
            <Card
              key={todo.id}
              variant="elevated"
              className={`mb-3 ${todo.completed ? 'bg-gray-50' : 'bg-white'}`}
            >
              {editingId === todo.id ? (
                // Edit Mode
                <View className="gap-3">
                  <Input value={editTitle} onChangeText={setEditTitle} placeholder="Title *" />
                  <Input
                    value={editDescription}
                    onChangeText={setEditDescription}
                    placeholder="Description (optional)"
                    multiline
                    numberOfLines={2}
                  />
                  <View className="flex-row gap-2">
                    <Button
                      onPress={handleCancelEdit}
                      variant="secondary"
                      size="sm"
                      className="flex-1"
                      disabled={updatingTodo}
                      icon={<X size={16} color="#6b7280" />}
                    >
                      Cancel
                    </Button>
                    <Button
                      onPress={() => handleSaveEdit(todo.id)}
                      variant="primary"
                      size="sm"
                      className="flex-1"
                      loading={updatingTodo}
                      disabled={!editTitle.trim()}
                      icon={!updatingTodo ? <Check size={16} color="white" /> : undefined}
                    >
                      Save
                    </Button>
                  </View>
                </View>
              ) : (
                // View Mode
                <View className="flex-row items-center">
                  <Pressable
                    onPress={() => handleToggleTodo(todo.id)}
                    className="flex-1 flex-row items-center gap-3"
                  >
                    <View
                      className={`w-6 h-6 rounded-md border-2 items-center justify-center ${
                        todo.completed
                          ? 'bg-success-500 border-success-500'
                          : 'border-gray-300'
                      }`}
                    >
                      {todo.completed && <Check size={16} color="white" />}
                    </View>
                    <View className="flex-1">
                      <Text
                        className={`text-base font-medium ${
                          todo.completed ? 'line-through text-gray-400' : 'text-gray-900'
                        }`}
                      >
                        {todo.title}
                      </Text>
                      {todo.description && (
                        <Text
                          className={`text-sm mt-1 ${
                            todo.completed ? 'line-through text-gray-300' : 'text-gray-600'
                          }`}
                        >
                          {todo.description}
                        </Text>
                      )}
                    </View>
                  </Pressable>
                  <View className="flex-row gap-2">
                    <Pressable
                      onPress={() => handleStartEdit(todo)}
                      className="w-10 h-10 items-center justify-center rounded-lg bg-primary-50 active:bg-primary-100"
                    >
                      <Edit2 size={18} color="#6366f1" />
                    </Pressable>
                    <Pressable
                      onPress={() => handleRequestDelete(todo)}
                      className="w-10 h-10 items-center justify-center rounded-lg bg-danger-50 active:bg-danger-100"
                    >
                      <Trash2 size={18} color="#ef4444" />
                    </Pressable>
                  </View>
                </View>
              )}
            </Card>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
