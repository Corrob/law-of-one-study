import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Chapter } from "@/lib/schemas/game";
import { getChapter } from "@/lib/game/content";
import { GameScreen } from "../GameScreen";

const prologue = getChapter("prologue") as Chapter;
const chapter1 = getChapter("chapter-1") as Chapter;

async function cont(user: ReturnType<typeof userEvent.setup>, times = 1) {
  for (let i = 0; i < times; i++) {
    await user.click(screen.getByRole("button", { name: "Continue" }));
  }
}

async function embody(user: ReturnType<typeof userEvent.setup>, name: string) {
  await user.click(screen.getByRole("button", { name: new RegExp(`^Embody ${name}`) }));
}

describe("GameScreen", () => {
  it("plays the Prologue from opening to closing", async () => {
    const user = userEvent.setup();
    const onFinish = jest.fn();
    render(<GameScreen chapter={prologue} onFinish={onFinish} />);

    expect(screen.getByText(/You are a Logos: a creator/)).toBeInTheDocument();
    await cont(user, 5);

    expect(screen.getByText("Morning")).toBeInTheDocument();
    expect(screen.getByText(/Goal: Watch three moments/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The question" })).toBeInTheDocument();
    await embody(user, "Matrix of Mind");
    expect(screen.getByText("Resolved")).toBeInTheDocument();
    expect(screen.getByText(/Nothing was sought, so nothing was found/)).toBeInTheDocument();
    await cont(user);

    await embody(user, "Potentiator of Mind");
    expect(screen.getByText(/Notice that every answer works/)).toBeInTheDocument();
    await cont(user);

    await user.click(screen.getByRole("button", { name: "Answer as yourself" }));
    expect(screen.getByText(/lays down a tool at evening/)).toBeInTheDocument();
    await cont(user);

    expect(screen.getByText(/What if it did not know\?/)).toBeInTheDocument();
    await cont(user, 2);
    expect(onFinish).toHaveBeenCalledWith(true);
  });

  it("returns an unmet Moment with its hint, and shows the teaching once", async () => {
    const user = userEvent.setup();
    render(<GameScreen chapter={chapter1} onFinish={jest.fn()} />);
    await cont(user, 5);

    expect(screen.getByText("6:40 · Your bed")).toBeInTheDocument();
    expect(screen.getByText(/thinking harder is not reaching it/)).toBeInTheDocument();
    expect(screen.getByText(/Goal: Meet at least 3/)).toBeInTheDocument();

    await embody(user, "Catalyst of Mind");
    expect(screen.getByText(/This stays with you/)).toBeInTheDocument();
    expect(screen.getByText(/This Moment needs something else/)).toBeInTheDocument();
    expect(screen.getByText(/Catalyst that is not used returns/)).toBeInTheDocument();
    await cont(user);

    await embody(user, "Catalyst of Mind"); // the message
    expect(screen.getByText("You met this Moment fully")).toBeInTheDocument();
    expect(screen.getByText(/This is what the Moment asked for/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "93.11" })).toHaveAttribute(
      "href",
      "https://www.llresearch.org/channeling/ra-contact/93#11"
    );
    await cont(user);

    await embody(user, "Catalyst of Mind"); // the stranger
    await cont(user);

    expect(screen.getByRole("heading", { name: /The dream/ })).toHaveTextContent("still with you");
    expect(screen.getByText("Something below the surface has not been heard.")).toBeInTheDocument();
  });

  it("veils face-down Moments ahead until Matrix and Potentiator are both played", async () => {
    const user = userEvent.setup();
    render(<GameScreen chapter={chapter1} onFinish={jest.fn()} />);
    await cont(user, 5);

    expect(screen.getAllByText("Veiled")).toHaveLength(2);
    await embody(user, "Potentiator of Mind");
    await cont(user);
    await embody(user, "Matrix of Mind");
    expect(screen.getByText(/every face-down Moment ahead turns face up/)).toBeInTheDocument();
    expect(screen.queryByText("Veiled")).not.toBeInTheDocument();
    expect(screen.getByText("The evening")).toBeInTheDocument();
  });

  it("offers Process on a returning Moment and can finish Chapter 1 with it", async () => {
    const user = userEvent.setup();
    const onFinish = jest.fn();
    render(<GameScreen chapter={chapter1} onFinish={onFinish} />);
    await cont(user, 5);

    await embody(user, "Potentiator of Mind"); // dream, deep
    await cont(user);
    await embody(user, "Catalyst of Mind"); // message, deep
    await cont(user);
    await embody(user, "Catalyst of Mind"); // stranger, deep
    await cont(user);
    await embody(user, "Experience of Mind"); // meeting, deep: Process ready
    expect(screen.getByText(/You have received and you have digested/)).toBeInTheDocument();
    await cont(user);
    await embody(user, "Catalyst of Mind"); // evening stays and returns at once
    await cont(user);

    // The evening is the current Moment again; nothing else is ahead to Process.
    expect(screen.queryByRole("button", { name: "Process" })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Answer as yourself" }));
    await cont(user);

    expect(screen.getByText(/It was an ordinary day/)).toBeInTheDocument();
    await cont(user, 2);
    expect(onFinish).toHaveBeenCalledWith(true);
  });

  it("resolves the returning Moment in front of you with Process", async () => {
    const user = userEvent.setup();
    render(<GameScreen chapter={chapter1} onFinish={jest.fn()} />);
    await cont(user, 5);

    await embody(user, "Catalyst of Mind"); // dream stays
    await cont(user);
    await embody(user, "Catalyst of Mind"); // message, deep
    await cont(user);
    await embody(user, "Matrix of Mind"); // stranger stays
    await cont(user);
    await embody(user, "Potentiator of Mind"); // dream, deep
    await cont(user);
    await embody(user, "Experience of Mind"); // meeting, deep: Process ready
    await cont(user);

    expect(screen.getByRole("heading", { name: /The stranger/ })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Resolve with Process" }));
    expect(screen.getByText("Met 4 of 5")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The evening" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Process/ })).not.toBeInTheDocument();
  });

  it("resolves a returning Moment further ahead with Process", async () => {
    const user = userEvent.setup();
    render(<GameScreen chapter={chapter1} onFinish={jest.fn()} />);
    await cont(user, 5);

    await embody(user, "Potentiator of Mind"); // dream, deep
    await cont(user);
    await embody(user, "Catalyst of Mind"); // message, deep
    await cont(user);
    await embody(user, "Experience of Mind"); // stranger stays; Process ready
    await cont(user);

    // The meeting is in front; the stranger waits two places on.
    expect(screen.getByRole("heading", { name: "The meeting" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Process" }));
    expect(screen.getByText("Met 3 of 5")).toBeInTheDocument();
    expect(screen.queryByText(/The stranger/)).not.toBeInTheDocument();
  });

  it("shows the unmet closing when too little was processed", async () => {
    const user = userEvent.setup();
    const onFinish = jest.fn();
    render(<GameScreen chapter={chapter1} onFinish={onFinish} />);
    await cont(user, 5);

    const wrong: Record<string, string> = {
      "The dream": "Catalyst of Mind",
      "The message": "Experience of Mind",
      "The stranger": "Matrix of Mind",
      "The meeting": "Matrix of Mind",
      "The evening": "Catalyst of Mind",
    };
    for (let turn = 0; turn < 10; turn++) {
      const title = screen.getByRole("heading", { level: 2 }).textContent ?? "";
      const key = Object.keys(wrong).find((k) => title.startsWith(k)) as string;
      await embody(user, wrong[key]);
      await cont(user);
    }

    expect(screen.getByText(/most of it unopened/)).toBeInTheDocument();
    await cont(user);
    expect(onFinish).toHaveBeenCalledWith(false);
  });
});
