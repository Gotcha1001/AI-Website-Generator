import { db } from "@/config/db";
import { chatTable, frameTable } from "@/config/schema";
import { and, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const frameId = searchParams.get("frameId");
    const projectId = searchParams.get("projectId");

    console.log("Fetching frame details for:", { frameId, projectId });

    // Validate required parameters
    if (!frameId || !projectId) {
      return NextResponse.json(
        { error: "frameId and projectId are required" },
        { status: 400 }
      );
    }

    const frameResult = await db
      .select()
      .from(frameTable)
      //@ts-ignore
      .where(eq(frameTable.frameId, frameId));

    console.log("Frame result:", frameResult);

    // Check if frame exists
    if (!frameResult || frameResult.length === 0) {
      return NextResponse.json({ error: "Frame not found" }, { status: 404 });
    }

    const chatResult = await db
      .select()
      .from(chatTable)
      //@ts-ignore
      .where(eq(chatTable.frameId, frameId));

    console.log("Chat result:", chatResult);

    const finalResult = {
      ...frameResult[0],
      chatMessages: chatResult.length > 0 ? chatResult[0].chatMessage : [],
    };

    console.log("Final result:", finalResult);

    return NextResponse.json(finalResult);
  } catch (error) {
    console.error("Error fetching frame details:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const { designCode, frameId, projectId } = await req.json();

  const result = await db
    .update(frameTable)
    .set({
      designCode: designCode,
    })
    .where(
      and(eq(frameTable.frameId, frameId), eq(frameTable.projectId, projectId))
    );
  return NextResponse.json({ result: "Updated" });
}
