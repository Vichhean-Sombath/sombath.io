import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { fullName, email, phone, subject, message } = await request.json();

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      return NextResponse.json(
        { error: "Telegram credentials not configured" },
        { status: 500 }
      );
    }

    const text = [
      "📬 New Contact Message",
      "",
      `👤 Name: ${fullName || "N/A"}`,
      `📧 Email: ${email || "N/A"}`,
      `📱 Phone: ${phone || "N/A"}`,
      `📝 Subject: ${subject || "N/A"}`,
      "",
      "💬 Message:",
      message || "N/A",
    ].join("\n");

    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
      }),
    });

    const data = await res.json();

    if (!res.ok || !data.ok) {
      return NextResponse.json(
        { error: data.description || "Failed to send message" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
