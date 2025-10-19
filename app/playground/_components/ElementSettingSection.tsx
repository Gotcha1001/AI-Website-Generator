// import { SwatchBook } from "lucide-react";
// import React from "react";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// type Props = {
//   selectedEl: HTMLElement;
//   clearSelection: () => void;
// };

// function ElementSettingSection({ selectedEl, clearSelection }: Props) {
//   const applyStyle = (property: string, value: string) => {
//     if (selectedEl) {
//       selectedEl.style[property as any] = value;
//     }
//   };
//   return (
//     <div className="w-96 shadow p-4">
//       <h2 className="gradient-title text-4xl hue-rotate flex items-center justify-center gap-3">
//         <SwatchBook className="text-white horizontal-rotate" />
//         Settings
//       </h2>
//       <label className="text-white text-sm">Font Size</label>
//       <Select
//         defaultValue={selectedEl?.style?.fontSize || "24px"}
//         onValueChange={(value) => applyStyle("fontSize", value)}
//       >
//         <SelectTrigger className="w-full text-white">
//           <SelectValue placeholder="Select Size" />
//         </SelectTrigger>
//         <SelectContent>
//           {[...Array(53)].map((item, index) => (
//             <SelectItem key={index} value={index + 12 + "px"}>
//               {index + 12}px
//             </SelectItem>
//           ))}
//         </SelectContent>
//       </Select>

//       <label className="text-white text-sm mt-3">Text Color</label>
//       <div>
//         <input
//           type="color"
//           className="w-[40px] h-[40px] rounded-lg"
//           onChange={(event) => applyStyle("color", event.target.value)}
//         />
//       </div>
//     </div>
//   );
// }

// export default ElementSettingSection;
// import { SwatchBook } from "lucide-react";
// import React, { useEffect, useState } from "react";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Input } from "@/components/ui/input";
// import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
// import { AlignLeft, AlignCenter, AlignRight } from "lucide-react";
// import { Button } from "@/components/ui/button";

// type Props = {
//   selectedEl: HTMLElement;
//   clearSelection: () => void;
// };

// function ElementSettingSection({ selectedEl, clearSelection }: Props) {
//   const [classes, setClasses] = useState<string[]>([]);
//   const [newClass, setNewClass] = useState("");
//   const [align, setAlign] = React.useState(selectedEl?.style.textAlign);

//   const applyStyle = (property: string, value: string) => {
//     if (selectedEl) {
//       selectedEl.style[property as any] = value;
//     }
//   };

//   // Update alignment style when toggled
//   React.useEffect(() => {
//     if (selectedEl && align) {
//       selectedEl.style.textAlign = align;
//     }
//   }, [align, selectedEl]);

//   // Keep in sync if element classes are modified elsewhere
//   useEffect(() => {
//     if (!selectedEl) return;

//     // set initial classes
//     const currentClasses = selectedEl.className
//       .split(" ")
//       .filter((c) => c.trim() !== "");
//     setClasses(currentClasses);

//     // watch for future class changes
//     const observer = new MutationObserver(() => {
//       const updated = selectedEl.className
//         .split(" ")
//         .filter((c) => c.trim() !== "");
//       setClasses(updated);
//     });

//     observer.observe(selectedEl, {
//       attributes: true,
//       attributeFilter: ["class"],
//     });
//     return () => observer.disconnect();
//   }, [selectedEl]);

//   // Remove a class
//   const removeClass = (cls: string) => {
//     const updated = classes.filter((c) => c !== cls);
//     setClasses(updated);
//     selectedEl.className = updated.join(" ");
//   };

//   // Add new class
//   const addClass = () => {
//     const trimmed = newClass.trim();
//     if (!trimmed) return;
//     if (!classes.includes(trimmed)) {
//       const updated = [...classes, trimmed];
//       setClasses(updated);
//       selectedEl.className = updated.join(" ");
//     }
//     setNewClass("");
//   };

//   return (
//     <div className="w-96 shadow p-4 space-y-4 overflow-auto h-[90vh] rounded-xl mt-2 mr-2">
//       <h2 className="flex gap-2 items-center font-bold">
//         <SwatchBook /> Settings
//       </h2>

