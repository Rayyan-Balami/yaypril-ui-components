import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>
          <h2>Team plan</h2>
        </CardTitle>
        <CardDescription>Billed every month.</CardDescription>
        <CardAction>
          <Badge variant="secondary">Current</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>Five seats, unlimited projects.</CardContent>
      <CardFooter>
        <Button size="sm">Upgrade</Button>
        <Button size="sm" variant="outline">
          Compare plans
        </Button>
      </CardFooter>
    </Card>
  );
}
