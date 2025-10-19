// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import WebPageTools from "./WebPageTools";
// import ElementSettingSection from "./ElementSettingSection";

// type Props = {
//   generatedCode: string;
// };

// function WebsiteDesign({ generatedCode }: Props) {
//   const iframeRef = useRef<HTMLIFrameElement>(null);
//   const [selectedScreenSize, setSelectedScreenSize] = useState("web");
//   const [selectedElement, setSelectedElement] = useState<HTMLElement | null>();

//   // Initialize iframe shell once
//   useEffect(() => {
//     if (!iframeRef.current) return;
//     const doc = iframeRef.current.contentDocument;
//     if (!doc) return;

//     doc.open();
//     doc.write(`
// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8" />
//     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//     <meta name="description" content="AI Website Builder - Modern TailwindCSS + Flowbite Template">
//     <title>AI Website Builder</title>

//     <!-- Tailwind CSS -->
//     <script src="https://cdn.tailwindcss.com"></script>

//     <!-- Flowbite CSS -->
//     <link href="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.css" rel="stylesheet">
//     <script src="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.js"></script>

//     <!-- Lucide -->
//     <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>

//     <!-- Chart.js -->
//     <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

//     <!-- AOS -->
//     <link href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css" rel="stylesheet">
//     <script src="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js"></script>

//     <!-- GSAP -->
//     <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>

//     <!-- Lottie -->
//     <script src="https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.11.2/lottie.min.js"></script>

//     <!-- Swiper -->
//     <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.css" />
//     <script src="https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.js"></script>

//     <!-- Tippy.js -->
//     <link rel="stylesheet" href="https://unpkg.com/tippy.js@6/dist/tippy.css" />
//     <script src="https://unpkg.com/@popperjs/core@2"></script>
//     <script src="https://unpkg.com/tippy.js@6"></script>
// </head>
// <body id="root"></body>
// </html>
//     `);
//     doc.close();
//   }, []);

//   // Update body only when code changes
//   useEffect(() => {
//     if (!iframeRef.current) return;
//     const doc = iframeRef.current.contentDocument;
//     if (!doc) return;

//     const root = doc.getElementById("root");
//     if (root) {
//       root.innerHTML =
//         generatedCode
//           .replaceAll("`", "")
//           .replaceAll("```html", "")
//           .replaceAll("```", "")
//           .replace("html", "") ?? "";
//     }
//   }, [generatedCode]);

//   // Element selection functionality
//   useEffect(() => {
//     if (!iframeRef.current) return;
//     const doc = iframeRef.current.contentDocument;
//     if (!doc) return;

//     let hoverEl: HTMLElement | null = null;
//     let selectedEl: HTMLElement | null = null;

//     const handleMouseOver = (e: MouseEvent) => {
//       if (selectedEl) return;
//       const target = e.target as HTMLElement;
//       if (hoverEl && hoverEl !== target) {
//         hoverEl.style.outline = "";
//       }
//       hoverEl = target;
//       hoverEl.style.outline = "2px dotted blue";
//     };

//     const handleMouseOut = (e: MouseEvent) => {
//       if (selectedEl) return;
//       if (hoverEl) {
//         hoverEl.style.outline = "";
//         hoverEl = null;
//       }
//     };

//     const handleClick = (e: MouseEvent) => {
//       e.preventDefault();
//       e.stopPropagation();
//       const target = e.target as HTMLElement;

//       if (selectedEl && selectedEl !== target) {
//         selectedEl.style.outline = "";
//         selectedEl.removeAttribute("contenteditable");
//       }

//       selectedEl = target;
//       selectedEl.style.outline = "2px solid red";
//       selectedEl.setAttribute("contenteditable", "true");
//       selectedEl.focus();
//       console.log("Selected element:", selectedEl);
//       setSelectedElement(selectedEl);
//     };

