export const RenderSection = ({ section }: any) => {
  switch (section.type) {
    case "text":
      return (
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">{section.title}</h2>
          <p>{section.content}</p>
        </div>
      );

    case "image":
      return (
        <img
          src={section.src}
          alt={section.alt}
          className="rounded-xl my-6 border"
        />
      );

    case "table":
      return (
        <div className="my-6 overflow-x-auto">
          <table className="w-full text-sm border">
            <thead>
              <tr>
                {section.columns.map((col: any) => (
                  <th key={col} className="p-2 border">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row: any, i: any) => (
                <tr key={i}>
                  {row.map((cell: any, j: any) => (
                    <td key={j} className="p-2 border">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "code":
      return (
        <pre className="bg-muted p-4 rounded-lg my-6">
          <code>{section.content}</code>
        </pre>
      );

    case "exercise":
      return (
        <div className="p-4 border rounded-lg my-6 bg-accent/10">
          <strong>Ejercicio:</strong> {section.question}
        </div>
      );
  }
};
