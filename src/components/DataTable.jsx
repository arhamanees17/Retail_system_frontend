export default function DataTable({ columns, data }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-600">
            {columns.map(col => (
              <th key={col.key} className="px-3 py-2 border-b">{col.title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx} className="odd:bg-slate-50">
              {columns.map(col => (
                <td key={col.key} className="px-3 py-2 border-b">
                  {col.render ? col.render(row[col.key], row, idx) : row[col.key]}
                </td>
              ))}
          </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
