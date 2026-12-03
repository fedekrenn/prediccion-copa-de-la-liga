import { describe, expect, it } from "vitest";
import { ValidUser } from "../../src/shared/validation/dataValidation";

const firstIssue = (email: string, password: string) =>
  ValidUser.safeParse({ email, password }).error?.issues[0].message;

describe("ValidUser", () => {
  it("accepts a valid email and password", () => {
    expect(
      ValidUser.safeParse({
        email: "user.name+tag@example.com",
        password: "password123",
      }).success,
    ).toBe(true);
  });

  it("reports an invalid email format first", () => {
    expect(firstIssue("bad", "password123")).toBe("Invalid email format");
  });

  it("reports a short email", () => {
    expect(firstIssue("a@bc.com", "password123")).toBe(
      "Email must be at least 10 characters",
    );
  });

  it("reports a short password", () => {
    expect(firstIssue("user@example.com", "short")).toBe(
      "Password must be at least 8 characters",
    );
  });
});
