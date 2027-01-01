import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Image } from "@/components/ui/image";

export function CardWithImageDemo() {
  return (
    <Card className="w-full max-w-sm">
      <Image
        src="/lightbox/five.avif"
        alt="Village street lined with flowering vines"
        className="aspect-video w-full object-cover"
      />
      <CardHeader>
        <CardTitle>
          <h3>Old town walk</h3>
        </CardTitle>
        <CardDescription>A street of brick houses and flowers.</CardDescription>
      </CardHeader>
      <CardFooter>
        <Button size="sm" variant="outline">
          View photos
        </Button>
      </CardFooter>
    </Card>
  );
}
