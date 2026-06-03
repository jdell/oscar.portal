import { NextResponse } from "next/server";
import { api, ApiError } from "@/lib/api";
import { getSession } from "@/lib/auth";
import type { CreateApiKey, CreatedApiKey } from "@/app/(app)/api-keys/api-key-types";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Omit<CreateApiKey, "organizationId">;
    const payload: CreateApiKey = {
      name: body.name,
      scopes: body.scopes,
      expiresAt: body.expiresAt ?? null,
      organizationId: session.user.organizationId,
    };
    const created = await api.post<CreatedApiKey>("/admin/api-keys", payload);
    return NextResponse.json(created);
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json(
        { message: "Create failed", body: error.body },
        { status: error.status },
      );
    }
    return NextResponse.json({ message: "Create failed" }, { status: 500 });
  }
}
