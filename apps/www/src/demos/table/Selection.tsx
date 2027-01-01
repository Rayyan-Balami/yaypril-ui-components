"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const members = [
  ["Ada Lovelace", "Owner"],
  ["Grace Hopper", "Editor"],
  ["Alan Turing", "Viewer"],
];

export function TableSelectionDemo() {
  const [selected, setSelected] = useState(["Ada Lovelace"]);

  return (
    <div className="w-full max-w-sm">
      <Table aria-label="Team members">
        <TableHeader>
          <TableRow>
            <TableHead>
              <span className="sr-only">Selected</span>
            </TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map(([name, role]) => (
            <TableRow
              key={name}
              data-selected={selected.includes(name) ? "" : undefined}
            >
              <TableCell className="w-8">
                <Checkbox
                  aria-label={`Select ${name}`}
                  checked={selected.includes(name)}
                  onCheckedChange={(checked) =>
                    setSelected((names) =>
                      checked
                        ? [...names, name]
                        : names.filter((each) => each !== name),
                    )
                  }
                />
              </TableCell>
              <TableCell>{name}</TableCell>
              <TableCell>{role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
