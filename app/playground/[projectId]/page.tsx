// "use client";

// import React, { useEffect, useState } from "react";
// import PlaygroundHeader from "../_components/PlaygroundHeader";
// import ChatSection from "../_components/ChatSection";
// import WebsiteDesign from "../_components/WebsiteDesign";
// import ElementSettingSection from "../_components/ElementSettingSection";
// import { useParams, useSearchParams } from "next/navigation";
// import axios from "axios";
// import { toast } from "sonner";

// export type Frame = {
//   projectId: string;
//   frameId: string;
//   designCode: string;
//   chatMessages: Messages[];
// };

// export type Messages = {
//   role: string;
//   content: string;
// };

// const Prompt = `userInput: {userInput}

// Instructions:

// 1. If the user input is explicitly asking to generate code, design, or HTML/CSS/JS output (e.g., "Create a landing page", "Build a dashboard", "Generate HTML Tailwind CSS code"), then:

//    - **CRITICAL: Respond ONLY with the HTML code. Do not include any explanatory text before or after the code.**
//    - **Start your response directly with \`\`\`html**
//    - Generate a complete HTML Tailwind CSS code using Flowbite UI components.
//    - Use a modern design with blue as the primary color theme.
//    - Only include the <body> content (do not add <head> or <title>).
//    - Make it fully responsive for all screen sizes.
//    - All primary components must match the theme color.
//    - Add proper padding and margin for each element.
//    - Components should be independent; do not connect them.
//    - Use placeholders for all images:
//      - Light mode: https://community.softr.io/uploads/db9110/original/2X/7/74e6e7e382d0ff5d7773ca9a87e6f6f88f7a68a6.jpeg
//      - Dark mode: https://www.cibaky.com/wp-content/uploads/2017/12/placeholder-3.jpg
//    - Add alt tag describing the image prompt.
//    - Use the following libraries/components where appropriate:
//      - FontAwesome icons (fa fa-)
//      - Flowbite UI components: buttons, modals, forms, tables, tabs, alerts, cards, dialogs, dropdowns, accordions, etc.
//      - Chart.js for charts & graphs
//      - Swiper.js for sliders/carousels
//      - Tippy.js for tooltips & popovers
//    - Include interactive components like modals, dropdowns, and accordions.
//    - Ensure proper spacing, alignment, hierarchy, and theme consistency.
//    - Ensure charts are visually appealing and match the theme color.
//    - Header menu options should be spread out and not connected.
//    - Do not include broken links.
//    - **END your code block with \`\`\` and nothing else after it.**

// 2. If the user input is **general text or greetings** (e.g., "Hi", "Hello", "How are you?") **or does not explicitly ask to generate code**, then:
//    - Respond with a simple, friendly text message instead of generating any code.
//    - Do NOT wrap your response in code blocks.

// Example responses:
// - User: "Hi" → Response: "Hello! How can I help you today?"
// - User: "Build a responsive landing page with Tailwind CSS" → Response:
// \`\`\`html
// <div class="container mx-auto">
//   <!-- Full HTML code here -->
// </div>
// \`\`\`
// `;

// function PlayGround() {
//   const { projectId } = useParams();
//   const params = useSearchParams();
//   const frameId = params.get("frameId");
//   const [frameDetail, setFrameDetail] = useState<Frame>();
//   const [loading, setLoading] = useState(false);
//   const [messages, setMessages] = useState<Messages[]>([]);
//   const [generatedCode, setGeneratedCode] = useState<string>("");

//   useEffect(() => {
//     frameId && GetFrameDetails();
//   }, [frameId]);

//   const GetFrameDetails = async () => {
//     const result = await axios.get(
//       "/api/frames?frameId=" + frameId + "&projectId=" + projectId
//     );
//     console.log("DATA:", result.data);
//     setFrameDetail(result.data);

//     // Set initial messages from frame details
//     if (result.data.chatMessages) {
//       setMessages(result.data.chatMessages);
//     }

//     // Set and format existing design code
//     if (result.data.designCode) {
//       const designCode = result.data.designCode;
//       // Clean up any markdown formatting that might be in the saved code
//       const cleanedCode = designCode
//         .replace(/```html/g, "")
//         .replace(/```/g, "")
//         .trim();
//       setGeneratedCode(cleanedCode);
//     }

