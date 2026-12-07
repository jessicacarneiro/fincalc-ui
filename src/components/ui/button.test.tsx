import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button, buttonVariants } from "@/components/ui/button";

describe("Button", () => {
  it("renders a native button with the default variant and size", () => {
    render(<Button>Save</Button>);

    const button = screen.getByRole("button", { name: "Save" });

    expect(button).toHaveAttribute("data-slot", "button");
    expect(button).toHaveClass("bg-primary", "h-8");
  });

  it("applies variant and size classes", () => {
    render(
      <Button variant="outline" size="sm">
        Cancel
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Cancel" });

    expect(button).toHaveClass("border-border", "h-7", "text-[0.8rem]");
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Save</Button>);
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("does not call onClick when disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(onClick).not.toHaveBeenCalled();
  });

  it("exposes buttonVariants for styling links", () => {
    expect(buttonVariants()).toContain("bg-primary");
    expect(buttonVariants({ variant: "outline", size: "sm" })).toContain(
      "border-border",
    );
  });
});
