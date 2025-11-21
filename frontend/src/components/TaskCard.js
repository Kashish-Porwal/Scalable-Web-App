import React from 'react';
import { CardSpotlight } from './ui/aceternity-effects';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
 

const TaskCard = ({ task, onEdit, onDelete }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-gradient-to-r from-green-500 to-emerald-500 text-white';
      case 'in-progress':
        return 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white';
      default:
        return 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-gradient-to-r from-red-500 to-pink-500 text-white';
      case 'medium':
        return 'bg-gradient-to-r from-orange-500 to-amber-500 text-white';
      default:
        return 'bg-gradient-to-r from-gray-500 to-slate-500 text-white';
    }
  };

  return (
    <div>
      <CardSpotlight className="h-full">
        <Card className="border border-gray-100 dark:border-gray-800 bg-white/90 dark:bg-gray-900/90 backdrop-blur h-full">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-2 flex-1 pr-2">
                {task.title}
              </h3>
              <div className="flex space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEdit(task)}
                  className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                >
                  ✏️
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(task._id)}
                  className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  🗑️
                </Button>
              </div>
            </div>

            {task.description && (
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                {task.description}
              </p>
            )}

            <div className="flex flex-wrap gap-2 mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold shadow-md ${getStatusColor(
                task.status
              )}`}>
                {task.status.replace('-', ' ')}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold shadow-md ${getPriorityColor(
                task.priority
              )}`}>
                {task.priority} priority
              </span>
            </div>

            <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
              <span className="mr-1">🗓</span>
              <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
            </div>
          </CardContent>
        </Card>
      </CardSpotlight>
    </div>
  );
};

export default TaskCard;
