"use client";

import { useEffect, useState } from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxStatus,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";
import { useDebouncedCallback } from "@/hooks/use-debounced-callback";

const movies = ["Alien", "Arrival", "Casablanca", "Gladiator", "Inception"];

export function ComboboxAsyncDemo() {
  const [found, setFound] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  // Stands in for a request to your server.
  const load = useDebouncedCallback((query: string) => {
    setFound(
      movies.filter((title) =>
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
    <Field className="w-full max-w-xs">
      <FieldLabel>Movie</FieldLabel>
      <Combobox
        filter={false}
        status={loading ? "loading" : "idle"}
        onQueryChange={(query, { reason }) => {
          // Choosing an item also changes the text: only typing searches.
          if (reason === "input-change") search(query);
        }}
      >
        <ComboboxInput placeholder="Search movies" />
        <ComboboxContent>
          <ComboboxStatus>
            {found.length} {found.length === 1 ? "movie" : "movies"}
          </ComboboxStatus>
          <ComboboxEmpty>No movie found.</ComboboxEmpty>
          <ComboboxList>
            {found.map((title) => (
              <ComboboxItem key={title} value={title}>
                {title}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
