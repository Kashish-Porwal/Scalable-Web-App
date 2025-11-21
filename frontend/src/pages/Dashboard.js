import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import TaskModal from '../components/TaskModal';
import TaskCard from '../components/TaskCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { BackgroundBeams, ShimmerButton, AnimatedShinyText } from '../components/ui/aceternity-effects';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { Label } from '../components/ui/label';
 

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: ''
  });
  const [profile, setProfile] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: '', email: '' });

  useEffect(() => {
    fetchTasks();
    fetchProfile();
  }, [filters]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.priority) params.append('priority', filters.priority);
      if (filters.search) params.append('search', filters.search);

      const response = await axios.get(`/api/tasks?${params.toString()}`);
      setTasks(response.data.data.tasks);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProfile = async () => {
    try {
      const response = await axios.get('/api/profile');
      setProfile(response.data.data.user);
      setProfileForm({
        name: response.data.data.user.name,
        email: response.data.data.user.email
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`/api/tasks/${taskId}`);
        fetchTasks();
      } catch (error) {
        console.error('Error deleting task:', error);
        alert('Failed to delete task');
      }
    }
  };

  const handleTaskSaved = () => {
    setShowModal(false);
    setEditingTask(null);
    fetchTasks();
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await axios.put('/api/profile', profileForm);
      await fetchProfile();
      setShowProfileModal(false);
      alert('Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert(error.response?.data?.message || 'Failed to update profile');
    }
  };

  const filteredTasks = tasks;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
  const pendingTasks = tasks.filter(t => t.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-brandFrom to-brandTo dark:from-gray-900 dark:to-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <BackgroundBeams className="opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-br from-brandFrom/10 to-brandTo/10 pointer-events-none" />
      
      {/* Header */}
      <header className="relative bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brandFrom to-brandTo flex items-center justify-center shadow-lg text-white text-xl">✅</div>
            <div>
              <AnimatedShinyText className="text-2xl">
                Dashboard
              </AnimatedShinyText>
              <p className="text-xs text-gray-500 dark:text-gray-400">Manage your tasks efficiently</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => setShowProfileModal(true)}
              className="flex items-center space-x-2 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brandFrom to-brandTo flex items-center justify-center text-white text-xs">👤</div>
              <span className="font-medium">{user?.name || 'Profile'}</span>
            </Button>
            <Button
              variant="destructive"
              onClick={handleLogout}
              className="flex items-center space-x-2 shadow-lg"
            >
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="border-0 shadow-xl bg-gradient-to-br from-brandFrom to-brandTo text-white relative overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-50 text-sm font-medium mb-1">Total Tasks</p>
                  <p className="text-3xl font-bold">{tasks.length}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl">📊</div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl bg-gradient-to-br from-brandFrom to-brandTo text-white relative overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium mb-1">Completed</p>
                  <p className="text-3xl font-bold">{completedTasks}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl">✅</div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl bg-gradient-to-br from-brandFrom to-brandTo text-white relative overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm font-medium mb-1">Pending</p>
                  <p className="text-3xl font-bold">{pendingTasks}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl">⏳</div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl bg-gradient-to-br from-brandFrom to-brandTo text-white relative overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium mb-1">In Progress</p>
                  <p className="text-3xl font-bold">{inProgressTasks}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl">📈</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile Section */}
        {profile && (
          <div className="mb-6">
            <Card className="border-0 shadow-xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl relative overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brandFrom to-brandTo flex items-center justify-center">
                    <span className="text-white text-sm">👤</span>
                  </div>
                  <span>Profile Information</span>
                </CardTitle>
                <CardDescription>Your account details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 rounded-lg bg-gradient-to-br from-brandFrom/10 to-brandTo/10 dark:from-brandFrom/20 dark:to-brandTo/20">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Name</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">{profile.name}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-gradient-to-br from-brandFrom/10 to-brandTo/10 dark:from-brandFrom/20 dark:to-brandTo/20">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Email</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">{profile.email}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Filters and Create Button */}
        <div className="mb-6">
          <Card className="border-0 shadow-xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl relative overflow-hidden">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                  <div className="relative w-full">
                    <Input
                      type="text"
                      placeholder="Search tasks..."
                      value={filters.search}
                      onChange={(e) =>
                        setFilters({ ...filters, search: e.target.value })
                      }
                      className="bg-white/50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-700"
                    />
                  </div>
                  <div className="relative w-full">
                    <select
                      value={filters.status}
                      onChange={(e) =>
                        setFilters({ ...filters, status: e.target.value })
                      }
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                  <select
                    value={filters.priority}
                    onChange={(e) =>
                      setFilters({ ...filters, priority: e.target.value })
                    }
                    className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="">All Priority</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <ShimmerButton
                  onClick={handleCreateTask}
                  className="flex items-center space-x-2"
                >
                  <span>Create Task</span>
                </ShimmerButton>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tasks Grid */}
        {loading ? (
          <div className="text-center py-12">
            <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl">
              <CardContent className="p-12">
                <div className="w-12 h-12 border-4 border-brandFrom border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400 text-lg">Loading tasks...</p>
              </CardContent>
            </Card>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-12">
            <Card className="border-0 shadow-xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl relative overflow-hidden">
              <CardContent className="p-12">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-brandFrom to-brandTo flex items-center justify-center text-white text-3xl">✅</div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  No tasks found
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">
                  Create your first task to get started!
                </p>
                <ShimmerButton onClick={handleCreateTask} className="flex items-center space-x-2 mx-auto">
                  <span>Create Your First Task</span>
                </ShimmerButton>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTasks.map((task, index) => (
              <div key={task._id}>
                <TaskCard
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Task Modal */}
      {showModal && (
        <TaskModal
          task={editingTask}
          onClose={() => {
            setShowModal(false);
            setEditingTask(null);
          }}
          onSave={handleTaskSaved}
        />
      )}

      {/* Profile Modal */}
      <Dialog open={showProfileModal} onOpenChange={setShowProfileModal}>
          <DialogContent className="sm:max-w-[500px] bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl">
            <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-brandFrom to-brandTo bg-clip-text text-transparent flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brandFrom to-brandTo flex items-center justify-center">
                <span className="text-white text-sm">👤</span>
              </div>
              <span>Edit Profile</span>
            </DialogTitle>
            <DialogDescription>
              Update your profile information below.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUpdateProfile}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="profile-name">Name</Label>
                <Input
                  id="profile-name"
                  type="text"
                  value={profileForm.name}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, name: e.target.value })
                  }
                  className="bg-white/50 dark:bg-gray-900/50"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="profile-email">Email</Label>
                <Input
                  id="profile-email"
                  type="email"
                  value={profileForm.email}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, email: e.target.value })
                  }
                  className="bg-white/50 dark:bg-gray-900/50"
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowProfileModal(false)}
              >
                Cancel
              </Button>
              <ShimmerButton type="submit">Save Changes</ShimmerButton>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
