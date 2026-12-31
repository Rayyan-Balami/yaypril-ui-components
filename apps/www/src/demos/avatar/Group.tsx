import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";

export function AvatarGroupDemo() {
  return (
    <>
      {(["sm", "default", "lg"] as const).map((size) => (
        <AvatarGroup key={size} role="group" aria-label={`Team, ${size}`}>
          <Avatar size={size}>
            <AvatarImage src="/avatar/one.png" alt="Avery Lane" />
            <AvatarFallback>
              <span aria-hidden="true">AL</span>
              <span className="sr-only">Avery Lane</span>
            </AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarImage src="/avatar/two.png" alt="Jordan Kim" />
            <AvatarFallback>
              <span aria-hidden="true">JK</span>
              <span className="sr-only">Jordan Kim</span>
            </AvatarFallback>
          </Avatar>
          <Avatar size={size}>
            <AvatarImage src="/avatar/three.png" alt="Sam Okafor" />
            <AvatarFallback>
              <span aria-hidden="true">SO</span>
              <span className="sr-only">Sam Okafor</span>
            </AvatarFallback>
          </Avatar>
          <AvatarGroupCount>
            <span aria-hidden="true">+3</span>
            <span className="sr-only">and 3 more</span>
          </AvatarGroupCount>
        </AvatarGroup>
      ))}
    </>
  );
}
