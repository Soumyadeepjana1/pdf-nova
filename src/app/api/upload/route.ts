import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    
    if (!file) {
      return NextResponse.json({ error: "No file received." }, { status: 400 });
    }

    // Convert file to arrayBuffer (simulating processing)
    await file.arrayBuffer();
    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    return NextResponse.json({ 
      success: true, 
      message: "File processed successfully",
      fileName: file.name,
      size: file.size
    });
  } catch (error) {
    console.error("Upload Error:", error);
    return NextResponse.json({ error: "Upload processing failed" }, { status: 500 });
  }
}