//     const handleBlur = () => {
//       if (selectedEl) {
//         console.log("Final edited element:", selectedEl.outerHTML);
//       }
//     };

//     const handleKeyDown = (e: KeyboardEvent) => {
//       if (e.key === "Escape" && selectedEl) {
//         selectedEl.style.outline = "";
//         selectedEl.removeAttribute("contenteditable");
//         selectedEl.removeEventListener("blur", handleBlur);
//         selectedEl = null;
//       }
//     };

//     doc.body?.addEventListener("mouseover", handleMouseOver);
//     doc.body?.addEventListener("mouseout", handleMouseOut);
//     doc.body?.addEventListener("click", handleClick);
//     doc?.addEventListener("keydown", handleKeyDown);

//     // Cleanup on unmount
//     return () => {
//       doc.body?.removeEventListener("mouseover", handleMouseOver);
//       doc.body?.removeEventListener("mouseout", handleMouseOut);
//       doc.body?.removeEventListener("click", handleClick);
//       doc?.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [generatedCode]); // Re-attach listeners when content changes

//   return (
//     <div className="flex gap-2 w-full">
//       <div className="p-5 w-full flex items-center flex-col">
//         <iframe
//           ref={iframeRef}
//           className={`${
//             selectedScreenSize == "web" ? "w-full" : "w-130"
//           } h-[600px] border-2 rounded-xl`}
//           sandbox="allow-scripts allow-same-origin"
//         />
//         <WebPageTools
//           selectedScreenSize={selectedScreenSize}
//           setSelectedScreenSize={(v: string) => setSelectedScreenSize(v)}
//           generatedCode={generatedCode}
//         />
//       </div>
//       {/* Setting Section */}
//       {/* ElementSettingSection */}

//       <ElementSettingSection
//         //@ts-ignore
//         selectedEl={selectedElement}
//         clearSelection={() => setSelectedElement(null)} // ✅ Pass a function
//       />
//     </div>
//   );
// }

// export default WebsiteDesign;
"use client";

import React, { useContext, useEffect, useRef, useState } from "react";
import WebPageTools from "./WebPageTools";
import ElementSettingSection from "./ElementSettingSection";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { useParams, useSearchParams } from "next/navigation";
import ImageSettingSection from "./ImageSettingSection";
import { OnSaveContext } from "@/context/OnSaveContext";

type Props = {
  generatedCode: string;
  onCodeUpdate?: (newCode: string) => void;
};