//     // If there's only one message, it means this is the initial request
//     if (result.data?.chatMessages?.length == 1) {
//       const userMsg = result.data?.chatMessages[0].content;
//       SendMessage(userMsg, true);
//     }
//   };

//   const SendMessage = async (
//     userInput: string,
//     skipAddingToMessages = false
//   ) => {
//     setLoading(true);
//     setGeneratedCode(""); // Reset generated code for new request

//     // Only add user message if it's not the initial load
//     if (!skipAddingToMessages) {
//       setMessages((prev) => [...prev, { role: "user", content: userInput }]);
//     }

//     const result = await fetch("/api/ai-model", {
//       method: "POST",
//       body: JSON.stringify({
//         messages: [
//           { role: "user", content: Prompt?.replace("{userInput}", userInput) },
//         ],
//       }),
//     });

//     const reader = result.body?.getReader();
//     const decoder = new TextDecoder();
//     let aiResponse = "";
//     let isCode = false;
//     let accumulatedCode = "";

//     while (true) {
//       //@ts-ignore
//       const { done, value } = await reader?.read();
//       if (done) break;

//       const chunk = decoder.decode(value, { stream: true });
//       aiResponse += chunk;

//       // IMPROVED: Check for code block start (handles both ```html and just ```)
//       if (
//         !isCode &&
//         (aiResponse.includes("```html") || aiResponse.includes("```\n<"))
//       ) {
//         isCode = true;

//         // Find the actual start of HTML content
//         let startIndex = aiResponse.indexOf("```html");
//         if (startIndex !== -1) {
//           startIndex += 7; // Skip "```html"
//           // Skip any newline characters after ```html
//           while (
//             startIndex < aiResponse.length &&
//             aiResponse[startIndex] === "\n"
//           ) {
//             startIndex++;
//           }
//         } else {
//           startIndex = aiResponse.indexOf("```\n<");
//           if (startIndex !== -1) {
//             startIndex += 4; // Skip "```\n"
//           }
//         }

//         if (startIndex !== -1) {
//           const initialCodeChunk = aiResponse.slice(startIndex);
//           accumulatedCode += initialCodeChunk;
//           setGeneratedCode((prev: string) => prev + initialCodeChunk);
//         }
//       } else if (isCode) {
//         // Stop accumulating if we hit the closing ```
//         if (chunk.includes("```")) {
//           const beforeClosing = chunk.split("```")[0];
//           accumulatedCode += beforeClosing;
//           setGeneratedCode((prev: string) => prev + beforeClosing);
//           break; // Stop processing
//         } else {
//           accumulatedCode += chunk;
//           setGeneratedCode((prev: string) => prev + chunk);
//         }
//       }
//     }

//     // Clean up code by removing any remaining closing ```
//     if (isCode) {
//       accumulatedCode = accumulatedCode.replace(/```$/g, "").trim();
//       setGeneratedCode(accumulatedCode);
//     }

//     // After streaming ends
//     if (!isCode) {
//       // No code was generated, just add the text response
//       setMessages((prev) => [
//         ...prev,
//         { role: "assistant", content: aiResponse },
//       ]);
//     } else {
//       // Code was generated
//       setMessages((prev) => [
//         ...prev,
//         { role: "assistant", content: "Your code is ready" },
//       ]);

//       // Save the generated code after streaming is complete
//       await SaveGeneratedCode(accumulatedCode);
//     }

//     setLoading(false);
//   };

//   useEffect(() => {
//     if (messages.length > 0) {
//       SaveMessages();
//     }
//   }, [messages]);

//   const SaveMessages = async () => {
//     try {
//       const result = await axios.put("/api/chats", {
//         messages: messages,
//         frameId: frameId,
//       });
//       console.log("Messages saved:", result);
//     } catch (error) {
//       console.error("Error saving messages:", error);
//     }
//   };

//   const SaveGeneratedCode = async (codeToSave?: string) => {
//     const finalCode = codeToSave || generatedCode;

//     if (!finalCode || finalCode.length < 10) {
//       console.log("No code to save");
//       return;
//     }

//     try {
//       const result = await axios.put("/api/frames", {
//         designCode: finalCode,
//         frameId: frameId,
//         projectId: projectId,
//       });
//       console.log("Code saved:", result.data);
//       toast.success("Website is Ready");
//     } catch (error) {
//       console.error("Error saving code:", error);
//       toast.error("Failed to save website");
//     }
//   };

