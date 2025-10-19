// "use client";
// import React, { useRef, useState } from "react";
// import {
//   Image as ImageIcon,
//   Crop,
//   Expand,
//   Image as ImageUpscale,
//   ImageMinus,
//   Loader2Icon,
// } from "lucide-react";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";
// import ImageKit from "imagekit";

// type Props = {
//   selectedEl?: HTMLImageElement | null;
// };

// const transformOptions = [
//   { label: "Smart Crop", value: "smartcrop", icon: <Crop /> },
//   { label: "Resize", value: "resize", icon: <Expand /> },
//   { label: "Upscale", value: "upscale", icon: <ImageUpscale /> },
//   { label: "BG Remove", value: "bgremove", icon: <ImageMinus /> },
// ];

// const imagekit = new ImageKit({
//   publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
//   privateKey: process.env.NEXT_PUBLIC_IMAGEKIT_PRIVATE_KEY!,
//   urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
// });

// function ImageSettingSection({ selectedEl }: Props) {
//   const [altText, setAltText] = useState(selectedEl?.alt || "");
//   const [width, setWidth] = useState<number>(selectedEl?.width || 300);
//   const [height, setHeight] = useState<number>(selectedEl?.height || 200);
//   const [selectedImage, setSelectedImage] = useState<File>();
//   const [loading, setLoading] = useState(false);
//   const [borderRadius, setBorderRadius] = useState(
//     selectedEl?.style?.borderRadius || "0px"
//   );
//   const [preview, setPreview] = useState(selectedEl?.src || "");
//   const [activeTransforms, setActiveTransforms] = useState<string[]>([]);
//   const fileInputRef = useRef<HTMLInputElement | null>(null);

