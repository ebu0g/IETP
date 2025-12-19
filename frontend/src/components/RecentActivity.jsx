// RecentActivity.jsx
export default function RecentActivity({ activities }) {
  return (
    <div className="flex-1 min-w-[250px] bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-3">Recent Activity</h2>
      <ul className="list-disc list-inside text-gray-700">
        {activities.map((act, idx) => (
          <li key={idx}>{act}</li>
        ))}
      </ul>
    </div>
  );
}
