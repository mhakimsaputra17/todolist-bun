import { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Platform,
  RefreshControl,
  StyleSheet,
  type PressableStateCallbackType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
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
  }, [showToast]);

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
        const createdTodo = response.data;
        setTodos((prev) => [createdTodo, ...prev]);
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
        const updatedTodo = response.data;
        setTodos((prev) => prev.map((todoItem) => (todoItem.id === id ? updatedTodo : todoItem)));
        showToast(
          updatedTodo.completed ? 'Todo completed!' : 'Todo reopened',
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
        const updatedTodo = response.data;
        setTodos((prev) => prev.map((todoItem) => (todoItem.id === id ? updatedTodo : todoItem)));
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
        setTodos((prev) => prev.filter((todoItem) => todoItem.id !== deleteConfirm.todo!.id));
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

  const addButtonStyle = ({ pressed }: PressableStateCallbackType): StyleProp<ViewStyle> => [
    styles.addButton,
    pressed ? styles.addButtonPressed : null,
  ];

  const actionButtonStyle = (
    baseStyle: StyleProp<ViewStyle>
  ) =>
    ({ pressed }: PressableStateCallbackType): StyleProp<ViewStyle> => [
      styles.todoActionButton,
      baseStyle,
      pressed ? styles.todoActionPressed : null,
    ];

  const filterChipStyle = (selected: boolean) =>
    ({ pressed }: PressableStateCallbackType): StyleProp<ViewStyle> => [
      styles.filterChip,
      selected ? styles.filterChipActive : styles.filterChipInactive,
      pressed ? styles.filterChipPressed : null,
    ];

  return (
    <SafeAreaView style={styles.container}>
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
      <View style={[
        styles.section,
        styles.headerSection,
        isWeb ? styles.sectionWeb : null,
      ]}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.heading}>My Todos</Text>
            <Text style={styles.subheading}>
              {stats.active} active · {stats.completed} completed
            </Text>
          </View>
          <Pressable
            onPress={() => {
              setShowAddForm(!showAddForm);
              setEditingId(null);
            }}
            style={addButtonStyle}
          >
            {showAddForm ? <X size={24} color="white" /> : <Plus size={24} color="white" />}
          </Pressable>
        </View>
      </View>

      {/* Add Form */}
      {showAddForm && (
        <View style={[
          styles.section,
          styles.sectionSpacing,
          isWeb ? styles.sectionWeb : null,
        ]}>
          <Card variant="flat" style={styles.addCard}>
            <Input
              label="Title"
              value={newTodoTitle}
              onChangeText={setNewTodoTitle}
              placeholder="Enter todo title *"
              style={styles.field}
            />
            <Input
              label="Description (optional)"
              value={newTodoDescription}
              onChangeText={setNewTodoDescription}
              placeholder="Enter description"
              multiline
              numberOfLines={3}
              style={styles.field}
            />
            <View style={styles.addActions}>
              <Button
                onPress={() => setShowAddForm(false)}
                variant="secondary"
                style={[styles.flexOne, styles.buttonSpacer]}
                disabled={addingTodo}
              >
                Cancel
              </Button>
              <Button
                onPress={handleAddTodo}
                variant="primary"
                style={styles.flexOne}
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
      <View style={[
        styles.section,
        styles.sectionSpacing,
        isWeb ? styles.sectionWeb : null,
      ]}>
        <View style={styles.filterRow}>
          {(['all', 'active', 'completed'] as const).map((f) => (
            <Pressable
              key={f}
              onPress={() => setFilter(f)}
              style={filterChipStyle(filter === f)}
            >
              <Text
                style={[
                  styles.filterLabel,
                  filter === f ? styles.filterLabelActive : styles.filterLabelInactive,
                ]}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Todo List */}
      <ScrollView
        style={styles.list}
        contentContainerStyle={[
          styles.listContent,
          isWeb ? styles.listContentWeb : null,
        ]}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {loading && todos.length === 0 ? (
          <>
            <TodoSkeleton />
            <TodoSkeleton />
            <TodoSkeleton />
          </>
        ) : filteredTodos.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Text style={styles.emptyText}>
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
              style={[
                styles.todoCard,
                todo.completed ? styles.todoCardCompleted : styles.todoCardActive,
              ]}
            >
              {editingId === todo.id ? (
                // Edit Mode
                <View>
                  <Input
                    value={editTitle}
                    onChangeText={setEditTitle}
                    placeholder="Title *"
                    style={styles.field}
                  />
                  <Input
                    value={editDescription}
                    onChangeText={setEditDescription}
                    placeholder="Description (optional)"
                    multiline
                    numberOfLines={2}
                    style={styles.field}
                  />
                  <View style={styles.editActions}>
                    <Button
                      onPress={handleCancelEdit}
                      variant="secondary"
                      size="sm"
                      style={[styles.flexOne, styles.buttonSpacer]}
                      disabled={updatingTodo}
                      icon={<X size={16} color="#6b7280" />}
                    >
                      Cancel
                    </Button>
                    <Button
                      onPress={() => handleSaveEdit(todo.id)}
                      variant="primary"
                      size="sm"
                      style={styles.flexOne}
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
                <View style={styles.todoRow}>
                  <Pressable
                    onPress={() => handleToggleTodo(todo.id)}
                    style={styles.todoToggle}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        todo.completed ? styles.checkboxChecked : styles.checkboxUnchecked,
                      ]}
                    >
                      {todo.completed && <Check size={16} color="white" />}
                    </View>
                    <View style={styles.todoTextArea}>
                      <Text
                        style={[
                          styles.todoTitle,
                          todo.completed ? styles.todoTitleCompleted : null,
                        ]}
                      >
                        {todo.title}
                      </Text>
                      {todo.description && (
                        <Text
                          style={[
                            styles.todoDescription,
                            todo.completed ? styles.todoDescriptionCompleted : null,
                          ]}
                        >
                          {todo.description}
                        </Text>
                      )}
                    </View>
                  </Pressable>
                  <View style={styles.todoActions}>
                    <Pressable
                      onPress={() => handleStartEdit(todo)}
                      style={actionButtonStyle(styles.editButton)}
                    >
                      <Edit2 size={18} color="#6366f1" />
                    </Pressable>
                    <Pressable
                      onPress={() => handleRequestDelete(todo)}
                      style={actionButtonStyle([
                        styles.deleteButton,
                        styles.todoActionSpacer,
                      ])}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  section: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e7eb',
  },
  sectionSpacing: {
    marginTop: 12,
  },
  sectionWeb: {
    width: '100%',
    maxWidth: 768,
    alignSelf: 'center',
    borderRadius: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  headerSection: {
    marginTop: Platform.OS === 'web' ? 16 : 0,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  subheading: {
    marginTop: 4,
    fontSize: 14,
    color: '#4b5563',
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  addButtonPressed: {
    opacity: 0.85,
  },
  addCard: {
    backgroundColor: '#f3f4f6',
  },
  field: {
    marginBottom: 12,
  },
  addActions: {
    flexDirection: 'row',
    marginTop: 8,
  },
  flexOne: {
    flex: 1,
  },
  buttonSpacer: {
    marginRight: 12,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: '#2563eb',
  },
  filterChipInactive: {
    backgroundColor: '#e5e7eb',
  },
  filterChipPressed: {
    opacity: 0.85,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  filterLabelActive: {
    color: '#ffffff',
  },
  filterLabelInactive: {
    color: '#374151',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  listContentWeb: {
    alignItems: 'center',
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyText: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
  },
  todoCard: {
    marginBottom: 12,
  },
  todoCardActive: {
    backgroundColor: '#ffffff',
  },
  todoCardCompleted: {
    backgroundColor: '#f9fafb',
  },
  editActions: {
    flexDirection: 'row',
    marginTop: 8,
  },
  todoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  todoToggle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkboxChecked: {
    backgroundColor: '#22c55e',
    borderColor: '#22c55e',
  },
  checkboxUnchecked: {
    borderColor: '#d1d5db',
  },
  todoTextArea: {
    flex: 1,
  },
  todoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  todoTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },
  todoDescription: {
    marginTop: 4,
    fontSize: 14,
    color: '#4b5563',
  },
  todoDescriptionCompleted: {
    textDecorationLine: 'line-through',
    color: '#d1d5db',
  },
  todoActions: {
    flexDirection: 'row',
    marginLeft: 12,
  },
  todoActionButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  todoActionPressed: {
    opacity: 0.85,
  },
  editButton: {
    backgroundColor: '#eef2ff',
  },
  deleteButton: {
    backgroundColor: '#fee2e2',
  },
  todoActionSpacer: {
    marginLeft: 8,
  },
});
