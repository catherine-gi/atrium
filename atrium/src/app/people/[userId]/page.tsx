import { database } from "@/db/database";
import { items, users } from "@/db/schema";
import { auth } from "@/auth";
import { ItemCard } from "@/app/item-card";
import { eq } from "drizzle-orm";
//import { EmptyState } from "./empty-state";
import { notFound } from "next/navigation";
import { FollowButton } from "./follow-button"; // Import the client component
import { Button } from "@/components/ui/button";

interface PublicProfilePageProps {
  params: {
    userId: string;
  };
}

export default async function PublicProfilePage({ params }: PublicProfilePageProps) {
  const session = await auth();
  if (!session) {
    throw new Error("Not authenticated");
  }
  if (!session.user || !session.user.id) {
    throw new Error("No user found");
  }

  const { userId } = params;

  // Get the profile user's data
  const profileUser = await database
    .select()
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  if (!profileUser.length) {
    notFound();
  }

  const user = profileUser[0];

  // Get user's items
  const userItems = await database
    .select()
    .from(items)
    .where(eq(items.userId, userId));

  const hasItems = userItems.length > 0;
  const isOwnProfile = session.user.id === userId;

  return (
    <main className="container mx-auto py-12 px-4">
      {/* Profile Header */}
      <div className="mb-12 text-center">
        {/* User Avatar */}
        <div className="w-24 h-24 bg-blue-300 rounded-full mx-auto mb-4 flex items-center justify-center">
          <span className="text-white font-bold text-2xl">
            {user.name?.charAt(0)?.toUpperCase() || "?"}
          </span>
        </div>

        <h1 className="text-4xl font-extrabold mb-4">
          {user.name || "Unknown User"}
        </h1>
        <p className="text-gray-600 mb-8">{user.email}</p>

        {/* Follow + Message Buttons */}
        {!isOwnProfile && (
          <div className="mb-8 flex justify-center gap-4">
            <FollowButton userId={userId} />
            <Button className="w-32 py-7">Message</Button>
          </div>
        )}

        {/* Stats */}
        <div className="flex justify-center gap-8 mb-8">
          <div className="text-center">
            <div className="text-2xl font-bold">{userItems.length}</div>
            <div className="text-gray-600">Items</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">0</div>
            <div className="text-gray-600">Followers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">0</div>
            <div className="text-gray-600">Following</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mb-8">
        <div className="flex justify-center border-b">
          <button className="px-6 py-3 border-b-2 border-blue-500 font-medium text-blue-600">
            Auctions ({userItems.length})
          </button>
          <button className="px-6 py-3 font-medium text-gray-600 hover:text-gray-800">
            Following (0)
          </button>
          <button className="px-6 py-3 font-medium text-gray-600 hover:text-gray-800">
            Followers (0)
          </button>
        </div>
      </div>

      {/* Content */}
      <div>
        <h2 className="text-2xl font-bold mb-6">
          {isOwnProfile ? "My Items for Sale" : `${user.name}'s Items for Sale`}
        </h2>
        
        {hasItems ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {userItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="flex justify-center items-center py-20">
            Empty state
          </div>
        )}
      </div>
    </main>
  );
}
