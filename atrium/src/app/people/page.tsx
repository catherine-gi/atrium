import { database } from "@/db/database";
import { users } from "@/db/schema";
import { auth } from "@/auth";
import { ne } from "drizzle-orm";
import Link from "next/link";

export default async function UsersPage() {
  const session = await auth();
  if (!session) {
    throw new Error("Not authenticated");
  }
  if (!session.user || !session.user.id) {
    throw new Error("No user found");
  }

  // Get all users except current user
  const allUsers = await database
    .select()
    .from(users)
    .where(ne(users.id, session.user.id));

  return (
    <main className="container mx-auto py-12 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold mb-6 text-center">
          Discover Users
        </h1>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search users..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {allUsers.map((user) => (
          <Link 
            key={user.id} 
            href={`/people/${user.id}`}
            className="block hover:transform hover:scale-105 transition-all duration-200"
          >
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              {/* User Avatar Placeholder */}
              <div className="w-16 h-16 bg-blue-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-semibold text-lg">
                  {user.name?.charAt(0)?.toUpperCase() || "?"}
                </span>
              </div>

              {/* User Info */}
              <div className="text-center">
                <h3 className="font-semibold text-gray-900 mb-1">
                  {user.name || "Unknown User"}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {user.email}
                </p>

                {/* Mock Stats */}
                <div className="flex justify-center gap-4 text-sm">
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">0</div>
                    <div className="text-gray-500">Items</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">0</div>
                    <div className="text-gray-500">Followers</div>
                  </div>
                </div>
              </div>

              {/* Quick Follow Button */}
              <div className="mt-4">
                <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                  Follow
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {allUsers.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500">
            <div className="text-4xl mb-4">👥</div>
            <p>No other users found</p>
          </div>
        </div>
      )}
    </main>
  );
}
