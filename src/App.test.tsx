import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import App from "./App";

afterEach(cleanup);

describe("App", () => {
  it("renders the heading", () => {
    render(<App />);
    expect(screen.getByText("Vite + React")).toBeDefined();
  });

  it("increments the counter on click", () => {
    render(<App />);

    const button = screen.getByRole("button", { name: /count is 0/i });
    fireEvent.click(button);

    expect(screen.getByRole("button", { name: /count is 1/i })).toBeDefined();
  });
});
