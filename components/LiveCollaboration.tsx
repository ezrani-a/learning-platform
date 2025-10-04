'use client';

import { useState, useEffect } from 'react';

interface Collaborator {
  id: string;
  name: string;
  avatar: string;
  cursor: { line: number; column: number };
}

export default function LiveCollaboration({ exerciseId }: { exerciseId: string }) {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Simulate live collaboration
    const mockCollaborators: Collaborator[] = [
      {
        id: '1',
        name: 'Alex Johnson',
        avatar: '👨‍💻',
        cursor: { line: 5, column: 12 }
      },
      {
        id: '2',
        name: 'Sarah Chen',
        avatar: '👩‍💻',
        cursor: { line: 8, column: 3 }
      }
    ];

    setCollaborators(mockCollaborators);
    setIsConnected(true);

    // Simulate cursor movements
    const interval = setInterval(() => {
      setCollaborators(prev => prev.map(collab => ({
        ...collab,
        cursor: {
          line: Math.floor(Math.random() * 10) + 1,
          column: Math.floor(Math.random() * 20) + 1
        }
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, [exerciseId]);

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg">Live Collaboration</h3>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${
            isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'
          }`}></div>
          <span className="text-sm text-gray-600">
            {isConnected ? `${collaborators.length} users online` : 'Connecting...'}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {collaborators.map(collaborator => (
          <div key={collaborator.id} className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm">
              {collaborator.avatar}
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">{collaborator.name}</p>
              <p className="text-xs text-gray-600">
                Editing line {collaborator.cursor.line}
              </p>
            </div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          </div>
        ))}
        
        {collaborators.length === 0 && (
          <div className="text-center py-4">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-xl">👥</span>
            </div>
            <p className="text-sm text-gray-600">No one else is working on this exercise</p>
            <p className="text-xs text-gray-500 mt-1">Invite friends to collaborate!</p>
          </div>
        )}
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-center space-x-2">
          <span className="text-blue-600">💡</span>
          <p className="text-sm text-blue-800">
            <strong>Pro Tip:</strong> Share your solution and get feedback from other learners!
          </p>
        </div>
      </div>
    </div>
  );
}