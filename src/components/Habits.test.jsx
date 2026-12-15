
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import Habits from "../pages/Habits";
import { ThemeProvider } from "../context/ThemeContext";


const renderWithProviders = (ui) => {
  return render(
    <ThemeProvider>
      {ui}
    </ThemeProvider>
  );
};

test("keeps habits after the page is reopened", async () => {
  const user = userEvent.setup();

  const { unmount } = renderWithProviders(<Habits />);

  await user.type(
    screen.getByPlaceholderText("What habit do you want to build?"),
    "Drink water",
  );

  await user.click(
    screen.getByRole("button", { name: "Add habit" }),
  );

  expect(screen.getByText("Drink water")).toBeInTheDocument();

  unmount();

  renderWithProviders(<Habits />);

  expect(screen.getByText("Drink water")).toBeInTheDocument();
});
