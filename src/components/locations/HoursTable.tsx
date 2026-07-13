interface HoursEntry {
  day: string;
  openTime?: string;
  closeTime?: string;
  isClosed?: boolean;
}

interface HoursTableProps {
  hours?: HoursEntry[];
}

const dayOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function formatHours(entry: HoursEntry) {
  if (entry.isClosed) {
    return "Closed";
  }

  if (!entry.openTime && !entry.closeTime) {
    return "Hours not listed";
  }

  return `${entry.openTime || "--"} – ${entry.closeTime || "--"}`;
}

export function HoursTable({ hours }: HoursTableProps) {
  const sortedHours = (hours || []).slice().sort((a, b) => {
    return dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day);
  });

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-white">
          <tr>
            <th className="px-4 py-3 text-left font-semibold text-slate-900">Day</th>
            <th className="px-4 py-3 text-left font-semibold text-slate-900">Hours</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">
          {sortedHours.map((entry) => (
            <tr key={entry.day}>
              <td className="px-4 py-3 font-medium text-slate-800">{entry.day}</td>
              <td className="px-4 py-3 text-slate-600">{formatHours(entry)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