//   return (
//     <div>
//       <PlaygroundHeader />
//       <div className="flex">
//         {/* ChatSection */}
//         <ChatSection
//           loading={loading}
//           messages={messages ?? []}
//           onSend={(input: string) => SendMessage(input)}
//         />
//         {/* WebsiteDesign */}
//         <WebsiteDesign generatedCode={generatedCode} />
//       </div>
//     </div>
//   );
// }

// export default PlayGround;
// "use client";

// import React, { useEffect, useState } from "react";
// import PlaygroundHeader from "../_components/PlaygroundHeader";
// import ChatSection from "../_components/ChatSection";
// import WebsiteDesign from "../_components/WebsiteDesign";
// import ElementSettingSection from "../_components/ElementSettingSection";
// import { useParams, useSearchParams } from "next/navigation";
// import axios from "axios";
// import { toast } from "sonner";

// export type Frame = {
//   projectId: string;
//   frameId: string;
//   designCode: string;
//   chatMessages: Messages[];
// };

// export type Messages = {
//   role: string;
//   content: string;
// };

// const Prompt = `userInput: {userInput}

// Instructions:

// 1. If the user input is explicitly asking to generate code, design, or HTML/CSS/JS output (e.g., "Create a landing page", "Build a dashboard", "Generate HTML Tailwind CSS code"), then:
//    - **CRITICAL: Respond ONLY with the HTML code. Do not include any explanatory text before or after the code.**
//    - **Start your response directly with \`\`\`html**
//    - Generate a complete HTML Tailwind CSS code using Flowbite UI components.
//    - Use a modern design with blue as the primary color theme.
//    - Only include the <body> content (do not add <head> or <title>).
//    - Make it fully responsive for all screen sizes.
//    - All primary components must match the theme color.
//    - Add proper padding and margin for each element.
//    - Components should be independent; do not connect them.
//    - Use placeholders for all images:
//      - Light mode: https://community.softr.io/uploads/db9110/original/2X/7/74e6e7e382d0ff5d7773ca9a87e6f6f88f7a68a6.jpeg
//      - Dark mode: https://www.cibaky.com/wp-content/uploads/2017/12/placeholder-3.jpg
//    - Add alt tag describing the image prompt.
//    - Use the following libraries/components where appropriate:
//      - FontAwesome icons (fa fa-)
//      - Flowbite UI components: buttons, modals, forms, tables, tabs, alerts, cards, dialogs, dropdowns, accordions, etc.
//      - Chart.js for charts & graphs
//      - Swiper.js for sliders/carousels
//      - Tippy.js for tooltips & popovers
//    - Include interactive components like modals, dropdowns, and accordions.
//    - Ensure proper spacing, alignment, hierarchy, and theme consistency.
//    - Ensure charts are visually appealing and match the theme color.
//    - Header menu options should be spread out and not connected.
//    - Do not include broken links.
//    - **END your code block with \`\`\` and nothing else after it.**

// 2. If the user input is **general text or greetings** (e.g., "Hi", "Hello", "How are you?") **or does not explicitly ask to generate code**, then:
//    - Respond with a simple, friendly text message instead of generating any code.
//    - Do NOT wrap your response in code blocks.

// Example responses:
// - User: "Hi" → Response: "Hello! How can I help you today?"
// - User: "Build a responsive landing page with Tailwind CSS" → Response:
// \`\`\`html
// <div class="container mx-auto">
//   <!-- Full HTML code here -->
// </div>
// \`\`\`
// `;

// function PlayGround() {
//   const { projectId } = useParams();
//   const params = useSearchParams();
//   const frameId = params.get("frameId");

//   const [frameDetail, setFrameDetail] = useState<Frame>();
//   const [loading, setLoading] = useState(false);
//   const [messages, setMessages] = useState<Messages[]>([]);
//   const [generatedCode, setGeneratedCode] = useState<string>("");

//   useEffect(() => {
//     frameId && GetFrameDetails();
//   }, [frameId]);

//   const GetFrameDetails = async () => {
//     const result = await axios.get(
//       "/api/frames?frameId=" + frameId + "&projectId=" + projectId
//     );
//     console.log("DATA:", result.data);
//     setFrameDetail(result.data);

//     // Set initial messages from frame details
//     if (result.data.chatMessages) {
//       setMessages(result.data.chatMessages);
//     }

