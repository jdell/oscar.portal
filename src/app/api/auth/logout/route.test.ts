import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("@/lib/auth", () => ({
  clearSession: vi.fn(),
  getSession: vi.fn(),
}));

import { clearSession, getSession } from "@/lib/auth";
import { POST } from "./route";

describe("POST /api/auth/logout", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(clearSession).mockResolvedValue(undefined);
    // Default to no active session — the revoke fetch is skipped.
    vi.mocked(getSession).mockResolvedValue(null);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("clears the session", async () => {
    await POST();
    expect(clearSession).toHaveBeenCalledOnce();
  });

  it("returns 200 with { ok: true }", async () => {
    const res = await POST();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it("revokes the refresh token server-side when one is present", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    vi.mocked(getSession).mockResolvedValue({
      token: "access-token",
      refreshToken: "refresh-token",
      user: {
        id: "u1",
        email: "user@example.com",
        displayName: "User",
        organizationId: "o1",
        organizationName: "Org",
        roles: [],
      },
    });

    const res = await POST();

    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toMatch(/\/accounts\/logout$/);
    expect(init?.method).toBe("POST");
    expect(JSON.parse(init?.body as string)).toEqual({
      refreshToken: "refresh-token",
    });
    expect(clearSession).toHaveBeenCalledOnce();
    expect(res.status).toBe(200);
  });
});
