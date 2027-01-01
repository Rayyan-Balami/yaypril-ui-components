import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function TableFooterDemo() {
  return (
    <div className="w-full max-w-sm">
      <Table aria-label="Order total">
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            <TableHead className="text-end">Price</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Keyboard</TableCell>
            <TableCell className="text-end tabular-nums">$120.00</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Mouse</TableCell>
            <TableCell className="text-end tabular-nums">$60.00</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
            <TableCell className="text-end tabular-nums">$180.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}