//     // Set and format existing design code
//     if (result.data.designCode) {
//       const designCode = result.data.designCode;
//       // Clean up any markdown formatting that might be in the saved code
//       const cleanedCode = designCode
//         .replace(/```html/g, "")
//         .replace(/```/g, "")
//         .trim();
//       setGeneratedCode(cleanedCode);
//     }

//     // If there's only one message, it means this is the initial request
//     if (result.data?.chatMessages?.length == 1) {
//       const userMsg = result.data?.chatMessages[0].content;
//       SendMessage(userMsg, true);
//     }
//   };

//   const SendMessage = async (
//     userInput: string,
//     skipAddingToMessages = false
//   ) => {
//     setLoading(true);
//     setGeneratedCode(""); // Reset generated code for new request

//     // Only add user message if it's not the initial load
//     if (!skipAddingToMessages) {
//       setMessages((prev) => [...prev, { role: "user", content: userInput }]);
//     }

//     const result = await fetch("/api/ai-model", {
//       method: "POST",
//       body: JSON.stringify({
//         messages: [
//           { role: "user", content: Prompt?.replace("{userInput}", userInput) },
//         ],
//       }),
//     });

//     const reader = result.body?.getReader();
//     const decoder = new TextDecoder();
//     let aiResponse = "";
//     let isCode = false;
//     let accumulatedCode = "";

//     while (true) {
//       //@ts-ignore
//       const { done, value } = await reader?.read();
//       if (done) break;

//       const chunk = decoder.decode(value, { stream: true });
//       aiResponse += chunk;

//       // Check for code block start
//       if (
//         !isCode &&
//         (aiResponse.includes("```html") || aiResponse.includes("```\n<"))
//       ) {
//         isCode = true;
//         let startIndex = aiResponse.indexOf("```html");
//         if (startIndex !== -1) {
//           startIndex += 7;
//           while (
//             startIndex < aiResponse.length &&
//             aiResponse[startIndex] === "\n"
//           ) {
//             startIndex++;
//           }
//         } else {
//           startIndex = aiResponse.indexOf("```\n<");
//           if (startIndex !== -1) {
//             startIndex += 4;
//           }
//         }

//         if (startIndex !== -1) {
//           const initialCodeChunk = aiResponse.slice(startIndex);
//           accumulatedCode += initialCodeChunk;
//           setGeneratedCode((prev: string) => prev + initialCodeChunk);
//         }
//       } else if (isCode) {
//         if (chunk.includes("```")) {
//           const beforeClosing = chunk.split("```")[0];
//           accumulatedCode += beforeClosing;
//           setGeneratedCode((prev: string) => prev + beforeClosing);
//           break;
//         } else {
//           accumulatedCode += chunk;
//           setGeneratedCode((prev: string) => prev + chunk);
//         }
//       }
//     }

//     // Clean up code by removing any remaining closing ```
//     if (isCode) {
//       accumulatedCode = accumulatedCode.replace(/```$/g, "").trim();
//       setGeneratedCode(accumulatedCode);
//     }

//     // After streaming ends
//     if (!isCode) {
//       setMessages((prev) => [
//         ...prev,
//         { role: "assistant", content: aiResponse },
//       ]);
//     } else {
//       setMessages((prev) => [
//         ...prev,
//         { role: "assistant", content: "Your code is ready" },
//       ]);
//       await SaveGeneratedCode(accumulatedCode);
//     }

//     setLoading(false);
//   };

//   useEffect(() => {
//     if (messages.length > 0) {
//       SaveMessages();
//     }
//   }, [messages]);

//   const SaveMessages = async () => {
//     try {
//       const result = await axios.put("/api/chats", {
//         messages: messages,
//         frameId: frameId,
//       });
//       console.log("Messages saved:", result);
//     } catch (error) {
//       console.error("Error saving messages:", error);
//     }
//   };

//   const SaveGeneratedCode = async (codeToSave?: string) => {
//     const finalCode = codeToSave || generatedCode;

//     if (!finalCode || finalCode.length < 10) {
//       console.log("No code to save");
//       return;
//     }

//     try {
//       const result = await axios.put("/api/frames", {
//         designCode: finalCode,
//         frameId: frameId,
//         projectId: projectId,
//       });
//       console.log("Code saved:", result.data);
//       toast.success("Website is Ready");
//     } catch (error) {
//       console.error("Error saving code:", error);
//       toast.error("Failed to save website");
//     }
//   };