//       {/* Font Size + Text Color inline */}
//       <div>
//         <div className="flex items-center gap-2">
//           <div className="flex-1">
//             <label className="text-sm">Font Size</label>
//             <Select
//               defaultValue={selectedEl?.style.fontSize || ""}
//               onValueChange={(value) => applyStyle("fontSize", value)}
//             >
//               <SelectTrigger>
//                 <SelectValue placeholder="Select Size" />
//               </SelectTrigger>
//               <SelectContent>
//                 {[...Array(33)].map((_, index) => (
//                   <SelectItem value={`${index + 12}px`} key={index}>
//                     {index + 12}px
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>

//           <div>
//             <label className="text-sm block">Text Color</label>
//             <input
//               type="color"
//               className="h-[40px] w-[40px] rounded-lg mt-1"
//               defaultValue={selectedEl?.style.color || "#ffffff"}
//               onChange={(event) => applyStyle("color", event.target.value)}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Text Alignment */}
//       <div>
//         <label className="text-sm mb-1 block">Text Alignment</label>
//         <ToggleGroup
//           type="single"
//           value={align}
//           onValueChange={setAlign}
//           className="bg-gray-100 rounded-lg p-1 inline-flex w-full justify-between"
//         >
//           <ToggleGroupItem
//             value="left"
//             className="p-2 rounded hover:bg-gray-200 flex-1"
//           >
//             <AlignLeft size={20} />
//           </ToggleGroupItem>
//           <ToggleGroupItem
//             value="center"
//             className="p-2 rounded hover:bg-gray-200 flex-1"
//           >
//             <AlignCenter size={20} />
//           </ToggleGroupItem>
//           <ToggleGroupItem
//             value="right"
//             className="p-2 rounded hover:bg-gray-200 flex-1"
//           >
//             <AlignRight size={20} />
//           </ToggleGroupItem>
//         </ToggleGroup>
//       </div>

//       {/* Background Color + Border Radius inline */}
//       <div className="flex items-center gap-2">
//         <div>
//           <label className="text-sm block">Background</label>
//           <input
//             type="color"
//             className="h-[40px] w-[40px] rounded-lg mt-1"
//             defaultValue={selectedEl?.style.backgroundColor || "#ffffff"}
//             onChange={(event) =>
//               applyStyle("backgroundColor", event.target.value)
//             }
//           />
//         </div>

//         <div className="flex-1">
//           <label className="text-sm">Border Radius</label>
//           <input
//             type="text"
//             placeholder="e.g. 10px"
//             defaultValue={selectedEl?.style.borderRadius || ""}
//             onChange={(e) => applyStyle("borderRadius", e.target.value)}
//             className="mt-1"
//           />
//         </div>
//       </div>

//       {/* Padding */}
//       <div>
//         <label className="text-sm">Padding</label>
//         <input
//           type="text"
//           placeholder="e.g. 10px"
//           defaultValue={selectedEl?.style.padding || ""}
//           onChange={(e) => applyStyle("padding", e.target.value)}
//           className="mt-1"
//         />
//       </div>

//       {/* Margin */}
//       <div>
//         <label className="text-sm">Margin</label>
//         <input
//           type="text"
//           placeholder="e.g. 10px 10px"
//           defaultValue={selectedEl?.style.margin || ""}
//           onChange={(e) => applyStyle("margin", e.target.value)}
//           className="mt-1"
//         />
//       </div>

//       {/* === Class Manager === */}
//       <div>
//         <label className="text-sm font-medium">Classes</label>
//         <div className="mt-2 flex flex-wrap gap-2">
//           {/* Existing classes as removable chips */}
//           {classes.length > 0 ? (
//             <div className="flex flex-wrap gap-1 px-2 py-1 text-sm rounded-full bg-gray-100 border">
//               {classes.map((cls) => (
//                 <span
//                   key={cls}
//                   className="flex text-xs items-center gap-1 px-2 py-1 text-sm rounded-full bg-gray-100 border"
//                 >
//                   {cls}
//                   <button
//                     onClick={() => removeClass(cls)}
//                     className="ml-1 text-red-500 hover:text-red-700"
//                   >
//                     ×
//                   </button>
//                 </span>
//               ))}
//             </div>
//           ) : (
//             <span className="text-gray-400 text-sm">No classes applied</span>
//           )}
//         </div>

//         {/* Add new class input */}
//         <div className="flex gap-2 mt-3">
//           <Input
//             value={newClass}
//             onChange={(e) => setNewClass(e.target.value)}
//             placeholder="Add class..."
//           />
//           <button type="button" onClick={addClass}>
//             Add
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ElementSettingSection;

