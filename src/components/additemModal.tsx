// "use client"
// import React, { useEffect, useState } from "react";
// import { ChevronDown, UploadCloud, X } from "lucide-react";

// const initialPrices = {
//   normal: "",
//   dryClean: "",
//   iron: "",
//   wash_iron: "",
// };

// export default function AddItemModal({
//   isOpen,
//   onClose,
//   categories = [],
//   defaultCategoryId = "",
//   onSave,
// }) {
//   const [form, setForm] = useState({
//     categoryId: defaultCategoryId,
//     itemName: "",
//     description: "",
//     prices: initialPrices,
//     status: true,
//   });

//   const [imageFile, setImageFile] = useState(null);
//   const [imagePreview, setImagePreview] = useState("");

//   useEffect(() => {
//     if (isOpen) {
//       setForm({
//         categoryId: defaultCategoryId || "",
//         itemName: "",
//         description: "",
//         prices: initialPrices,
//         status: true,
//       });

//       setImageFile(null);

//       if (imagePreview) URL.revokeObjectURL(imagePreview);
//       setImagePreview("");
//     }
//   }, [isOpen, defaultCategoryId]);

//   useEffect(() => {
//     return () => {
//       if (imagePreview) URL.revokeObjectURL(imagePreview);
//     };
//   }, [imagePreview]);

//   if (!isOpen) return null;

//   const updateField = (key, value) => {
//     setForm((prev) => ({
//       ...prev,
//       [key]: value,
//     }));
//   };

//   const updatePrice = (key, value) => {
//     setForm((prev) => ({
//       ...prev,
//       prices: {
//         ...prev.prices,
//         [key]: value,
//       },
//     }));
//   };

//   const handleImage = (file) => {
//     if (!file) return;

//     if (imagePreview) URL.revokeObjectURL(imagePreview);

//     setImageFile(file);
//     setImagePreview(URL.createObjectURL(file));
//   };

//   const handleFileChange = (e) => {
//     handleImage(e.target.files?.[0]);
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     handleImage(e.dataTransfer.files?.[0]);
//   };

//   const handleSave = () => {
//     if (!form.categoryId || !form.itemName.trim()) return;

//     onSave?.({
//       categoryId: form.categoryId,
//       name: form.itemName.trim(),
//       description: form.description.trim(),
//       image: imageFile,
//       prices: {
//         normal: Number(form.prices.normal) || 0,
//         dryClean: Number(form.prices.dryClean) || 0,
//         iron: Number(form.prices.iron) || 0,
//         wash_iron: Number(form.prices.wash_iron) || 0,
//       },
//       status: form.status ? "active" : "inactive",
//     });

//     onClose?.();
//   };

//   const priceFields = [
//     { key: "normal", label: "Normal Wash" },
//     { key: "dryClean", label: "Dry Clean" },
//     { key: "iron", label: "Iron" },
//     { key: "wash_iron", label: "Wash + Iron" },
//   ];

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
//       onMouseDown={(e) => {
//         if (e.target === e.currentTarget) onClose();
//       }}
//     >
//       <div className="w-full max-w-xl rounded-2xl bg-white shadow-xl max-h-[90vh] overflow-y-auto">

//         {/* Header */}

//         <div className="flex justify-between border-b px-6 py-5">
//           <div>
//             <h2 className="text-lg font-semibold">Add New Item</h2>
//             <p className="text-sm text-gray-500">
//               Add a new item under a category
//             </p>
//           </div>

//           <button onClick={onClose}>
//             <X size={18} />
//           </button>
//         </div>

//         <div className="space-y-5 p-6">

//           {/* Category */}

//           <div>
//             <label className="font-medium text-sm">
//               Category *
//             </label>

//             <div className="relative mt-2">

//               <select
//                 value={form.categoryId}
//                 onChange={(e) => updateField("categoryId", e.target.value)}
//                 className="w-full rounded-lg border px-3 py-2 appearance-none"
//               >
//                 <option value="">Select Category</option>

//                 {categories.map((item) => (
//                   <option key={item.id} value={item.id}>
//                     {item.name}
//                   </option>
//                 ))}

//               </select>

//               <ChevronDown
//                 size={16}
//                 className="absolute right-3 top-1/2 -translate-y-1/2"
//               />

//             </div>
//           </div>


//           <div>

//             <label className="font-medium text-sm">
//               Item Name *
//             </label>

//             <input
//               className="mt-2 w-full rounded-lg border px-3 py-2"
//               value={form.itemName}
//               onChange={(e) => updateField("itemName", e.target.value)}
//               placeholder="Enter item name"
//             />

//           </div>

//           {/* Description */}

//           <div>

//             <label className="font-medium text-sm">
//               Description
//             </label>

//             <textarea
//               rows={3}
//               className="mt-2 w-full rounded-lg border px-3 py-2 resize-none"
//               value={form.description}
//               onChange={(e) => updateField("description", e.target.value)}
//             />

//           </div>

//           {/* Image */}

//           <div>

//             <label className="font-medium text-sm">
//               Item Image
//             </label>

//             <label
//               className="mt-2 flex flex-col items-center justify-center rounded-xl border border-dashed py-8 cursor-pointer"
//               onDragOver={(e) => e.preventDefault()}
//               onDrop={handleDrop}
//             >

//               {imagePreview ? (
//                 <img
//                   src={imagePreview}
//                   className="w-20 h-20 rounded-lg object-cover"
//                   alt=""
//                 />
//               ) : (
//                 <UploadCloud size={24} />
//               )}

//               <span className="mt-2 text-sm">
//                 Click or Drag Image
//               </span>

//               <input
//                 hidden
//                 type="file"
//                 accept="image/*"
//                 onChange={handleFileChange}
//               />

//             </label>

//           </div>

//           {/* Prices */}

//           <div>

//             <label className="font-medium text-sm">
//               Pricing
//             </label>

//             <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">

//               {priceFields.map((item) => (

//                 <div key={item.key}>

//                   <p className="text-xs mb-1">
//                     {item.label}
//                   </p>

//                   <input
//                     type="number"
//                     min="0"
//                     value={form.prices[item.key]}
//                     onChange={(e) =>
//                       updatePrice(item.key, e.target.value)
//                     }
//                     className="w-full rounded-lg border px-2 py-2"
//                   />

//                 </div>

//               ))}

//             </div>

//           </div>

//           {/* Status */}

//           <div className="flex items-center gap-3">

//             <button
//               type="button"
//               onClick={() => updateField("status", !form.status)}
//               className={`relative h-6 w-11 rounded-full ${
//                 form.status ? "bg-green-600" : "bg-gray-300"
//               }`}
//             >
//               <span
//                 className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${
//                   form.status ? "translate-x-5" : "translate-x-0.5"
//                 }`}
//               />
//             </button>

//             <span>
//               {form.status ? "Active" : "Inactive"}
//             </span>

//           </div>

//         </div>

//         {/* Footer */}

//         <div className="border-t flex justify-end gap-3 px-6 py-4">

//           <button
//             onClick={onClose}
//             className="border rounded-lg px-5 py-2"
//           >
//             Cancel
//           </button>

//           <button
//             onClick={handleSave}
//             disabled={!form.categoryId || !form.itemName.trim()}
//             className="rounded-lg bg-green-600 px-5 py-2 text-white disabled:opacity-50"
//           >
//             Save Item
//           </button>

//         </div>

//       </div>
//     </div>
//   );
// }