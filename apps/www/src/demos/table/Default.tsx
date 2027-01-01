import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const invoices = [
  ["INV-001", "Paid", "secondary", "$250.00"],
  ["INV-002", "Overdue", "destructive", "$150.00"],
  ["INV-003", "Draft", "outline", "$350.00"],
] as const;

export function TableDemo() {
  return (
    <div className="w-full max-w-md">
      <Table>
        <TableCaption>Recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map(([id, status, variant, amount]) => (
            <TableRow key={id}>
              <TableCell>{id}</TableCell>
              <TableCell>
                <Badge variant={variant}>{status}</Badge>
              </TableCell>
              <TableCell className="text-end tabular-nums">{amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