import { SwatchBook } from "lucide-react";
import React, { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { AlignLeft, AlignCenter, AlignRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  selectedEl: HTMLElement | null;
  clearSelection: () => void;
  onStyleChange?: () => void;
};

// Common Tailwind class suggestions
const tailwindSuggestions = [
  { category: "Spacing", classes: ["p-4", "p-8", "m-4", "m-8", "mx-auto"] },
  {
    category: "Colors",
    classes: ["bg-blue-500", "bg-gray-100", "text-white", "text-gray-800"],
  },
  {
    category: "Layout",
    classes: ["flex", "grid", "block", "hidden", "inline-block"],
  },
  {
    category: "Sizing",
    classes: ["w-full", "h-full", "max-w-md", "min-h-screen"],
  },
  {
    category: "Borders",
    classes: ["border", "rounded-lg", "rounded-full", "border-2"],
  },
  {
    category: "Effects",
    classes: ["shadow-lg", "hover:shadow-xl", "transition-all"],
  },
];

function ElementSettingSection({
  selectedEl,
  clearSelection,
  onStyleChange,
}: Props) {
  const [classes, setClasses] = useState<string[]>([]);
  const [newClass, setNewClass] = useState("");
  const [align, setAlign] = React.useState(
    selectedEl?.style.textAlign || "left"
  );
  const [showSuggestions, setShowSuggestions] = useState(false);

  const applyStyle = (property: string, value: string) => {
    if (selectedEl) {
      selectedEl.style[property as any] = value;
      onStyleChange?.();
    }
  };

  // Update alignment style when toggled
  React.useEffect(() => {
    if (selectedEl && align) {
      selectedEl.style.textAlign = align;
      onStyleChange?.();
    }
  }, [align, selectedEl]);

  // Keep in sync if element classes are modified elsewhere
  useEffect(() => {
    if (!selectedEl) return;

    // set initial classes
    const currentClasses = selectedEl.className
      .split(" ")
      .filter((c) => c.trim() !== "");
    setClasses(currentClasses);

    // Set initial alignment
    setAlign(selectedEl.style.textAlign || "left");

    // watch for future class changes
    const observer = new MutationObserver(() => {
      const updated = selectedEl.className
        .split(" ")
        .filter((c) => c.trim() !== "");
      setClasses(updated);
    });

    observer.observe(selectedEl, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, [selectedEl]);

  // Remove a class
  const removeClass = (cls: string) => {
    if (!selectedEl) return;
    const updated = classes.filter((c) => c !== cls);
    setClasses(updated);
    selectedEl.className = updated.join(" ");
    onStyleChange?.();
  };

  // Add new class
  const addClass = (classToAdd?: string) => {
    if (!selectedEl) return;
    const trimmed = (classToAdd || newClass).trim();
    if (!trimmed) return;
    if (!classes.includes(trimmed)) {
      const updated = [...classes, trimmed];
      setClasses(updated);
      selectedEl.className = updated.join(" ");
      onStyleChange?.();
    }
    setNewClass("");
  };

  // Add suggestion directly
  const addSuggestion = (suggestion: string) => {
    addClass(suggestion);
  };

  if (!selectedEl) {
    return (
      <div className="w-96 shadow p-4 space-y-4 overflow-auto h-[90vh] rounded-xl mt-2 mr-2">
        <p className="text-gray-400 text-center">Select an element to edit</p>
      </div>
    );
  }

  return (
    <div className="w-96 shadow p-4 space-y-4 overflow-auto h-[90vh] rounded-xl mt-2 mr-2">
      <div className="flex justify-between items-center">
        <h2 className="flex gap-2 items-center font-bold">
          <SwatchBook /> Settings
        </h2>
        <Button variant="outline" size="sm" onClick={clearSelection}>
          Clear Selection
        </Button>
      </div>

      {/* Font Size + Text Color inline */}
      <div>
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <label className="text-sm text-white">Font Size</label>
            <Select
              defaultValue={selectedEl?.style.fontSize || ""}
              onValueChange={(value) => applyStyle("fontSize", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Size" />
              </SelectTrigger>
              <SelectContent>
                {[...Array(33)].map((_, index) => (
                  <SelectItem value={`${index + 12}px`} key={index}>
                    {index + 12}px
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm block text-white">Text Color</label>
            <input
              type="color"
              className="h-[40px] w-[40px] rounded-lg mt-1"
              defaultValue={selectedEl?.style.color || "#000000"}
              onChange={(event) => applyStyle("color", event.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Text Alignment */}
      <div>
        <label className="text-sm mb-1 block text-white">Text Alignment</label>
        <ToggleGroup
          type="single"
          value={align}
          onValueChange={setAlign}
          className="bg-gray-100 rounded-lg p-1 inline-flex w-full justify-between"
        >
          <ToggleGroupItem
            value="left"
            className="p-2 rounded hover:bg-gray-200 flex-1"
          >
            <AlignLeft size={20} />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="center"
            className="p-2 rounded hover:bg-gray-200 flex-1"
          >
            <AlignCenter size={20} />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="right"
            className="p-2 rounded hover:bg-gray-200 flex-1"
          >
            <AlignRight size={20} />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {/* Background Color + Border Radius inline */}
      <div className="flex items-center gap-2">
        <div>
          <label className="text-sm block text-white">Background</label>
          <input
            type="color"
            className="h-[40px] w-[40px] rounded-lg mt-1"
            defaultValue={selectedEl?.style.backgroundColor || "#ffffff"}
            onChange={(event) =>
              applyStyle("backgroundColor", event.target.value)
            }
          />
        </div>
        <div className="flex-1">
          <label className="text-sm text-white">Border Radius</label>
          <Input
            type="text"
            placeholder="e.g. 10px"
            defaultValue={selectedEl?.style.borderRadius || ""}
            onChange={(e) => applyStyle("borderRadius", e.target.value)}
            className="mt-1 text-white"
          />
        </div>
      </div>

      {/* Padding */}
      <div>
        <label className="text-sm text-white">Padding</label>
        <Input
          type="text"
          placeholder="e.g. 10px"
          defaultValue={selectedEl?.style.padding || ""}
          onChange={(e) => applyStyle("padding", e.target.value)}
          className="mt-1 text-white"
        />
      </div>

      {/* Margin */}
      <div>
        <label className="text-sm text-white">Margin</label>
        <Input
          type="text"
          placeholder="e.g. 10px 10px"
          defaultValue={selectedEl?.style.margin || ""}
          onChange={(e) => applyStyle("margin", e.target.value)}
          className="mt-1 text-white"
        />
      </div>

      {/* === Class Manager === */}
      <div>
        <label className="text-sm font-medium text-white">Classes</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {/* Existing classes as removable chips */}
          {classes.length > 0 ? (
            <div className="flex flex-wrap gap-1 w-full">
              {classes.map((cls) => (
                <span
                  key={cls}
                  className="flex text-xs items-center gap-1 px-2 py-1 rounded-full bg-blue-100 border border-blue-300"
                >
                  {cls}
                  <button
                    onClick={() => removeClass(cls)}
                    className="ml-1 text-red-500 hover:text-red-700 font-bold"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <span className="text-gray-400 text-sm">No classes applied</span>
          )}
        </div>

        {/* Add new class input */}
        <div className="flex gap-2 mt-3">
          <Input
            value={newClass}
            onChange={(e) => setNewClass(e.target.value)}
            placeholder="Add class..."
            className="text-white"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addClass();
              }
            }}
          />
          <Button type="button" onClick={() => addClass()}>
            Add
          </Button>
        </div>

        {/* Toggle suggestions */}
        <Button
          variant="outline"
          size="sm"
          className="w-full mt-2"
          onClick={() => setShowSuggestions(!showSuggestions)}
        >
          {showSuggestions ? "Hide" : "Show"} Tailwind Suggestions
        </Button>

        {/* Tailwind Class Suggestions */}
        {showSuggestions && (
          <div className="mt-3 space-y-3 max-h-64 overflow-y-auto border rounded-lg p-3 bg-gray-50">
            {tailwindSuggestions.map((group) => (
              <div key={group.category}>
                <h4 className="text-xs font-semibold text-gray-600 mb-1">
                  {group.category}
                </h4>
                <div className="flex flex-wrap gap-1">
                  {group.classes.map((cls) => (
                    <button
                      key={cls}
                      onClick={() => addSuggestion(cls)}
                      disabled={classes.includes(cls)}
                      className={`text-xs px-2 py-1 rounded border transition-colors ${
                        classes.includes(cls)
                          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                          : "bg-white hover:bg-blue-50 border-gray-300 hover:border-blue-400"
                      }`}
                    >
                      {cls}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ElementSettingSection;
