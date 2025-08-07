import type { Table } from "@tanstack/react-table";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";

interface DataTablePaginationProps<TData> {
  table: Table<TData>;
}

export function TablePagination<TData>({ table }: DataTablePaginationProps<TData>) {
  return (
    <>
      <div className="flex items-center space-x-2">
        <label htmlFor="current-page" className="text-sm font-medium">
          Total page
        </label>
        <span id="current-page">{table.getPageCount()}</span>
      </div>
      <div className="flex items-center space-x-2">
        <label htmlFor="current-page" className="text-sm font-medium">
          Current page
        </label>
        <span id="current-page">{table.getState().pagination.pageIndex + 1}</span>
      </div>
      <div className="flex items-center space-x-2">
        <label htmlFor="rows-per-page" className="text-sm font-medium">
          Rows per page
        </label>
        <Select
          value={`${table.getState().pagination.pageSize}`}
          onValueChange={(value) => {
            table.setPageSize(Number(value));
          }}
        >
          <Select.Trigger className="h-8 w-[70px]">
            <Select.Value placeholder={table.getState().pagination.pageSize} />
          </Select.Trigger>
          <Select.Content side="top">
            {[10, 20, 30, 40, 50].map((pageSize) => (
              <Select.Item key={pageSize} value={`${pageSize}`}>
                {pageSize}
              </Select.Item>
            ))}
          </Select.Content>
        </Select>
      </div>
      <div className="flex items-center flex-col justify-center px-2">
        <div className="flex items-center space-x-6 lg:space-x-8">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
            >
              <span className="sr-only">Go to first page</span>
              <ChevronsLeft />
            </Button>
            <Button variant="outline" className="h-8 w-8 p-0" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
              <span className="sr-only">Go to previous page</span>
              <ChevronLeft />
            </Button>
            <Button variant="outline" className="h-8 w-8 p-0" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
              <span className="sr-only">Go to next page</span>
              <ChevronRight />
            </Button>
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
            >
              <span className="sr-only">Go to last page</span>
              <ChevronsRight />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
