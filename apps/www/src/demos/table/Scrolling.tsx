import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const months = ["January", "February", "March", "April", "May", "June"];
const regions = ["Europe", "Americas", "Asia"];

export function TableScrollingDemo() {
  return (
    <div className="w-full max-w-sm">
      <Table
        aria-label="Sales by region and month"
        className="whitespace-nowrap"
      >
        <TableHeader>
          <TableRow>
            <TableHead>Region</TableHead>
            {months.map((month) => (
              <TableHead key={month} className="text-end">
                {month}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {regions.map((region, row) => (
            <TableRow key={region}>
              <TableCell>{region}</TableCell>
              {months.map((month, column) => (
                <TableCell key={month} className="text-end tabular-nums">
                  ${(row + 2) * 1000 + column * 250}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
