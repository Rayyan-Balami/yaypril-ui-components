"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function CardFormDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>
          <h3>Create project</h3>
        </CardTitle>
        <CardDescription>You can rename it later.</CardDescription>
      </CardHeader>
      <form className="contents" onSubmit={(event) => event.preventDefault()}>
        <CardContent>
          <Field>
            <FieldLabel>Project name</FieldLabel>
            <Input name="project" placeholder="Website" />
          </Field>
        </CardContent>
        <CardFooter className="justify-end">
          <Button type="reset" variant="ghost" size="sm">
            Clear
          </Button>
          <Button type="submit" size="sm">
            Create
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
