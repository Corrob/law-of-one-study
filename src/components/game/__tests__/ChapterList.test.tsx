import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CHAPTERS } from "@/lib/game/content";
import { ChapterList } from "../ChapterList";

describe("ChapterList", () => {
  it("locks Chapter 1 until the Prologue is complete", () => {
    render(<ChapterList chapters={CHAPTERS} progress={{ completed: [] }} onSelect={jest.fn()} />);
    expect(screen.getByRole("button", { name: /Before the Veil/ })).toBeEnabled();
    expect(screen.getByRole("button", { name: /The Veil Falls/ })).toBeDisabled();
    expect(screen.getByText(/locked/)).toBeInTheDocument();
  });

  it("opens Chapter 1 and marks the Prologue complete", async () => {
    const onSelect = jest.fn();
    render(
      <ChapterList chapters={CHAPTERS} progress={{ completed: ["prologue"] }} onSelect={onSelect} />
    );
    expect(screen.getByText(/complete/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /The Veil Falls/ }));
    expect(onSelect).toHaveBeenCalledWith("chapter-1");
  });
});
