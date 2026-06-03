import { NextResponse } from "next/server";
import { api, ApiError } from "@/lib/api";
import type { RotatedApiKey } from "@/app/(app)/api-keys/api-key-types";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  try {
    const rotated = await api.post<RotatedApiKey>(
      `/admin/api-keys/${id}/rotate`,
      {},
    );
    return NextResponse.json(rotated);
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json(
        { message: "Rotate failed", body: error.body },
        { status: error.status },
      );
    }
    return NextResponse.json({ message: "Rotate failed" }, { status: 500 });
  }
}
