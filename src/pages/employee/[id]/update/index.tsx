import type { IEmployee } from "@/api/employee/type";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useGetsDivision } from "@/pages/divisions/_hooks/use-gets-division";
import { useState, type FormEvent } from "react";
import { useUpdateEmployee } from "../../_hooks/use-update-employe";

export default function EmployeeUpdatePage() {
  const { data } = useGetsDivision();
  const { mutate } = useUpdateEmployee();
  const divisions = data?.data?.divisions;
  const [employee, setEmployee] = useState<IEmployee>({
    division: { id: "", name: "" },
    id: "",
    image: "",
    name: "",
    phone: "",
    position: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutate(employee);
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-6">Create Employee</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name" className="text-sm">
            Name
          </label>
          <Input placeholder="Name" id="name" className="w-full" />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm">
            Phone
          </label>
          <Input placeholder="Phone" id="phone" className="w-full" />
        </div>
        <div>
          <label htmlFor="image" className="text-sm">
            Image Profile
          </label>
          <Input placeholder="Image" id="image" name="image" type="file" className="w-full" />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="division" className="text-sm">
            Division
          </label>
          <Select
            value={employee.division.id}
            onValueChange={(value) => {
              setEmployee({ ...employee, division: { id: value, name: "" } });
            }}
          >
            <Select.Trigger className="h-10 w-full">
              <Select.Value placeholder={"Select division"} />
            </Select.Trigger>

            <Select.Content side="top">
              {divisions?.map((e) => (
                <Select.Item key={e.id} value={`${e.id}`}>
                  {e.name}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="position" className="text-sm">
            Position
          </label>
          <Select
            value={employee.position}
            onValueChange={(value) => {
              setEmployee({ ...employee, position: value });
            }}
          >
            <Select.Trigger className="h-10 w-full">
              <Select.Value placeholder={"Select Position"} />
            </Select.Trigger>

            <Select.Content side="top">
              {["Senior", "Junior", "Middle", "Internship", "Trainee"].map((e) => (
                <Select.Item key={e} value={e}>
                  {e}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        </div>
        <Button type="submit">Update Employee</Button>
      </form>
    </div>
  );
}
