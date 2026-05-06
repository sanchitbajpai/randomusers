import { useEffect, useState } from "react";
import { fetchUsers } from "./services/api";
import UserCard from "./components/UserCard";
import SkeletonCard from "./components/SkeletonCard";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    loadUsers();
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(favs);
    const dm = localStorage.getItem("darkMode") === "true";
    setDarkMode(dm);
    document.documentElement.classList.toggle("dark", dm);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  async function loadUsers() {
    try {
      const data = await fetchUsers();
      setUsers(data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  }

  const toggleFavorite = (user) => {
    const isFav = favorites.some(fav => fav.email === user.email);
    let newFavs;
    if (isFav) {
      newFavs = favorites.filter(fav => fav.email !== user.email);
    } else {
      newFavs = [...favorites, user];
    }
    setFavorites(newFavs);
    localStorage.setItem("favorites", JSON.stringify(newFavs));
  };

  const filteredUsers = users.filter(user =>
    `${user.name.first} ${user.name.last}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen p-4 text-black dark:text-white">

      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">
          👤 Users
        </h1>
        <div className="flex gap-2">
          <button
            className="bg-yellow-500 text-white px-4 py-2 rounded"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
          <button
            className="bg-green-500 text-white px-4 py-2 rounded"
            onClick={() => {
              setLoading(true);
              loadUsers();
            }}
          >
            🔄 Reload
          </button>
        </div>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search users..."
        className="border p-2 rounded w-full mb-4 bg-white dark:bg-gray-800 text-black dark:text-white border-gray-300 dark:border-gray-600"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Loader */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      )}

      {/* Grid */}
      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredUsers.map((user, index) => (
            <UserCard key={index} user={user} onClick={setSelectedUser} />
          ))}
        </div>
      )}

      {/* Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center" onClick={() => setSelectedUser(null)}>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg max-w-md w-full mx-4 text-black dark:text-white" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedUser.picture.large}
              alt="user"
              className="w-32 h-32 rounded-full mx-auto mb-4"
            />
            <h2 className="text-center text-xl font-bold">
              {selectedUser.name.first} {selectedUser.name.last}
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400">{selectedUser.email}</p>
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              {selectedUser.location.street.number} {selectedUser.location.street.name}, {selectedUser.location.city}, {selectedUser.location.state}, {selectedUser.location.country}
            </p>
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">Phone: {selectedUser.phone}</p>
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">Age: {selectedUser.dob.age}</p>
            <div className="flex justify-between mt-4">
              <button
                className={`px-4 py-2 rounded ${favorites.some(fav => fav.email === selectedUser.email) ? 'bg-red-500 text-white' : 'bg-gray-300 dark:bg-gray-600 text-black dark:text-white'}`}
                onClick={() => toggleFavorite(selectedUser)}
              >
                {favorites.some(fav => fav.email === selectedUser.email) ? '❤️ Favorited' : '🤍 Favorite'}
              </button>
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded"
                onClick={() => setSelectedUser(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
