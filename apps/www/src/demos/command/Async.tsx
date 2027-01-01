"use client";

import { useEffect, useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
  CommandStatus,
} from "@/components/ui/command";
import { useDebouncedCallback } from "@/hooks/use-debounced-callback";

const issues = ["Login loop", "Dark mode flash", "Slow search", "Broken link"];

export function CommandAsyncDemo() {
  const [found, setFound] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  // Stands in for a request to your server.
  const load = useDebouncedCallback((query: string) => {
    setFound(
      issues.filter((title) =>
        title.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    );
    setLoading(false);
  }, 500);
  const search = (query: string) => {
    setLoading(true);
    load(query);
  };
  useEffect(() => load(""), [load]);

  return (
    <Command
      filter={false}
      className="max-w-sm"
      status={loading ? "loading" : "idle"}
      onQueryChange={search}
    >
      <CommandInput aria-label="Search issues" placeholder="Search issues" />
      <CommandStatus>
        {found.length} {found.length === 1 ? "issue" : "issues"}
      </CommandStatus>
      <CommandEmpty>No issue found.</CommandEmpty>
      <CommandList>
        {found.map((title) => (
          <CommandItem key={title} value={title}>
            <CommandItemText>{title}</CommandItemText>
          </CommandItem>
        ))}
      </CommandList>
    </Command>
  );
}
