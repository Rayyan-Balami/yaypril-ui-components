"use client";

import { useState } from "react";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectStatus,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const reviewers = [
  { value: "ada", label: "Ada Lovelace" },
  { value: "grace", label: "Grace Hopper" },
  { value: "alan", label: "Alan Turing" },
];

export function SelectAsyncDemo() {
  const [people, setPeople] = useState<typeof reviewers>();
  const [loading, setLoading] = useState(false);

  const load = () => {
    if (loading || people) return;
    setLoading(true);
    // Stands in for a request to your server.
    setTimeout(() => {
      setPeople(reviewers);
      setLoading(false);
    }, 1000);
  };

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Reviewer</FieldLabel>
      <Select
        placeholder="Choose a reviewer"
        filter={false}
        status={loading ? "loading" : "idle"}
        onOpenChange={load}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectStatus />
          <SelectList>
            {people?.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectList>
        </SelectContent>
      </Select>
    </Field>
  );
}