function WebsiteDesign({ generatedCode, onCodeUpdate }: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { onSaveData, setOnSaveData } = useContext(OnSaveContext);
  const [selectedScreenSize, setSelectedScreenSize] = useState("web");
  const [selectedElement, setSelectedElement] = useState<HTMLElement | null>(
    null
  );
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const { projectId } = useParams();
  const params = useSearchParams();
  const frameId = params.get("frameId");

  // Initialize iframe shell once
  useEffect(() => {
    if (!iframeRef.current) return;

    const doc = iframeRef.current.contentDocument;
    if (!doc) return;

    doc.open();
    doc.write(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="AI Website Builder - Modern TailwindCSS + Flowbite Template">
    <title>AI Website Builder</title>
   
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
   
    <!-- Flowbite CSS -->
    <link href="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.css" rel="stylesheet">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.js"></script>
   
    <!-- Lucide -->
    <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
   
    <!-- Chart.js -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
   
    <!-- AOS -->
    <link href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css" rel="stylesheet">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js"></script>
   
    <!-- GSAP -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
   
    <!-- Lottie -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.11.2/lottie.min.js"></script>
   
    <!-- Swiper -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.js"></script>
   
    <!-- Tippy.js -->
    <link rel="stylesheet" href="https://unpkg.com/tippy.js@6/dist/tippy.css" />
    <script src="https://unpkg.com/@popperjs/core@2"></script>
    <script src="https://unpkg.com/tippy.js@6"></script>
</head>
<body id="root"></body>
</html>
    `);
    doc.close();
  }, []);

  // Update body only when code changes
  useEffect(() => {
    if (!iframeRef.current) return;

    const doc = iframeRef.current.contentDocument;
    if (!doc) return;

    const root = doc.getElementById("root");
    if (root) {
      root.innerHTML =
        generatedCode
          .replaceAll("`", "")
          .replaceAll("```html", "")
          .replaceAll("```", "")
          .replace("html", "") ?? "";
    }

    // Reset unsaved changes when new code loads
    setHasUnsavedChanges(false);
  }, [generatedCode]);

  // Element selection functionality
  useEffect(() => {
    if (!iframeRef.current) return;

    const doc = iframeRef.current.contentDocument;
    if (!doc) return;

    let hoverEl: HTMLElement | null = null;
    let selectedEl: HTMLElement | null = null;

    const handleMouseOver = (e: MouseEvent) => {
      if (selectedEl) return;
      const target = e.target as HTMLElement;

      if (hoverEl && hoverEl !== target) {
        hoverEl.style.outline = "";
      }

      hoverEl = target;
      hoverEl.style.outline = "2px dotted blue";
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (selectedEl) return;
      if (hoverEl) {
        hoverEl.style.outline = "";
        hoverEl = null;
      }
    };

    const handleClick = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const target = e.target as HTMLElement;

      if (selectedEl && selectedEl !== target) {
        selectedEl.style.outline = "";
        selectedEl.removeAttribute("contenteditable");
      }

      selectedEl = target;
      selectedEl.style.outline = "2px solid red";
      selectedEl.setAttribute("contenteditable", "true");
      selectedEl.focus();

      console.log("Selected element:", selectedEl);
      setSelectedElement(selectedEl);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedEl) {
        selectedEl.style.outline = "";
        selectedEl.removeAttribute("contenteditable");
        selectedEl = null;
        setSelectedElement(null);
      }
    };

    doc.body?.addEventListener("mouseover", handleMouseOver);
    doc.body?.addEventListener("mouseout", handleMouseOut);
    doc.body?.addEventListener("click", handleClick);
    doc?.addEventListener("keydown", handleKeyDown);

    // Cleanup on unmount
    return () => {
      doc.body?.removeEventListener("mouseover", handleMouseOver);
      doc.body?.removeEventListener("mouseout", handleMouseOut);
      doc.body?.removeEventListener("click", handleClick);
      doc?.removeEventListener("keydown", handleKeyDown);
    };
  }, [generatedCode]);

  // Handle style changes from ElementSettingSection
  const handleStyleChange = () => {
    setHasUnsavedChanges(true);
  };

  // Save the current iframe HTML to database
  const saveCurrentDesign = async (): Promise<void> => {
    if (!iframeRef.current) return;

    const doc = iframeRef.current.contentDocument;
    if (!doc) return;

    const root = doc.getElementById("root");
    if (!root) return;

    const currentHTML = root.innerHTML;

    console.log("=== SAVING DESIGN ===");
    console.log(
      "HTML being saved (first 500 chars):",
      currentHTML.substring(0, 500)
    );
    console.log("Selected element:", selectedElement);

    if (selectedElement?.tagName === "IMG") {
      console.log(
        "Selected image src:",
        (selectedElement as HTMLImageElement).src
      );
    }

    try {
      const result = await axios.put("/api/frames", {
        designCode: currentHTML,
        frameId: frameId,
        projectId: projectId,
      });

      console.log("Design saved:", result.data);
      toast.success("Changes saved successfully!");
      setHasUnsavedChanges(false);

      // ✅ Update parent's generatedCode state
      if (onCodeUpdate) {
        console.log("Updating parent's generatedCode after save");
        onCodeUpdate(currentHTML);
      }
    } catch (error) {
      console.error("Error saving design:", error);
      toast.error("Failed to save changes");
      throw error;
    }
  };

  useEffect(() => {
    onSaveData && onSaveCode();
  }, [onSaveData]);

  // const onSaveCode = async () => {
  //   if (iframeRef.current) {
  //     try {
  //       const iframeDoc =
  //         iframeRef.current.contentDocument ||
  //         iframeRef.current.contentWindow?.document;
  //       if (iframeDoc) {
  //         const cloneDoc = iframeDoc.documentElement.cloneNode(
  //           true
  //         ) as HTMLElement;
  //         // Remove All Outlines
  //         const AllEls = cloneDoc.querySelectorAll<HTMLElement>("*");
  //         AllEls.forEach((el) => {
  //           el.style.outline = "";
  //           el.style.cursor = "";
  //         });
  //         const html = cloneDoc.outerHTML;
  //         console.log("HTNL to Save:", html);

  //         const result = await axios.put("/api/frames", {
  //           designCode: html,
  //           frameId: frameId,
  //           projectId: projectId,
  //         });
  //         console.log("Code saved:", result.data);
  //         toast.success("Saved");
  //       }
  //     } catch (e) {}
  //   }
  // };

  const onSaveCode = async () => {
    if (iframeRef.current) {
      try {
        const iframeDoc =
          iframeRef.current.contentDocument ||
          iframeRef.current.contentWindow?.document;

        if (iframeDoc) {
          // Get only the body content, not the entire document
          const root = iframeDoc.getElementById("root");

          if (root) {
            const cloneRoot = root.cloneNode(true) as HTMLElement;

            // Remove All Outlines from cloned content
            const AllEls = cloneRoot.querySelectorAll<HTMLElement>("*");
            AllEls.forEach((el) => {
              el.style.outline = "";
              el.style.cursor = "";
            });

            const html = cloneRoot.innerHTML;
            console.log("HTML to Save:", html);

            const result = await axios.put("/api/frames", {
              designCode: html,
              frameId: frameId,
              projectId: projectId,
            });

            console.log("Code saved:", result.data);
            toast.success("Saved");

            // Update parent's generatedCode state
            if (onCodeUpdate) {
              onCodeUpdate(html);
            }
          }
        }
      } catch (e) {
        console.error("Error saving code:", e);
        toast.error("Failed to save");
      }
    }
  };

  return (
    <div className="flex gap-2 w-full">
      <div className="p-5 w-full flex items-center flex-col">
        {hasUnsavedChanges && (
          <div className="mb-4 p-3 bg-yellow-100 border border-yellow-400 rounded-lg flex items-center justify-between w-full">
            <span className="text-sm text-yellow-800">
              You have unsaved changes
            </span>
            <Button onClick={saveCurrentDesign} size="sm" variant="default">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        )}
        <iframe
          ref={iframeRef}
          className={`${
            selectedScreenSize == "web" ? "w-full" : "w-130"
          } h-[600px] border-2 rounded-xl`}
          sandbox="allow-scripts allow-same-origin"
        />
        <WebPageTools
          selectedScreenSize={selectedScreenSize}
          setSelectedScreenSize={(v: string) => setSelectedScreenSize(v)}
          generatedCode={generatedCode}
        />
      </div>

      {/* Setting Section - conditionally render based on element type */}
      {selectedElement?.tagName === "IMG" ? (
        <ImageSettingSection
          //@ts-ignore
          selectedEl={selectedElement}
          onStyleChange={handleStyleChange}
          onSaveDesign={saveCurrentDesign}
          onCodeUpdate={onCodeUpdate} // ✅ Pass the callback to ImageSettingSection
        />
      ) : selectedElement ? (
        <ElementSettingSection
          //@ts-ignore
          selectedEl={selectedElement}
          clearSelection={() => setSelectedElement(null)}
          onStyleChange={handleStyleChange}
        />
      ) : null}
    </div>
  );
}

export default WebsiteDesign;
