import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: Request) {
  try {
    const { notes } = await req.json();

    if (!notes || !Array.isArray(notes) || notes.length === 0) {
      return NextResponse.json({ error: "No notes provided" }, { status: 400 });
    }

    if (!apiKey) {
      return NextResponse.json({ error: "GEMINI_API_KEY is missing. Add it to .env file" }, { status: 500 });
    }

    const notesText = notes.map(n => `[${new Date(n.createdAt).toLocaleString()}] ${n.tags.length ? `Tags: ${n.tags.join(', ')}` : ''} - Content: ${n.content}`).join("\n\n");

    const prompt = `
Bạn là một trợ lý AI thông minh giúp phân tích nhật ký và ghi chú hàng tuần của người dùng.
Dưới đây là các ghi chú trong tuần qua của người dùng.

Ghi chú:
"""
${notesText}
"""

Nhiệm vụ của bạn:
1. Tổng hợp ngắn gọn những sự kiện/cảm xúc/công việc chính trong tuần.
2. Phân loại các chủ đề chính (ví dụ: Công việc, Học tập, Sức khỏe, Cảm xúc).
3. Đưa ra 2-3 lời khuyên hoặc kế hoạch hành động hữu ích cho tuần tới dựa trên nội dung ghi chú.

Vui lòng trả kết quả dưới định dạng JSON với cấu trúc chính xác như sau:
{
  "content": "Nội dung tổng hợp, lời khuyên và nhận xét (sử dụng Markdown để format in đậm, in nghiêng, danh sách... cho đẹp mắt).",
  "categories": ["Chủ đề 1", "Chủ đề 2"]
}
Chỉ trả về JSON, không thêm bất kỳ văn bản nào bên ngoài.
`;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    let parsedResult;
    try {
      const cleanedText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
      parsedResult = JSON.parse(cleanedText);
    } catch (e) {
      console.error("Failed to parse AI response:", responseText);
      parsedResult = {
        content: responseText,
        categories: ["General"]
      };
    }

    return NextResponse.json(parsedResult);
  } catch (error) {
    console.error("AI Summarize Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
