import { NextResponse } from "next/server";
import { api, ApiError } from "@/lib/api";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  try {
    await api.delete(`/admin/api-keys/${id}`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json(
        { message: "Revoke failed" },
        { status: error.status },
      );
    }
    return NextResponse.json({ message: "Revoke failed" }, { status: 500 });
  }
}
