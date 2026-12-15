import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import Habits from "./Habits";

test("keeps habits after the page is reopened", async () => {
  const user = userEvent.setup();
  const { unmount } = render(<Habits />);

  await user.type(
    screen.getByPlaceholderText("What habit do you want to build?"),
    "Drink water",
  );

  await user.click(screen.getByRole("button", { name: "Add habit" }));
  expect(screen.getByText("Drink water")).toBeInTheDocument();

  unmount();

  render(<Habits />);

  expect(screen.getByText("Drink water")).toBeInTheDocument();
});
