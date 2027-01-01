import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function CardSmallDemo() {
  return (
    <Card size="sm" className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Storage</CardTitle>
        <CardDescription>Resets on the first of the month.</CardDescription>
      </CardHeader>
      <CardContent>12 of 50 GB used.</CardContent>
    </Card>
  );
}
