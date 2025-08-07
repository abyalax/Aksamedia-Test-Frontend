import type { IEmployee } from "@/api/employee/type";
import { createColumnHelper } from "@tanstack/react-table";
import { useMemo } from "react";
import { FaPencilAlt, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useDeleteEmployee } from "./use-delete-employe";

const columnHelper = createColumnHelper<IEmployee>();
export type TProductColumn = keyof IEmployee | 'select';

export const useColumns = () => {
  const { mutate: mutateDelete } = useDeleteEmployee();

  return useMemo(
    () => [
      columnHelper.accessor('name', {
        id: 'name',
        header: 'Name',
      }),
      columnHelper.accessor('phone', {
        id: 'phone',
        header: 'Phone',
      }),
      columnHelper.accessor('division.name', {
        id: 'division',
        header: 'Division',
      }),
      columnHelper.accessor('position', {
        id: 'position',
        header: 'Position',
      }),
      columnHelper.display({
        id: 'action',
        header: 'Action',
        cell: (info) => {
          return (
            <div className="flex gap-2 w-fit">
              <Link to={`/employee/edit/${info.row.original.id}`} onClick={(e) => e.stopPropagation()}>
                <FaPencilAlt />
              </Link>
              <FaTrash
                color={'red'}
                onClick={(e) => {
                  e.stopPropagation();
                  mutateDelete({ id: info.row.original.id });
                }}
              />
            </div>
          );
        },
      }),
    ],
    [mutateDelete]
  );
};
