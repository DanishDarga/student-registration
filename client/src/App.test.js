import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the course registration welcome message", () => {
  render(<App />);
  expect(
    screen.getByText(/Welcome to the Course Registration System/i)
  ).toBeInTheDocument();
});
