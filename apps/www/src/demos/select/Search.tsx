import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectInput,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SelectSearchDemo() {
  return (
    <div className="flex w-full flex-col gap-2 max-w-xs">
      <Select name="country" placeholder="Choose a country">
        <SelectTrigger aria-label="Country">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectInput placeholder="Search countries" />
          <SelectEmpty>No countries found.</SelectEmpty>
          <SelectList>
            {[
              "Australia",
              "Brazil",
              "Canada",
              "Denmark",
              "France",
              "Germany",
              "Japan",
              "Spain",
              "Sweden",
            ].map((country) => (
              <SelectItem key={country} value={country}>
                {country}
              </SelectItem>
            ))}
          </SelectList>
        </SelectContent>
      </Select>
    </div>
  );
}
