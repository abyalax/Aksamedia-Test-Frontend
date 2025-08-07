import { flexRender, getCoreRowModel, getFilteredRowModel, getSortedRowModel, useReactTable } from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";

import type { ColumnDef, PaginationState, Row, Updater } from "@tanstack/react-table";

import { useEffect, useRef, useState } from "react";
import { FaArrowDown, FaArrowUp, FaPlus } from "react-icons/fa";
import { useDebouncedCallback } from "use-debounce";
import { Table } from "./table";
import type { MetaResponse } from "@/common/types/meta";
import { useQueryParams } from "@/hooks/use-query-params";
import { useNavigate } from "react-router-dom";
import { TablePagination } from "./pagination";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export type TableProps<T> = {
  debounceSearch?: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<T, any>[];
  virtualizeAt?: number;
  data?: {
    data?: T[];
    meta?: MetaResponse;
  };
};

export const DataTable = <T,>({ debounceSearch = 500, virtualizeAt = 1000, ...props }: TableProps<T>) => {
  const [globalFilter, setGlobalFilter] = useState<string | undefined>("");

  const parentRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const [search, setSearch] = useQueryParams<{
    search?: string;
    page?: number;
    per_page?: number;
  }>();

  const pageIndex = (search.page ?? 1) - 1;
  const pageSize = search.per_page ?? 10;

  const serverSearch = useDebouncedCallback((value: string) => {
    setSearch({
      ...search,
      search: value,
    });
  }, debounceSearch);

  const onPaginationChange = (updater: Updater<PaginationState>) => {
    const next = typeof updater === "function" ? updater({ pageIndex, pageSize }) : updater;
    setSearch({
      ...search,
      page: next.pageIndex + 1,
      per_page: next.pageSize,
    });
  };

  const table = useReactTable<T>({
    data: props.data?.data || [],
    columns: props.columns,
    debugTable: true,
    enableGlobalFilter: true,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onGlobalFilterChange: serverSearch,
    manualPagination: true,
    pageCount: props.data?.meta?.total_pages,
    onPaginationChange: onPaginationChange,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 10,
      },
    },
    state: {
      pagination: {
        pageIndex,
        pageSize,
      },
      globalFilter: search.search,
    },
  });

  useEffect(() => {
    table.setGlobalFilter(globalFilter);
  }, [globalFilter, table]);

  useEffect(() => {
    if (search.search !== undefined) setGlobalFilter(search.search);
  }, [search.search]);

  const virtualizer = useVirtualizer({
    count: table.getRowModel().rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 34,
    overscan: 20,
  });

  return (
    <div className="lg:w-[80vw] md:w-[80vw] w-fit border rounded-md p-2 relative overflow-x-auto">
      <div className="flex justify-between">
        <Input className="w-[300px] mt-4 mb-4 " placeholder="search..." value={globalFilter} onChange={(e) => setGlobalFilter(e.target.value)} />
        <Button className="mt-4 mb-4" variant={"outline"} onClick={() => navigate("/employees/create")}>
          Create New
          <FaPlus size={20} />
        </Button>
      </div>
      <div
        className="min-w-[700px]"
        ref={table.getRowModel().rows.length > virtualizeAt ? parentRef : undefined}
        style={{ height: "63vh", overflowY: "auto", width: "100%", padding: 10, borderRadius: 10 }}
      >
        <Table>
          <Table.Header>
            {table.getHeaderGroups().map((headerGroup) => (
              <Table.Row key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <Table.Head key={header.id} colSpan={header.colSpan}>
                    <div className="flex justify-center gap-2 items-center" onClick={header.column.getToggleSortingHandler()}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                      {{
                        asc: <FaArrowUp style={{ margin: "0 5px" }} />,
                        desc: <FaArrowDown style={{ margin: "0 5px" }} />,
                      }[header.column.getIsSorted() as string] ?? null}
                    </div>
                  </Table.Head>
                ))}
              </Table.Row>
            ))}
          </Table.Header>
          <Table.Body>
            {table.getRowModel().rows.length > virtualizeAt
              ? virtualizer.getVirtualItems().map((virtualRow, index) => {
                  const rows = table.getRowModel().rows;
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  const row: Row<any> = rows[virtualRow.index];
                  console.log("virtualizer active");

                  return (
                    <Table.Row
                      onClick={() => navigate(`/employees/${row.original.id}`)}
                      key={row.id}
                      style={{
                        height: `${virtualRow.size}px`,
                        transform: `translateY(${virtualRow.start - index * virtualRow.size}px)`,
                      }}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <Table.Cell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</Table.Cell>
                      ))}
                    </Table.Row>
                  );
                })
              : /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
                table.getRowModel().rows.map((row: Row<any>) => (
                  <Table.Row onClick={() => navigate(`/employees/${row.original.id}`)} style={{ cursor: "pointer" }} key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <Table.Cell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</Table.Cell>
                    ))}
                  </Table.Row>
                ))}
          </Table.Body>
          <Table.Caption>{table.getRowModel().rows.length} Rows Found</Table.Caption>
        </Table>
      </div>
      <TablePagination table={table} />
    </div>
  );
};