//   // Toggle transform
//   const toggleTransform = (value: string) => {
//     setActiveTransforms((prev) =>
//       prev.includes(value) ? prev.filter((t) => t !== value) : [...prev, value]
//     );
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setSelectedImage(file);
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setPreview(reader.result as string);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const saveUploadedFile = async () => {
//     if (selectedImage) {
//       setLoading(true);
//       const imageRef = await imagekit.upload({
//         //@ts-ignore
//         file: selectedImage,
//         fileName: Date.now() + ".png",
//         isPublished: true,
//       });
//       console.log(imageRef);
//       //@ts-ignore
//       selectedEl.setAttribute("src", imageRef?.url);
//       setLoading(false);
//     }
//   };

//   const openFileDialog = () => {
//     fileInputRef.current?.click();
//   };

//   return (
//     <div className="w-96 shadow p-4 space-y-4">
//       <h2 className="flex gap-2 items-center font-bold">
//         <ImageIcon /> Image Settings
//       </h2>

//       {/* Preview (clickable) */}
//       <div className="flex justify-center">
//         <img
//           src={preview}
//           alt={altText}
//           className="max-h-40 object-contain border rounded cursor-pointer hover:opacity-80"
//           onClick={openFileDialog}
//         />
//       </div>

//       {/* Hidden file input */}
//       <input
//         type="file"
//         accept="image/*"
//         className="hidden"
//         ref={fileInputRef}
//         onChange={handleFileChange}
//       />

//       {/* Upload Button */}
//       <Button
//         type="button"
//         variant="outline"
//         className="w-full"
//         onClick={saveUploadedFile}
//         disabled={loading}
//       >
//         {loading && <Loader2Icon className="animate-pulse" />}
//         Upload Image
//       </Button>

//       {/* Alt text */}
//       <div>
//         <label className="text-sm">Prompt</label>
//         <Input
//           type="text"
//           value={altText}
//           onChange={(e) => setAltText(e.target.value)}
//           placeholder="Enter alt text"
//           className="mt-1"
//         />
//       </div>

//       <Button className="w-full">Generate AI Image</Button>

//       {/* Transform Buttons */}
//       <div>
//         <label className="text-sm mb-1 block">AI Transform</label>
//         <div className="flex gap-2 flex-wrap">
//           <TooltipProvider>
//             {transformOptions.map((opt) => {
//               const applied = activeTransforms.includes(opt.value);
//               return (
//                 <Tooltip key={opt.value}>
//                   <TooltipTrigger asChild>
//                     <Button
//                       type="button"
//                       variant={applied ? "default" : "outline"}
//                       className="flex items-center justify-center p-2"
//                       onClick={() => toggleTransform(opt.value)}
//                     >
//                       {opt.icon}
//                     </Button>
//                   </TooltipTrigger>
//                   <TooltipContent>
//                     {opt.label} {applied && "(Applied)"}
//                   </TooltipContent>
//                 </Tooltip>
//               );
//             })}
//           </TooltipProvider>
//         </div>
//       </div>

//       {/* Conditional Resize Inputs */}
//       {activeTransforms.includes("resize") && (
//         <div className="flex gap-2">
//           <div className="flex-1">
//             <label className="text-sm">Width</label>
//             <input
//               type="number"
//               value={width}
//               onChange={(e) => setWidth(Number(e.target.value))}
//               className="mt-1"
//             />
//           </div>
//           <div className="flex-1">
//             <label className="text-sm">Height</label>
//             <input
//               type="number"
//               value={height}
//               onChange={(e) => setHeight(Number(e.target.value))}
//               className="mt-1"
//             />
//           </div>
//         </div>
//       )}

//       {/* Border Radius */}
//       <div>
//         <label className="text-sm">Border Radius</label>
//         <input
//           type="text"
//           value={borderRadius}
//           onChange={(e) => setBorderRadius(e.target.value)}
//           placeholder="e.g. 8px or 50%"
//           className="mt-1"
//         />
//       </div>
//     </div>
//   );
// }

// export default ImageSettingSection;

// Updated ImageSettingSection.tsx with proper save functionality

// Updated ImageSettingSection.tsx with proper save functionality

// "use client";

// import React, { useRef, useState, useEffect } from "react";
// import {
//   Image as ImageIcon,
//   Crop,
//   Expand,
//   Image as ImageUpscale,
//   ImageMinus,
//   Loader2Icon,
// } from "lucide-react";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";
// import ImageKit from "imagekit";
// import { toast } from "sonner";

// type Props = {
//   selectedEl?: HTMLImageElement | null;
//   onStyleChange?: () => void;
// };

// const transformOptions = [
//   { label: "Smart Crop", value: "smartcrop", icon: <Crop /> },
//   { label: "Resize", value: "resize", icon: <Expand /> },
//   { label: "Upscale", value: "upscale", icon: <ImageUpscale /> },
//   { label: "BG Remove", value: "bgremove", icon: <ImageMinus /> },
// ];

// const imagekit = new ImageKit({
//   publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
//   privateKey: process.env.NEXT_PUBLIC_IMAGEKIT_PRIVATE_KEY!,
//   urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
// });

// function ImageSettingSection({ selectedEl, onStyleChange }: Props) {
//   const [altText, setAltText] = useState(selectedEl?.alt || "");
//   const [width, setWidth] = useState<number>(selectedEl?.width || 300);
//   const [height, setHeight] = useState<number>(selectedEl?.height || 200);
//   const [selectedImage, setSelectedImage] = useState<File>();
//   const [loading, setLoading] = useState(false);
//   const [borderRadius, setBorderRadius] = useState(
//     selectedEl?.style?.borderRadius || "0px"
//   );
//   const [preview, setPreview] = useState(selectedEl?.src || "");
//   const [activeTransforms, setActiveTransforms] = useState<string[]>([]);
//   const fileInputRef = useRef<HTMLInputElement | null>(null);

//   // Update preview when selectedEl changes
//   useEffect(() => {
//     if (selectedEl) {
//       setPreview(selectedEl.src);
//       setAltText(selectedEl.alt || "");
//       setBorderRadius(selectedEl.style?.borderRadius || "0px");
//       console.log("Selected image element:", {
//         src: selectedEl.src,
//         alt: selectedEl.alt,
//         element: selectedEl,
//       });
//     }
//   }, [selectedEl]);

//   // Toggle transform
//   const toggleTransform = (value: string) => {
//     setActiveTransforms((prev) =>
//       prev.includes(value) ? prev.filter((t) => t !== value) : [...prev, value]
//     );
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setSelectedImage(file);
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setPreview(reader.result as string);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const saveUploadedFile = async () => {
//     if (!selectedImage || !selectedEl) {
//       toast.error("No image selected");
//       console.error("Missing:", { selectedImage, selectedEl });
//       return;
//     }

//     console.log("Starting upload process...");
//     console.log("Selected element before upload:", selectedEl);
//     console.log("Current src:", selectedEl.src);

//     setLoading(true);

//     try {
//       // Convert File to base64 for ImageKit
//       const fileReader = new FileReader();

//       fileReader.onloadend = async () => {
//         try {
//           const base64String = fileReader.result as string;
//           console.log("File converted to base64, uploading to ImageKit...");

//           const imageRef: any = await imagekit.upload({
//             file: base64String,
//             fileName: Date.now() + ".png",
//             useUniqueFileName: true,
//           });

//           console.log("Image uploaded successfully:", imageRef);

//           // Update the src attribute
//           if (imageRef?.url) {
//             console.log("Setting new src:", imageRef.url);
//             console.log("Element before update:", selectedEl.outerHTML);

//             // Update the src attribute
//             selectedEl.src = imageRef.url;
//             selectedEl.setAttribute("src", imageRef.url);

//             console.log("Element after update:", selectedEl.outerHTML);
//             console.log("New src value:", selectedEl.src);

//             setPreview(imageRef.url);

//             // CRITICAL: Trigger the save mechanism
//             if (onStyleChange) {
//               console.log("Triggering onStyleChange callback");
//               onStyleChange();
//             }

//             toast.success(
//               "Image uploaded and applied! Click 'Save Changes' to persist."
//             );
//           } else {
//             toast.error("Failed to get image URL");
//             console.error("No URL in imageRef:", imageRef);
//           }

//           setLoading(false);
//         } catch (uploadError) {
//           console.error("Error uploading image:", uploadError);
//           toast.error("Failed to upload image");
//           setLoading(false);
//         }
//       };

//       fileReader.onerror = () => {
//         toast.error("Failed to read file");
//         console.error("FileReader error");
//         setLoading(false);
//       };

//       // Read the file as base64
//       fileReader.readAsDataURL(selectedImage);
//     } catch (error) {
//       console.error("Error processing image:", error);
//       toast.error("Failed to process image");
//       setLoading(false);
//     }
//   };

//   const openFileDialog = () => {
//     fileInputRef.current?.click();
//   };

//   // Apply alt text changes
//   const applyAltText = () => {
//     if (selectedEl) {
//       selectedEl.setAttribute("alt", altText);
//       selectedEl.alt = altText;
//       if (onStyleChange) {
//         onStyleChange();
//       }
//       toast.success("Alt text updated!");
//     }
//   };

//   // Apply border radius changes
//   const applyBorderRadius = () => {
//     if (selectedEl) {
//       selectedEl.style.borderRadius = borderRadius;
//       if (onStyleChange) {
//         onStyleChange();
//       }
//       toast.success("Border radius updated!");
//     }
//   };

//   return (
//     <div className="w-96 shadow p-4 space-y-4 h-[90vh] overflow-auto">
//       <h2 className="flex gap-2 items-center font-bold">
//         <ImageIcon /> Image Settings
//       </h2>

//       {/* Debug info */}
//       <div className="text-xs text-gray-500 p-2 bg-gray-100 rounded">
//         <div>Current src: {selectedEl?.src?.substring(0, 50)}...</div>
//         <div>Preview: {preview?.substring(0, 50)}...</div>
//       </div>

//       {/* Preview (clickable) */}
//       <div className="flex justify-center">
//         <img
//           src={preview}
//           alt={altText}
//           className="max-h-40 object-contain border rounded cursor-pointer hover:opacity-80"
//           onClick={openFileDialog}
//         />
//       </div>

//       {/* Hidden file input */}
//       <input
//         type="file"
//         accept="image/*"
//         className="hidden"
//         ref={fileInputRef}
//         onChange={handleFileChange}
//       />

//       {/* Upload Button */}
//       <Button
//         type="button"
//         variant="outline"
//         className="w-full"
//         onClick={saveUploadedFile}
//         disabled={loading || !selectedImage}
//       >
//         {loading && <Loader2Icon className="animate-pulse mr-2" />}
//         Upload Image
//       </Button>

//       {/* Alt text */}
//       <div>
//         <label className="text-sm">Alt Text / Prompt</label>
//         <div className="flex gap-2 mt-1">
//           <Input
//             type="text"
//             value={altText}
//             onChange={(e) => setAltText(e.target.value)}
//             placeholder="Enter alt text"
//           />
//           <Button onClick={applyAltText} size="sm">
//             Apply
//           </Button>
//         </div>
//       </div>

//       <Button className="w-full">Generate AI Image</Button>

//       {/* Transform Buttons */}
//       <div>
//         <label className="text-sm mb-1 block">AI Transform</label>
//         <div className="flex gap-2 flex-wrap">
//           <TooltipProvider>
//             {transformOptions.map((opt) => {
//               const applied = activeTransforms.includes(opt.value);
//               return (
//                 <Tooltip key={opt.value}>
//                   <TooltipTrigger asChild>
//                     <Button
//                       type="button"
//                       variant={applied ? "default" : "outline"}
//                       className="flex items-center justify-center p-2"
//                       onClick={() => toggleTransform(opt.value)}
//                     >
//                       {opt.icon}
//                     </Button>
//                   </TooltipTrigger>
//                   <TooltipContent>
//                     {opt.label} {applied && "(Applied)"}
//                   </TooltipContent>
//                 </Tooltip>
//               );
//             })}
//           </TooltipProvider>
//         </div>
//       </div>

//       {/* Conditional Resize Inputs */}
//       {activeTransforms.includes("resize") && (
//         <div className="flex gap-2">
//           <div className="flex-1">
//             <label className="text-sm">Width</label>
//             <Input
//               type="number"
//               value={width}
//               onChange={(e) => setWidth(Number(e.target.value))}
//               className="mt-1"
//             />
//           </div>
//           <div className="flex-1">
//             <label className="text-sm">Height</label>
//             <Input
//               type="number"
//               value={height}
//               onChange={(e) => setHeight(Number(e.target.value))}
//               className="mt-1"
//             />
//           </div>
//         </div>
//       )}

//       {/* Border Radius */}
//       <div>
//         <label className="text-sm">Border Radius</label>
//         <div className="flex gap-2 mt-1">
//           <Input
//             type="text"
//             value={borderRadius}
//             onChange={(e) => setBorderRadius(e.target.value)}
//             placeholder="e.g. 8px or 50%"
//           />
//           <Button onClick={applyBorderRadius} size="sm">
//             Apply
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ImageSettingSection;
// playground/_components/ImageSettingSection.tsx
// "use client";

// import React, { useRef, useState, useEffect } from "react";
// import {
//   Image as ImageIcon,
//   Crop,
//   Expand,
//   Image as ImageUpscale,
//   ImageMinus,
//   Loader2Icon,
// } from "lucide-react";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";
// import ImageKit from "imagekit";
// import { toast } from "sonner";

// type Props = {
//   selectedEl?: HTMLImageElement | null;
//   onStyleChange?: () => void;
//   onSaveDesign?: () => Promise<void | string>;
//   onCodeUpdate?: (newCode: string) => void;
// };

// const transformOptions = [
//   { label: "Smart Crop", value: "smartcrop", icon: <Crop /> },
//   { label: "Resize", value: "resize", icon: <Expand /> },
//   { label: "Upscale", value: "upscale", icon: <ImageUpscale /> },
//   { label: "BG Remove", value: "bgremove", icon: <ImageMinus /> },
// ];

// const imagekit = new ImageKit({
//   publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
//   privateKey: process.env.NEXT_PUBLIC_IMAGEKIT_PRIVATE_KEY!,
//   urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
// });

// function ImageSettingSection({
//   selectedEl,
//   onStyleChange,
//   onSaveDesign,
//   onCodeUpdate,
// }: Props) {
//   const [altText, setAltText] = useState(selectedEl?.alt || "");
//   const [width, setWidth] = useState<number>(selectedEl?.width || 300);
//   const [height, setHeight] = useState<number>(selectedEl?.height || 200);
//   const [selectedImage, setSelectedImage] = useState<File>();
//   const [loading, setLoading] = useState(false);
//   const [borderRadius, setBorderRadius] = useState(
//     selectedEl?.style?.borderRadius || "0px"
//   );
//   const [preview, setPreview] = useState(selectedEl?.src || "");
//   const [activeTransforms, setActiveTransforms] = useState<string[]>([]);
//   const fileInputRef = useRef<HTMLInputElement | null>(null);

//   // Update preview when selectedEl changes
//   useEffect(() => {
//     if (selectedEl) {
//       setPreview(selectedEl.src);
//       setAltText(selectedEl.alt || "");
//       setBorderRadius(selectedEl.style?.borderRadius || "0px");
//       console.log("Selected image element:", {
//         src: selectedEl.src,
//         alt: selectedEl.alt,
//         element: selectedEl,
//       });
//     }
//   }, [selectedEl]);

//   // Toggle transform
//   const toggleTransform = (value: string) => {
//     setActiveTransforms((prev) =>
//       prev.includes(value) ? prev.filter((t) => t !== value) : [...prev, value]
//     );
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setSelectedImage(file);
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setPreview(reader.result as string);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const saveUploadedFile = async () => {
//     if (!selectedImage || !selectedEl) {
//       toast.error("No image selected");
//       console.error("Missing:", { selectedImage, selectedEl });
//       return;
//     }

//     console.log("Starting upload process...");
//     setLoading(true);

//     try {
//       const fileReader = new FileReader();
//       fileReader.onloadend = async () => {
//         try {
//           const base64String = fileReader.result as string;
//           console.log("File converted to base64, uploading to ImageKit...");

//           const imageRef: any = await imagekit.upload({
//             file: base64String,
//             fileName: Date.now() + ".png",
//             useUniqueFileName: true,
//           });

//           console.log("Image uploaded successfully:", imageRef);

//           if (imageRef?.url) {
//             const cleanUrl = imageRef.url;

//             console.log("=== UPDATING IMAGE IN IFRAME ===");
//             console.log("New URL:", cleanUrl);
//             console.log("Selected element before update:", selectedEl);

//             // ✅ Update the image element in multiple ways to ensure it takes effect
//             selectedEl.src = cleanUrl;
//             selectedEl.setAttribute("src", cleanUrl);
//             selectedEl.setAttribute("data-original-src", cleanUrl);

//             // ✅ Force the image to reload
//             const tempSrc = selectedEl.src;
//             selectedEl.src = "";
//             selectedEl.src = tempSrc;

//             // Update preview state
//             setPreview(cleanUrl);

//             console.log("Selected element after update:", {
//               src: selectedEl.src,
//               getAttribute: selectedEl.getAttribute("src"),
//             });

//             // Trigger the style change flag
//             if (onStyleChange) {
//               console.log("Triggering onStyleChange callback");
//               onStyleChange();
//             }

//             // ✅ Get the updated HTML from iframe BEFORE saving
//             const iframeDoc = selectedEl.ownerDocument;
//             const root = iframeDoc?.getElementById("root");

//             if (!root) {
//               console.error("Could not find root element in iframe");
//               toast.error("Failed to update design");
//               setLoading(false);
//               return;
//             }

//             const updatedHTML = root.innerHTML;
//             console.log(
//               "Updated HTML (first 500 chars):",
//               updatedHTML.substring(0, 500)
//             );

//             // ✅ FIRST: Update parent's generatedCode state with new image
//             if (onCodeUpdate) {
//               console.log("Updating parent's generatedCode with new image URL");
//               onCodeUpdate(updatedHTML);
//             }

//             // ✅ THEN: Save to database
//             if (onSaveDesign) {
//               console.log("Saving design to database...");
//               await onSaveDesign();
//               toast.success("Image uploaded and saved successfully!");
//             } else {
//               toast.success("Image uploaded! Click 'Save Changes' to persist.");
//             }

//             setLoading(false);
//             setSelectedImage(undefined);
//           } else {
//             toast.error("Failed to get image URL");
//             console.error("No URL in imageRef:", imageRef);
//             setLoading(false);
//           }
//         } catch (uploadError) {
//           console.error("Error uploading image:", uploadError);
//           toast.error("Failed to upload image");
//           setLoading(false);
//         }
//       };

//       fileReader.onerror = () => {
//         toast.error("Failed to read file");
//         console.error("FileReader error");
//         setLoading(false);
//       };

//       fileReader.readAsDataURL(selectedImage);
//     } catch (error) {
//       console.error("Error processing image:", error);
//       toast.error("Failed to process image");
//       setLoading(false);
//     }
//   };

//   const openFileDialog = () => {
//     fileInputRef.current?.click();
//   };

//   // Apply alt text changes
//   const applyAltText = () => {
//     if (selectedEl) {
//       selectedEl.setAttribute("alt", altText);
//       selectedEl.alt = altText;
//       if (onStyleChange) {
//         onStyleChange();
//       }
//       toast.success("Alt text updated!");
//     }
//   };

//   // Apply border radius changes
//   const applyBorderRadius = () => {
//     if (selectedEl) {
//       selectedEl.style.borderRadius = borderRadius;
//       if (onStyleChange) {
//         onStyleChange();
//       }
//       toast.success("Border radius updated!");
//     }
//   };

//   return (
//     <div className="w-96 shadow p-4 space-y-4 h-[90vh] overflow-auto">
//       <h2 className="flex gap-2 items-center font-bold">
//         <ImageIcon /> Image Settings
//       </h2>

//       {/* Debug info */}
//       <div className="text-xs text-gray-500 p-2 bg-gray-100 rounded">
//         <div>Current src: {selectedEl?.src?.substring(0, 50)}...</div>
//         <div>Preview: {preview?.substring(0, 50)}...</div>
//       </div>

//       {/* Preview (clickable) */}
//       <div className="flex justify-center">
//         <img
//           src={preview}
//           alt={altText}
//           className="max-h-40 object-contain border rounded cursor-pointer hover:opacity-80"
//           onClick={openFileDialog}
//         />
//       </div>

//       {/* Hidden file input */}
//       <input
//         type="file"
//         accept="image/*"
//         className="hidden"
//         ref={fileInputRef}
//         onChange={handleFileChange}
//       />

//       {/* Upload Button */}
//       <Button
//         type="button"
//         variant="outline"
//         className="w-full"
//         onClick={saveUploadedFile}
//         disabled={loading || !selectedImage}
//       >
//         {loading && <Loader2Icon className="animate-spin mr-2" />}
//         {loading ? "Uploading..." : "Upload Image"}
//       </Button>

//       {/* Alt text */}
//       <div>
//         <label className="text-sm">Alt Text / Prompt</label>
//         <div className="flex gap-2 mt-1">
//           <Input
//             type="text"
//             value={altText}
//             onChange={(e) => setAltText(e.target.value)}
//             placeholder="Enter alt text"
//           />
//           <Button onClick={applyAltText} size="sm">
//             Apply
//           </Button>
//         </div>
//       </div>

//       <Button className="w-full">Generate AI Image</Button>

//       {/* Transform Buttons */}
//       <div>
//         <label className="text-sm mb-1 block">AI Transform</label>
//         <div className="flex gap-2 flex-wrap">
//           <TooltipProvider>
//             {transformOptions.map((opt) => {
//               const applied = activeTransforms.includes(opt.value);
//               return (
//                 <Tooltip key={opt.value}>
//                   <TooltipTrigger asChild>
//                     <Button
//                       type="button"
//                       variant={applied ? "default" : "outline"}
//                       className="flex items-center justify-center p-2"
//                       onClick={() => toggleTransform(opt.value)}
//                     >
//                       {opt.icon}
//                     </Button>
//                   </TooltipTrigger>
//                   <TooltipContent>
//                     {opt.label} {applied && "(Applied)"}
//                   </TooltipContent>
//                 </Tooltip>
//               );
//             })}
//           </TooltipProvider>
//         </div>
//       </div>

//       {/* Conditional Resize Inputs */}
//       {activeTransforms.includes("resize") && (
//         <div className="flex gap-2">
//           <div className="flex-1">
//             <label className="text-sm">Width</label>
//             <Input
//               type="number"
//               value={width}
//               onChange={(e) => setWidth(Number(e.target.value))}
//               className="mt-1"
//             />
//           </div>
//           <div className="flex-1">
//             <label className="text-sm">Height</label>
//             <Input
//               type="number"
//               value={height}
//               onChange={(e) => setHeight(Number(e.target.value))}
//               className="mt-1"
//             />
//           </div>
//         </div>
//       )}

//       {/* Border Radius */}
//       <div>
//         <label className="text-sm">Border Radius</label>
//         <div className="flex gap-2 mt-1">
//           <Input
//             type="text"
//             value={borderRadius}
//             onChange={(e) => setBorderRadius(e.target.value)}
//             placeholder="e.g. 8px or 50%"
//           />
//           <Button onClick={applyBorderRadius} size="sm">
//             Apply
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ImageSettingSection;
"use client";
import React, { useRef, useState, useEffect } from "react";
import {
  Image as ImageIcon,
  Crop,
  Expand,
  Image as ImageUpscale,
  ImageMinus,
  Loader2Icon,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import ImageKit from "imagekit";
import { toast } from "sonner";

type Props = {
  selectedEl?: HTMLImageElement | null;
  onStyleChange?: () => void;
  onSaveDesign?: () => Promise<void | string>;
};

const transformOptions = [
  {
    label: "Smart Crop",
    value: "smartcrop",
    icon: <Crop />,
    transformation: "fo-auto",
  },
  {
    label: "Resize",
    value: "resize",
    icon: <Expand />,
    transformation: "e-dropshadow",
  },
  {
    label: "Upscale",
    value: "upscale",
    icon: <ImageUpscale />,
    transformation: "e-upscale",
  },
  {
    label: "BG Remove",
    value: "bgremove",
    icon: <ImageMinus />,
    transformation: "e-bgremove",
  },
];

const imagekit = new ImageKit({
  publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.NEXT_PUBLIC_IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
});

function ImageSettingSection({
  selectedEl,
  onStyleChange,
  onSaveDesign,
}: Props) {
  const [altText, setAltText] = useState(selectedEl?.alt || "");
  const [width, setWidth] = useState<number>(selectedEl?.width || 300);
  const [height, setHeight] = useState<number>(selectedEl?.height || 200);
  const [selectedImage, setSelectedImage] = useState<File>();
  const [loading, setLoading] = useState(false);
  const [borderRadius, setBorderRadius] = useState(
    selectedEl?.style?.borderRadius || "0px"
  );
  const [preview, setPreview] = useState(selectedEl?.src || "");
  const [activeTransforms, setActiveTransforms] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Polling function to wait for image availability
  const waitForImageAvailability = async (
    url: string,
    maxTries: number = 5,
    delayMs: number = 1000
  ): Promise<boolean> => {
    let tries = 0;
    while (tries < maxTries) {
      const status = await new Promise<"loaded" | "error">((resolve) => {
        const tempImg = new Image();
        tempImg.onload = () => resolve("loaded");
        tempImg.onerror = () => resolve("error");
        tempImg.src = url;
      });
      if (status === "loaded") {
        return true;
      }
      tries++;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
    return false;
  };

  // Update preview when selectedEl changes
  useEffect(() => {
    if (selectedEl) {
      setPreview(selectedEl.src);
      setAltText(selectedEl.alt || "");
      setBorderRadius(selectedEl.style?.borderRadius || "0px");
      console.log("Selected image element:", {
        src: selectedEl.src,
        alt: selectedEl.alt,
        element: selectedEl,
      });
    }
  }, [selectedEl]);

  // Toggle transform
  const toggleTransform = (value: string) => {
    setActiveTransforms((prev) =>
      prev.includes(value) ? prev.filter((t) => t !== value) : [...prev, value]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveUploadedFile = async () => {
    if (!selectedImage || !selectedEl) {
      toast.error("No image selected");
      console.error("Missing:", { selectedImage, selectedEl });
      return;
    }
    console.log("Starting upload process...");
    setLoading(true);
    try {
      const fileReader = new FileReader();
      fileReader.onloadend = async () => {
        try {
          const base64String = fileReader.result as string;
          console.log("File converted to base64, uploading to ImageKit...");
          const imageRef: any = await imagekit.upload({
            file: base64String,
            fileName: Date.now() + ".png",
            useUniqueFileName: true,
          });
          console.log("Image uploaded successfully:", imageRef);
          if (imageRef?.url) {
            const cleanUrl = imageRef.url;

            // Poll for image availability
            const isAvailable = await waitForImageAvailability(cleanUrl);
            if (!isAvailable) {
              toast.error(
                "Image uploaded but not immediately available. Try refreshing or uploading again."
              );
              setLoading(false);
              return;
            }

            // NEW: If wrapped in <picture>, replace with plain <img>
            let updatedEl = selectedEl;
            if (selectedEl.parentElement?.tagName === "PICTURE") {
              const picture = selectedEl.parentElement;
              const newImg = selectedEl.cloneNode(true) as HTMLImageElement;
              newImg.src = cleanUrl;
              newImg.setAttribute("src", cleanUrl);
              newImg.setAttribute("data-original-src", cleanUrl);
              picture.parentElement?.replaceChild(newImg, picture);
              updatedEl = newImg; // Update reference for further changes
              console.log("Replaced <picture> with plain <img>");
            } else {
              selectedEl.src = cleanUrl;
              selectedEl.setAttribute("src", cleanUrl + "?tr=");
              selectedEl.setAttribute("data-original-src", cleanUrl);
            }

            // Update preview
            setPreview(cleanUrl);

            // Trigger change and auto-save
            if (onStyleChange) {
              console.log("Triggering onStyleChange callback");
              onStyleChange();
            }
            if (onSaveDesign) {
              console.log("Auto-saving design after image upload...");
              await onSaveDesign();
              toast.success("Image uploaded and saved successfully!");
            } else {
              toast.success("Image uploaded! Click 'Save Changes' to persist.");
            }
            setLoading(false);
            setSelectedImage(undefined); // Clear selected image after upload
          } else {
            toast.error("Failed to get image URL");
            console.error("No URL in imageRef:", imageRef);
            setLoading(false);
          }
        } catch (uploadError) {
          console.error("Error uploading image:", uploadError);
          toast.error("Failed to upload image");
          setLoading(false);
        }
      };
      fileReader.onerror = () => {
        toast.error("Failed to read file");
        console.error("FileReader error");
        setLoading(false);
      };
      fileReader.readAsDataURL(selectedImage);
    } catch (error) {
      console.error("Error processing image:", error);
      toast.error("Failed to process image");
      setLoading(false);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  // Apply alt text changes
  const applyAltText = () => {
    if (selectedEl) {
      selectedEl.setAttribute("alt", altText);
      selectedEl.alt = altText;
      if (onStyleChange) {
        onStyleChange();
      }
      toast.success("Alt text updated!");
    }
  };

  // Apply border radius changes
  const applyBorderRadius = () => {
    if (selectedEl) {
      selectedEl.style.borderRadius = borderRadius;
      if (onStyleChange) {
        onStyleChange();
      }
      toast.success("Border radius updated!");
    }
  };

  const GenerateAiImage = () => {
    setLoading(true);
    const url = `https://ik.imagekit.io/daxmmbnlp/ik-genimg-prompt-${altText}/${Date.now()}.png?tr=`;
    setPreview(url);
    selectedEl?.setAttribute("src", url);
  };

  // const ApplyTransormation = (trValue: string) => {
  //   setLoading(true);

  //   if (!preview.includes(trValue)) {
  //     const url = preview + trValue + ",";
  //     setPreview(url);
  //     selectedEl?.setAttribute("src", url);
  //   } else {
  //     const url = preview.replaceAll(trValue + ",", "");
  //     setPreview(url);
  //     selectedEl?.setAttribute("src", url);
  //   }
  // };

  const ApplyTransormation = (trValue: string, transformKey: string) => {
    setLoading(true);

    if (!preview.includes(trValue)) {
      // Add transformation
      const url = preview + trValue + ",";
      setPreview(url);
      selectedEl?.setAttribute("src", url);
      setActiveTransforms((prev) => [...prev, transformKey]);
      toast.success("Transformation applied!");
    } else {
      // Remove transformation
      const url = preview.replaceAll(trValue + ",", "");
      setPreview(url);
      selectedEl?.setAttribute("src", url);
      setActiveTransforms((prev) => prev.filter((t) => t !== transformKey));
      toast.success("Transformation removed!");
    }

    if (onStyleChange) {
      onStyleChange();
    }
  };

  return (
    <div className="w-96 shadow p-4 space-y-4 h-[90vh] overflow-auto">
      <h2 className="flex gap-2 items-center font-bold text-white">
        <ImageIcon className="text-white" /> Image Settings
      </h2>
      {/* Debug info */}
      {/* <div className="text-xs text-gray-500 p-2 bg-gray-100 rounded">
        <div>Current src: {selectedEl?.src?.substring(0, 50)}...</div>
        <div>Preview: {preview?.substring(0, 50)}...</div>
      </div> */}
      {/* Preview (clickable) */}
      <div className="flex justify-center">
        <img
          src={preview}
          alt={altText}
          className="max-h-40 object-contain border rounded cursor-pointer hover:opacity-80"
          onClick={openFileDialog}
          onLoad={() => setLoading(false)}
        />
      </div>
      {/* Hidden file input */}
      <input
        type="file"
        accept="image/*"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      />
      {/* Upload Button */}
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={saveUploadedFile}
        disabled={loading || !selectedImage}
      >
        {loading && <Loader2Icon className="animate-spin mr-2" />}
        {loading ? "Uploading..." : "Upload Image"}
      </Button>
      {/* Alt text */}
      <div>
        <label className="text-sm text-white">Alt Text / Prompt</label>
        <div className="flex gap-2 mt-1">
          <Input
            type="text"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="Enter alt text"
            className="text-white"
          />
          <Button onClick={applyAltText} size="sm">
            Apply
          </Button>
        </div>
      </div>
      <Button onClick={GenerateAiImage} className="w-full" disabled={loading}>
        {loading && <Loader2Icon className="animate-spin mr-2" />}
        Generate AI Image
      </Button>
      {/* Transform Buttons */}
      <div>
        <label className="text-sm mb-1 block text-white">AI Transform</label>
        <div className="flex gap-2 flex-wrap">
          <TooltipProvider>
            {transformOptions.map((opt) => {
              const applied = activeTransforms.includes(opt.value);
              return (
                <Tooltip key={opt.value}>
                  <TooltipTrigger asChild>
                    <Button
                      type="button"
                      variant={applied ? "default" : "outline"}
                      className={`flex items-center justify-center p-2 transition-colors ${
                        applied
                          ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
                          : "hover:bg-gray-100"
                      }`}
                      onClick={() =>
                        ApplyTransormation(opt.transformation, opt.value)
                      }
                      disabled={loading}
                    >
                      {opt.icon}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    {opt.label} {applied && "✓"}
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </TooltipProvider>
        </div>
      </div>
      {/* Conditional Resize Inputs */}
      {activeTransforms.includes("resize") && (
        <div className="flex gap-2">
          <div className="flex-1">
            <label className="text-sm">Width</label>
            <Input
              type="number"
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="mt-1 text-white"
            />
          </div>
          <div className="flex-1">
            <label className="text-sm text-white">Height</label>
            <Input
              type="number"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="mt-1 text-white"
            />
          </div>
        </div>
      )}
      {/* Border Radius */}
      <div>
        <label className="text-sm text-white">Border Radius</label>
        <div className="flex gap-2 mt-1">
          <Input
            type="text"
            value={borderRadius}
            onChange={(e) => setBorderRadius(e.target.value)}
            placeholder="e.g. 8px or 50%"
            className="text-white"
          />
          <Button onClick={applyBorderRadius} size="sm">
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ImageSettingSection;
