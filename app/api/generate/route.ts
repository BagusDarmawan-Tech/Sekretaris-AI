import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: NextRequest) {
  try {
    const { prompt, details } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    // Combine prompt and details for a better prompt
    const fullPrompt = `Buatkan surat formal dalam Bahasa Indonesia yang sangat baik berdasarkan deskripsi berikut:
    
Tujuan/Jenis Surat: ${prompt}
Detail Tambahan: ${details}

PENTING:
- Surat harus memiliki struktur yang tepat (header, salam pembuka, isi, penutup, tanda tangan).
- HANYA KELUARKAN ISI SURAT SAJA.
- Jika Tanggal Surat tidak ada didalam prompt buat jadi tanggal saat prompt dibuat!.
- Jika surat ini adalah surat RESMI dari sebuah INSTANSI/PERUSAHAAN, WAJIB buat Kop Surat lengkap di bagian atas, lalu pisahkan Kop Surat dengan isi surat menggunakan markdown garis horizontal \`---\` (tiga tanda hubung). 
- Jika ini surat pribadi (seperti lamaran kerja pribadi), JANGAN buat Kop Surat dan JANGAN gunakan \`---\`.
- JANGAN tambahkan kalimat pembuka seperti "Tentu, berikut adalah...", JANGAN tambahkan kalimat penutup, dan JANGAN tambahkan komentar apapun di luar isi surat.`;

    // Using gemini-2.5-flash to avoid free tier quota limits
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: fullPrompt,
    });

    return NextResponse.json({ result: response.text });
  } catch (error: any) {
    console.error("Error generating letter:", error);
    return NextResponse.json(
      { error: "Gagal membuat surat: " + error.message },
      { status: 500 }
    );
  }
}
