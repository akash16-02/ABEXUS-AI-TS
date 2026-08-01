const activities = [
  {
    user: "Rahul",
    action: "Generated AI Report",
    time: "2 min ago",
  },
  {
    user: "Priya",
    action: "Updated Analytics",
    time: "10 min ago",
  },
  {
    user: "Arun",
    action: "Uploaded Dataset",
    time: "30 min ago",
  },
];


export default function RecentActivity() {
  return (
    <div
      className="
        mt-10
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-8
      "
    >

      <h2 className="mb-6 text-2xl font-bold text-white">
        📋 Recent Activity
      </h2>


      <div className="overflow-x-auto">

        <table className="w-full text-left text-gray-300">

          <thead>
            <tr className="border-b border-white/10">
              <th className="pb-4">
                User
              </th>

              <th className="pb-4">
                Action
              </th>

              <th className="pb-4">
                Time
              </th>
            </tr>
          </thead>


          <tbody>

            {activities.map((item) => (
              <tr
                key={item.user}
                className="border-b border-white/5"
              >

                <td className="py-4">
                  {item.user}
                </td>

                <td>
                  {item.action}
                </td>

                <td>
                  {item.time}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}