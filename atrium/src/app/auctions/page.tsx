import { database } from "@/db/database";
import { items } from "@/db/schema";
import { auth } from "@/auth";
import { ItemCard } from "@/app/item-card";
import { eq } from "drizzle-orm";
import { EmptyState } from "./empty-state";

export default async function ProfilePage() {
  const session = await auth();
  if (!session) {
    throw new Error("Not authenticated");
  }
  if (!session.user || !session.user.id) {
    throw new Error("No user found");
  }

  const allItems = await database
    .select()
    .from(items)
    .where(eq(items.userId, session.user.id));

  const hasItems = allItems.length > 0;

  return (
    <main className="container mx-auto py-12 px-4">
      {/* Profile Header */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4">
          {session.user.name || "User"}
        </h1>
        <p className="text-gray-600 mb-8">{session.user.email}</p>

        {/* Stats */}
        <div className="flex justify-center gap-8 mb-8">
          <div className="text-center">
            <div className="text-2xl font-bold">{allItems.length}</div>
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
            My Auctions ({allItems.length})
          </button>
          <button className="px-6 py-3 font-medium text-gray-600 hover:text-gray-800">
            Following (0)
          </button>
          <button className="px-6 py-3 font-medium text-gray-600 hover:text-gray-800">
            Followers (0)
          </button>
          <button className="px-6 py-3 font-medium text-gray-600 hover:text-gray-800">
            Pending Payments (0)
          </button>
        </div>
      </div>

      {/* Content */}
      <div>
        <h2 className="text-2xl font-bold mb-6">My Items for Sale</h2>
        
        {hasItems ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {allItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="flex justify-center items-center py-20">
            <EmptyState />
          </div>
        )}
      </div>
    </main>
  );
}