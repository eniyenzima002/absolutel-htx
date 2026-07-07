"use client";

type Subscriber = {
  _id: string;
  email: string;
  createdAt: string;
};

export function ManageSubscribers({
  subscribers,
}: {
  subscribers: Subscriber[];
}) {
  function downloadCSV() {
    const rows = [
      ["Email", "Joined At"],
      ...subscribers.map((subscriber) => [
        subscriber.email,
        new Date(subscriber.createdAt).toLocaleString(),
      ]),
    ];

    const csv = rows.map((row) => row.join(",")).join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "absolutely-htx-email-list.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-md">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-amber-200">
            Email List
          </h2>
          <p className="mt-2 text-sm text-white/40">
            People who joined from the homepage email join list input.
          </p>
        </div>

        <button
          onClick={downloadCSV}
          disabled={subscribers.length === 0}
          className="rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-black disabled:opacity-50"
        >
          Export CSV
        </button>
      </div>

      {subscribers.length === 0 ? (
        <p className="text-white/40">No subscribers yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] text-left text-sm">
            <thead className="border-b border-white/10 text-white/50">
              <tr>
                <th className="py-3 pr-4">Email</th>
                <th className="py-3 pr-4">Joined</th>
              </tr>
            </thead>

            <tbody>
              {subscribers.map((subscriber) => (
                <tr
                  key={subscriber._id}
                  className="border-b border-white/5 text-white/80"
                >
                  <td className="py-3 pr-4">{subscriber.email}</td>
                  <td className="py-3 pr-4">
                    {new Date(subscriber.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}


