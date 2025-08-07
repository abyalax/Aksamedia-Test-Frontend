import { DataTable } from "@/components/fragments/table/data-table";
import { useColumns } from "./_hooks/use-columns";
import { useGetsEmployee } from "./_hooks/use-gets-employe";
import { useQueryParams } from "@/hooks/use-query-params";
import type { TEmployeeParams } from "@/api/employee/api";
import type { IEmployee } from "@/api/employee/type";

export default function EmployeePage() {
  const columns = useColumns();
  const [query] = useQueryParams<TEmployeeParams>();
  const { data } = useGetsEmployee(query);
  console.log("data: ", data);

  const paginatedData = {
    data: data?.data?.employees,
    meta: data?.pagination,
  };
  console.log("paginatedData: ", paginatedData);
  return (
    <div className="w-full flex justify-center items-center px-8">
      <DataTable<IEmployee>
        columns={columns}
        data={paginatedData}
      />
    </div>
  );
}
