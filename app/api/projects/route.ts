// import { db } from "@/config/db";
// import { chatTable, frameTable, projectTable } from "@/config/schema";
// import { currentUser } from "@clerk/nextjs/server";
// import { NextRequest, NextResponse } from "next/server";

// export async function POST(req: NextRequest) {
//   const { projectId, frameId, messages } = await req.json();

//   const user = await currentUser();
//   // Create project
//   const projectResult = await db.insert(projectTable).values({
//     projectId: projectId,
//     createdBy: user?.primaryEmailAddress?.emailAddress,
//   });
//   // Create Frame
//   const frameResult = await db.insert(frameTable).values({
//     frameId: frameId,
//     projectId: projectId,
//   });
//   // Save the users message
//   const chatResult = await db.insert(chatTable).values({
//     chatMessage: messages,
//     createdBy: user?.primaryEmailAddress?.emailAddress,
//   });

//   return NextResponse.json({
//     projectId,
//     frameId,
//     messages,
//   });
// }
import { db } from "@/config/db";
import {
  chatTable,
  frameTable,
  projectTable,
  usersTable,
} from "@/config/schema";
import { auth, currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { projectId, frameId, messages, credits } = await req.json();

  console.log("Received data:", { projectId, frameId, messages }); // ← Add this

  const user = await currentUser();
  const { has } = await auth();
  const hasUnlimited = has && has({ plan: "unlimited" });

  try {
    // Create project
    const projectResult = await db.insert(projectTable).values({
      projectId: projectId,
      createdBy: user?.primaryEmailAddress?.emailAddress,
    });

    // Create Frame
    const frameResult = await db.insert(frameTable).values({
      frameId: frameId.toString(),
      projectId: projectId,
    });

    console.log("About to insert chat with:", {
      chatMessage: messages,
      frameId: frameId.toString(),
      createdBy: user?.primaryEmailAddress?.emailAddress,
    }); // ← Add this

    // Save the users message
    const chatResult = await db.insert(chatTable).values({
      chatMessage: messages,
      frameId: frameId.toString(),
      createdBy: user?.primaryEmailAddress?.emailAddress,
    });

    // update users credits
    if (!hasUnlimited) {
      const userResult = await db
        .update(usersTable)
        .set({
          credits: credits - 1,
        })
        //@ts-ignore
        .where(eq(usersTable.email, user?.primaryEmailAddress?.emailAddress));

      console.log("Chat inserted, result:", chatResult); // ← Add this
    }

    return NextResponse.json({
      projectId,
      frameId,
      messages,
      success: true,
    });
  } catch (error) {
    console.error("Error creating project:", error);
    return NextResponse.json(
      { error: "Failed to create project", details: error },
      { status: 500 }
    );
  }
}
