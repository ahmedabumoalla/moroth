import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);

  if (!data?.name || !data?.email || !data?.subject || !data?.message) {
    return NextResponse.json(
      { ok: false, message: "يرجى تعبئة جميع الحقول." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "تم استلام رسالتك بنجاح. سنعود إليك قريباً."
  });
}
