import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

beforeEach(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test("renders Vikash Yadav portfolio sections", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("heading", { name: /Vikash Yadav/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /Featured Projects/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /Technical Stack & Tools/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /How I Take Ideas to Production/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /Common Questions/i })
  ).toBeInTheDocument();
});
