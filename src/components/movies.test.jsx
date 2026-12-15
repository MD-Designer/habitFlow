import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import App from "../App";

test("filters movies by search text", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.type(screen.getByPlaceholderText("Search movies..."), "par"); // 8

  expect(screen.getByText("Parasite")).toBeInTheDocument();
  expect(screen.queryByText("Inception")).not.toBeInTheDocument();
});

test("keeps the selection while filtering", async () => {
  const user = userEvent.setup();
  render(<App />);

  //   await user.click(screen.getByText("Inception"));
  //   await user.click(screen.getByText("Parasite"));
  await user.click(screen.getByRole("checkbox", { name: "Select Inception" }));
  await user.click(screen.getByRole("checkbox", { name: "Select Parasite" }));

  expect(screen.getByText("Selected: 2 | Total: 280 min")).toBeInTheDocument();

  await user.type(screen.getByPlaceholderText("Search movies..."), "godfather");

  expect(screen.queryByText("Inception")).not.toBeInTheDocument();
  expect(screen.getByText("Selected: 2 | Total: 280 min")).toBeInTheDocument();
});

test("filters movies by genre", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.selectOptions(screen.getByRole("combobox"), "drama");

  expect(screen.getByText("The Godfather")).toBeInTheDocument();
  expect(screen.getByText("Parasite")).toBeInTheDocument();
  expect(screen.queryByText("Inception")).not.toBeInTheDocument();
});
