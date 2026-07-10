// Parses a flashcards deck body: one card per line, "Term :: Definition".
// An optional third segment becomes the back's small label line:
//   "GET :: Bring me data from the pool. :: one of REST's four words"
// Shared by the server-side Markdown renderer (```flashcards fences) and any
// page passing decks straight to <FlipCards/>. Plain module, no "use client",
// so it stays callable in React Server Components.
export function parseFlashcards(text) {
  return String(text)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split("::").map((s) => s.trim());
      return {
        title: parts[0],
        back: {
          headline: parts[0],
          label: parts[2] || undefined,
          body: parts[1] || "",
        },
      };
    });
}
