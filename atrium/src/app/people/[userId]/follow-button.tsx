'use client';

import { useState } from 'react';

interface FollowButtonProps {
  userId: string;
  initialIsFollowing?: boolean;
}

export function FollowButton({ userId, initialIsFollowing = false }: FollowButtonProps) {
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
  const [isLoading, setIsLoading] = useState(false);

  const handleFollow = async () => {
    setIsLoading(true);
    
    try {
      // Add your follow/unfollow API call here
      // Example:
      // const response = await fetch(`/api/users/${userId}/follow`, {
      //   method: isFollowing ? 'DELETE' : 'POST',
      // });
      
      // For now, just toggle the state
      setIsFollowing(!isFollowing);
      console.log(`${isFollowing ? 'Unfollowing' : 'Following'} user ${userId}`);
    } catch (error) {
      console.error('Failed to toggle follow:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleFollow}
      disabled={isLoading}
      className={`px-8 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
        isFollowing
          ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          : 'bg-blue-500 text-white hover:bg-blue-600'
      }`}
    >
      {isLoading ? 'Loading...' : isFollowing ? 'Unfollow' : 'Follow'}
    </button>
  );
}