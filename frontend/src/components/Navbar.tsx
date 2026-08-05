import { Bell, Bookmark, Newspaper, Search, User } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <Newspaper className="text-blue-600" size={28} />
          <h1 className="text-xl font-bold">
            AI News Reader
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button>Home</button>
          <button>Categories</button>
          <button>Bookmarks</button>
        </div>

        <div className="flex items-center gap-4">
          <Search size={20} />
          <Bell size={20} />
          <Bookmark size={20} />
          <User size={20} />
        </div>
      </div>
    </header>
  );
}