import { useEffect, useMemo, useRef, useState } from "react";
import {
  CellContext,
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { DateRow, TableHeader, TableRow } from "@/components/ui/table-body-ui";
import { TLoginUserData } from "@/types/auth";
import ThreeDotsIcon from "@/icons/three-dots-icon";
import OpenEyeIcon from "@/icons/open-eye-icon";
import DeleteIcon from "@/icons/delete-icon";
import { useOnClickOutside } from "@/hooks/use-on-click-outside";
import { useModalComponentContext } from "@/contexts/modal-component-context";
import { useModalContext } from "@/contexts/modal-context";
import DisplayUserModal from "../modals/display-user-modal";

export default function UsersTable({
  tableData,
}: {
  tableData: TLoginUserData[];
}) {
  const [data, setData] = useState<TLoginUserData[]>([]);

  //   The cell is called using separate methods to show case the methods that cell info can be accessed

  const columns = useMemo<ColumnDef<TLoginUserData>[]>(
    () => [
      {
        id: "created_at",
        accessorKey: "created_at",
        header: () => <TableHeader title="Created" />,
        cell: (info: CellContext<TLoginUserData, unknown>) => {
          return <DateRow date={info.getValue() as string} />;
        },
      },

      {
        id: "full_name",
        accessorKey: "full_name",
        header: () => <TableHeader title="Full Name" />,
        cell: ({ row }) => {
          return <TableRow title={row.original.full_name ?? ""} />;
        },
      },

      {
        id: "email",
        accessorKey: "email",
        header: () => <TableHeader title="Email" />,
        cell: ({ row }) => {
          return <TableRow title={`${row.original.email}`} />;
        },
      },

      {
        id: "role",
        accessorKey: "role",
        header: () => <TableHeader title="Role/Group" />,
        cell: (info: CellContext<TLoginUserData, unknown>) => {
          return (
            <TableRow
              title={info.getValue() as string}
              className="capitalize"
            />
          );
        },
      },

      {
        id: "status",
        accessorKey: "status",
        header: () => <TableHeader title="Status" />,
        cell: ({ row }) => {
          return (
            <TableRow
              title={row.original.status ?? ""}
              className="capitalize"
            />
          );
        },
      },

      {
        id: "last_login",
        accessorKey: "last_login",
        header: () => <TableHeader title="Last Login" />,

        cell: ({ row }) => {
          return <DateRow date={row.original.last_login} />;
        },
      },

      {
        id: "table_action",
        accessorKey: "uuid",
        header: () => <TableHeader title="" />,
        cell: ({ row }) => {
          return <TableAction uuid={row.original.uuid} />;
        },
      },
    ],
    [data]
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  useEffect(() => {
    if (tableData) {
      setData(tableData);
    }
  }, [tableData]);

  return (
    <div className="w-full">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[400px]">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="bg-transparent">
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    colSpan={header.colSpan}
                    className="px-4 border-b-[1px] border-gray-200"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="px-4 border-b-[1px] border-gray-200"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TableAction({ uuid }: { uuid: string }) {
  const { setModalToggle } = useModalContext();
  const { setModal } = useModalComponentContext();
  const [showDrop, setShowDrop] = useState(false);

  const dropRef = useRef<HTMLDivElement | null>(null);

  useOnClickOutside(dropRef, () => setShowDrop(false));

  function handleView() {
    setModalToggle(true);
    setModal(<DisplayUserModal uuid={uuid} />);
  }

  return (
    <div
      ref={dropRef}
      className="w-full max-w-[104px] flex flex-col relative items-center"
    >
      <button
        onClick={() => setShowDrop((prev) => !prev)}
        className="w-[18px] h-[18px] flex flex-col items-center justify-center text-gray-600 hover:text-gray-950 cursor-pointer"
      >
        <ThreeDotsIcon />
      </button>

      {showDrop && (
        <div className="w-[134px] py-2 px-2.5 absolute right-0 top-[100%] flex flex-col gap-1 bg-white z-30 rounded-md shadow-lg">
          <button
            onClick={handleView}
            className="w-full py-2 text-xs font-medium text-gray-600 hover:text-gray-950 cursor-pointer flex items-center gap-2"
          >
            <div className="size-4">
              <OpenEyeIcon />
            </div>

            <p>View</p>
          </button>

          <button className="w-full py-2 text-xs font-medium text-red-400 hover:text-red-700 cursor-pointer flex items-center gap-2">
            <div className="size-4">
              <DeleteIcon />
            </div>

            <p>Delete User</p>
          </button>
        </div>
      )}
    </div>
  );
}
