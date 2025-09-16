import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders App component", () => {
  render(<App />);
  const element = screen.getByText(/subscribe/i); // example text from your App
  expect(element).toBeInTheDocument();
});
