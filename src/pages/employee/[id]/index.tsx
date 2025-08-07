import { useParams } from "react-router-dom";
import { useGetEmployee } from "../_hooks/use-get-employe";

export default function EmployeeDetailPage() {
  const params = useParams<{ id: string }>();
  const { data } = useGetEmployee({ id: params.id ?? "" });
  console.log(data);
  if (!data) {
    return (
      <div className="p-6">
        <p>No data found.</p>
      </div>
    );
  }
  return (
    <div className="max-w-md mx-auto p-6 border rounded-md">
      <h1 className="text-2xl font-semibold mb-4">Employee Detail</h1>
      <div className="flex flex-col items-center mb-4">
        {data.employee.image ? (
          <img src={data.employee.image} alt={data.employee.name} className="w-24 h-24 rounded-full object-cover mb-2" />
        ) : (
          <div className="w-24 h-24 bg-gray-300 rounded-full mb-2"/>
        )}
        <h2 className="text-lg font-medium">{data.employee.name}</h2>
        <p className="text-gray-600">{data.employee.phone}</p>
      </div>
      <div className="space-y-2">
        <div>
          <span className="text-sm font-medium text-gray-700">Division:</span>
          <p>{data.employee.division?.name}</p>
        </div>
        <div>
          <span className="text-sm font-medium text-gray-700">Position:</span>
          <p>{data.employee.position}</p>
        </div>
      </div>
    </div>
  );
}
