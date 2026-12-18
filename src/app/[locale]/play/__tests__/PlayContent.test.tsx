import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PlayContent from "../PlayContent";
import { PROGRESS_KEY } from "@/lib/game/progress";

jest.mock("@/components/NavigationWrapper", () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe("PlayContent", () => {
  beforeEach(() => window.localStorage.clear());

  it("lists the chapters and marks the game as a prototype", () => {
    render(<PlayContent />);
    expect(screen.getByRole("heading", { name: "Catalyst" })).toBeInTheDocument();
    expect(screen.getByText(/Early prototype/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /The Veil Falls/ })).toBeDisabled();
  });

  it("can leave a chapter without completing it", async () => {
    const user = userEvent.setup();
    render(<PlayContent />);
    await user.click(screen.getByRole("button", { name: /Before the Veil/ }));
    expect(screen.getByRole("heading", { name: "Prologue: Before the Veil" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Leave" }));
    expect(screen.getByRole("button", { name: /The Veil Falls/ })).toBeDisabled();
  });

  it("saves the Prologue and unlocks Chapter 1 when it is finished", async () => {
    const user = userEvent.setup();
    render(<PlayContent />);
    await user.click(screen.getByRole("button", { name: /Before the Veil/ }));

    const cont = () => user.click(screen.getByRole("button", { name: "Continue" }));
    for (let i = 0; i < 5; i++) {
      await cont();
    }
    for (let i = 0; i < 3; i++) {
      await user.click(screen.getByRole("button", { name: /^Embody Matrix of Mind/ }));
      await cont();
    }
    await cont();
    await cont();

    expect(screen.getByRole("status")).toHaveTextContent("Chapter complete.");
    expect(screen.getByRole("button", { name: /The Veil Falls/ })).toBeEnabled();
    expect(JSON.parse(window.localStorage.getItem(PROGRESS_KEY) ?? "{}")).toEqual({
      completed: ["prologue"],
    });
  });
});