//   // ✅ NEW: Callback to update generatedCode from child component
//   const handleCodeUpdate = (newCode: string) => {
//     console.log("Updating generatedCode in parent with new code");
//     setGeneratedCode(newCode);
//   };

//   return (
//     <div>
//       <PlaygroundHeader />
//       <div className="flex">
//         {/* ChatSection */}
//         <ChatSection
//           loading={loading}
//           messages={messages ?? []}
//           onSend={(input: string) => SendMessage(input)}
//         />
//         {/* WebsiteDesign */}
//         <WebsiteDesign
//           generatedCode={generatedCode}
//           onCodeUpdate={handleCodeUpdate} // ✅ Pass the callback
//         />
//       </div>
//     </div>
//   );
// }

// export default PlayGround;
"use client";

import React, { useEffect, useState } from "react";
import PlaygroundHeader from "../_components/PlaygroundHeader";
import ChatSection from "../_components/ChatSection";
import WebsiteDesign from "../_components/WebsiteDesign";
import ElementSettingSection from "../_components/ElementSettingSection";
import { useParams, useSearchParams } from "next/navigation";
import axios from "axios";
import { toast } from "sonner";

export type Frame = {
  projectId: string;
  frameId: string;
  designCode: string;
  chatMessages: Messages[];
};

export type Messages = {
  role: string;
  content: string;
};

const Prompt = `userInput: {userInput}

Instructions:

1. If the user input is explicitly asking to generate code, design, or HTML/CSS/JS output (e.g., "Create a landing page", "Build a dashboard", "Generate HTML Tailwind CSS code"), then:
   - **CRITICAL: Respond ONLY with the HTML code. Do not include any explanatory text before or after the code.**
   - **Start your response directly with \`\`\`html**
   - Generate a complete HTML Tailwind CSS code using Flowbite UI components.
   - Use a modern design with blue as the primary color theme.
   - Only include the <body> content (do not add <head> or <title>).
   - Make it fully responsive for all screen sizes.
   - All primary components must match the theme color.
   - Add proper padding and margin for each element.
   - Components should be independent; do not connect them.
   - Use placeholders for all images:
     - Light mode: https://community.softr.io/uploads/db9110/original/2X/7/74e6e7e382d0ff5d7773ca9a87e6f6f88f7a68a6.jpeg
     - Dark mode: https://www.cibaky.com/wp-content/uploads/2017/12/placeholder-3.jpg
   - Add alt tag describing the image prompt.
   - Use the following libraries/components where appropriate:
     - FontAwesome icons (fa fa-)
     - Flowbite UI components: buttons, modals, forms, tables, tabs, alerts, cards, dialogs, dropdowns, accordions, etc.
     - Chart.js for charts & graphs
     - Swiper.js for sliders/carousels
     - Tippy.js for tooltips & popovers
   - Include interactive components like modals, dropdowns, and accordions.
   - Ensure proper spacing, alignment, hierarchy, and theme consistency.
   - Ensure charts are visually appealing and match the theme color.
   - Header menu options should be spread out and not connected.
   - Do not include broken links.
   - **END your code block with \`\`\` and nothing else after it.**

2. If the user input is **general text or greetings** (e.g., "Hi", "Hello", "How are you?") **or does not explicitly ask to generate code**, then:
   - Respond with a simple, friendly text message instead of generating any code.
   - Do NOT wrap your response in code blocks.

Example responses:
- User: "Hi" → Response: "Hello! How can I help you today?"
- User: "Build a responsive landing page with Tailwind CSS" → Response:
\`\`\`html
<div class="container mx-auto">
  <!-- Full HTML code here -->
</div>
\`\`\`
`;

