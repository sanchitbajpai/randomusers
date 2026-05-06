export default function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 animate-pulse">
      <div className="w-20 h-20 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mt-2 mx-auto w-3/4"></div>
      <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded mt-1 mx-auto w-1/2"></div>
      <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded mt-1 mx-auto w-2/3"></div>
    </div>
  );
}