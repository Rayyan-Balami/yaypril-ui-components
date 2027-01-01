import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox";
import { FieldLegend, FieldSet } from "@/components/ui/field";
import { Label } from "@/components/ui/label";

export function CheckboxGroupDemo() {
  return (
    <FieldSet>
      <FieldLegend>Notifications</FieldLegend>
      <CheckboxGroup
        allValues={["comments", "mentions", "invites"]}
        defaultValue={["comments"]}
      >
        <Label className="font-normal">
          <Checkbox parent />
          All notifications
        </Label>
        <div className="flex flex-col items-start gap-3 pl-6">
          <Label className="font-normal">
            <Checkbox value="comments" />
            Comments
          </Label>
          <Label className="font-normal">
            <Checkbox value="mentions" />
            Mentions
          </Label>
          <Label className="font-normal">
            <Checkbox value="invites" />
            Invites
          </Label>
        </div>
      </CheckboxGroup>
    </FieldSet>
  );
}