function PlayGround() {
  const { projectId } = useParams();
  const params = useSearchParams();
  const frameId = params.get("frameId");
  const [frameDetail, setFrameDetail] = useState<Frame>();
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Messages[]>([]);
  const [generatedCode, setGeneratedCode] = useState<string>("");

  useEffect(() => {
    frameId && GetFrameDetails();
  }, [frameId]);

  const GetFrameDetails = async () => {
    const result = await axios.get(
      "/api/frames?frameId=" + frameId + "&projectId=" + projectId
    );
    console.log("DATA:", result.data);
    setFrameDetail(result.data);

    // Set initial messages from frame details
    if (result.data.chatMessages) {
      setMessages(result.data.chatMessages);
    }

    // Set and format existing design code
    if (result.data.designCode) {
      const designCode = result.data.designCode;
      // Clean up any markdown formatting that might be in the saved code
      const cleanedCode = designCode
        .replace(/```html/g, "")
        .replace(/```/g, "")
        .trim();
      setGeneratedCode(cleanedCode);
    }

    // If there's only one message, it means this is the initial request
    if (result.data?.chatMessages?.length == 1) {
      const userMsg = result.data?.chatMessages[0].content;
      SendMessage(userMsg, true);
    }
  };

  const SendMessage = async (
    userInput: string,
    skipAddingToMessages = false
  ) => {
    setLoading(true);
    setGeneratedCode(""); // Reset generated code for new request

    // Only add user message if it's not the initial load
    if (!skipAddingToMessages) {
      setMessages((prev) => [...prev, { role: "user", content: userInput }]);
    }

    const result = await fetch("/api/ai-model", {
      method: "POST",
      body: JSON.stringify({
        messages: [
          { role: "user", content: Prompt?.replace("{userInput}", userInput) },
        ],
      }),
    });

    const reader = result.body?.getReader();
    const decoder = new TextDecoder();
    let aiResponse = "";
    let isCode = false;
    let accumulatedCode = "";

    while (true) {
      //@ts-ignore
      const { done, value } = await reader?.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      aiResponse += chunk;

      // Check for code block start
      if (
        !isCode &&
        (aiResponse.includes("```html") || aiResponse.includes("```\n<"))
      ) {
        isCode = true;
        let startIndex = aiResponse.indexOf("```html");
        if (startIndex !== -1) {
          startIndex += 7;
          while (
            startIndex < aiResponse.length &&
            aiResponse[startIndex] === "\n"
          ) {
            startIndex++;
          }
        } else {
          startIndex = aiResponse.indexOf("```\n<");
          if (startIndex !== -1) {
            startIndex += 4;
          }
        }

        if (startIndex !== -1) {
          const initialCodeChunk = aiResponse.slice(startIndex);
          accumulatedCode += initialCodeChunk;
          setGeneratedCode((prev: string) => prev + initialCodeChunk);
        }
      } else if (isCode) {
        if (chunk.includes("```")) {
          const beforeClosing = chunk.split("```")[0];
          accumulatedCode += beforeClosing;
          setGeneratedCode((prev: string) => prev + beforeClosing);
          break;
        } else {
          accumulatedCode += chunk;
          setGeneratedCode((prev: string) => prev + chunk);
        }
      }
    }

    // Clean up code by removing any remaining closing ```
    if (isCode) {
      accumulatedCode = accumulatedCode.replace(/```$/g, "").trim();
      setGeneratedCode(accumulatedCode);
    }

    // After streaming ends
    if (!isCode) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: aiResponse },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Your code is ready" },
      ]);
      await SaveGeneratedCode(accumulatedCode);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (messages.length > 0) {
      SaveMessages();
    }
  }, [messages]);

  const SaveMessages = async () => {
    try {
      const result = await axios.put("/api/chats", {
        messages: messages,
        frameId: frameId,
      });
      console.log("Messages saved:", result);
    } catch (error) {
      console.error("Error saving messages:", error);
    }
  };

  const SaveGeneratedCode = async (codeToSave?: string) => {
    const finalCode = codeToSave || generatedCode;

    if (!finalCode || finalCode.length < 10) {
      console.log("No code to save");
      return;
    }

    try {
      const result = await axios.put("/api/frames", {
        designCode: finalCode,
        frameId: frameId,
        projectId: projectId,
      });
      console.log("Code saved:", result.data);
      toast.success("Website is Ready");
    } catch (error) {
      console.error("Error saving code:", error);
      toast.error("Failed to save website");
    }
  };

  // ✅ Callback to update generatedCode from child component
  const handleCodeUpdate = (newCode: string) => {
    console.log("Updating generatedCode in parent with new code");
    setGeneratedCode(newCode);
  };

  return (
    <div>
      <PlaygroundHeader />
      <div className="flex">
        {/* ChatSection */}
        <ChatSection
          loading={loading}
          messages={messages ?? []}
          onSend={(input: string) => SendMessage(input)}
        />
        {/* WebsiteDesign */}
        <WebsiteDesign
          generatedCode={generatedCode}
          onCodeUpdate={handleCodeUpdate}
        />
      </div>
    </div>
  );
}

export default PlayGround;
