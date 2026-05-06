export default function UserCard({ user, onClick }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 hover:shadow-lg transition cursor-pointer" onClick={() => onClick(user)}>

      <img
        src={user.picture.large}
        alt="user"
        className="w-20 h-20 rounded-full mx-auto"
      />

      <h2 className="text-center font-semibold mt-2 text-black dark:text-white">
        {user.name.first} {user.name.last}
      </h2>

      <p className="text-center text-sm text-gray-500 dark:text-gray-400">
        {user.email}
      </p>

      <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-1">
        {user.location.city}, {user.location.country}
      </p>

    </div>
  );
}