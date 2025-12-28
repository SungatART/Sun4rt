import { formatDate } from "./formatDate";

describe("formatDate", () => {
  const mockDate = new Date("2024-03-01T00:00:00");

  beforeAll(() => {
    vi.useFakeTimers();
    vi.setSystemTime(mockDate);
  });

  afterAll(() => {
    vi.useRealTimers();
  });

  it("should format the date correctly", () => {
    expect(formatDate("2024-01-01")).toBe("January 1, 2024");
  });

  it("should return 'Today' for the current date", () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const todayString = `${year}-${month}-${day}`;
    expect(formatDate(todayString, true)).toContain("(Today)");
  });

  it("should correctly calculate days ago", () => {
    expect(formatDate("2024-02-29", true)).toContain("(1d ago)");
  });
});