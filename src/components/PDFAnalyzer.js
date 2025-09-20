// import React, { useState } from "react";

// export default function PDFAnalyzer() {
//   const [file, setFile] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [extractResult, setExtractResult] = useState(null);
//   const [wcagResult, setWcagResult] = useState(null);
//   const [pdfURL, setPdfURL] = useState(null);
//   const [error, setError] = useState(null);
//   const [targetLanguage, setTargetLanguage] = useState(""); // For translation

//   // Handle file upload
//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files[0];
//     setFile(selectedFile);
//     setExtractResult(null);
//     setWcagResult(null);
//     setPdfURL(selectedFile ? URL.createObjectURL(selectedFile) : null);
//     setError(null);
//     console.log("📄 File selected:", selectedFile?.name);
//   };

//   // Analyze PDF with translation option
//   const handleAnalyze = async () => {
//   if (!file) {
//     alert("Please upload a PDF file first!");
//     return;
//   }

//   setLoading(true);
//   setError(null);

//   try {
//     // Step 1: Prepare data for Extract API
//     const extractFormData = new FormData();
//     extractFormData.append("file", file);

//     if (targetLanguage) {
//       extractFormData.append("translate_to", targetLanguage);
//       console.log("🌐 Translation requested for language:", targetLanguage);
//     } else {
//       console.log("ℹ️ No translation requested, keeping original language.");
//     }

//     // Call Extract API
//     const extractRes = await fetch("http://127.0.0.1:8000/api/pdf/extract/", {
//       method: "POST",
//       body: extractFormData,
//     });

//     if (!extractRes.ok) throw new Error("Failed to extract PDF");
//     const extractData = await extractRes.json();
//     setExtractResult(extractData);
//     console.log("✅ Extracted PDF data:", extractData);

//     // Step 2: Prepare data for WCAG API with translation option
//     const wcagFormData = new FormData();
//     wcagFormData.append("file", file);

//     if (targetLanguage) {
//       wcagFormData.append("translate_to", targetLanguage);
//       console.log("🌐 Translation requested for WCAG content:", targetLanguage);
//     }

//     // Call WCAG API
//     const wcagRes = await fetch("http://127.0.0.1:8000/api/pdf/check-wcag/", {
//       method: "POST",
//       body: wcagFormData,
//     });

//     if (!wcagRes.ok) throw new Error("Failed to check WCAG compliance");
//     const wcagData = await wcagRes.json();
//     setWcagResult(wcagData);
//     console.log("📊 WCAG compliance result:", wcagData);

//   } catch (err) {
//     setError(err.message);
//     console.error("❌ Error during analysis:", err.message);
//   }

//   setLoading(false);
// };

//   return (
//     <div className="p-6 max-w-3xl mx-auto">
//       <h2 className="text-2xl font-bold mb-4">PDF Accessibility Analyzer</h2>

//       {/* File Upload */}
//       <input
//         type="file"
//         accept="application/pdf"
//         onChange={handleFileChange}
//         className="mb-4"
//       />

//       {/* Translation Language Selector */}
//       <div className="mb-4">
//         <label className="block mb-1 font-medium">Translate to:</label>
//         <select
//           value={targetLanguage}
//           onChange={(e) => setTargetLanguage(e.target.value)}
//           className="p-2 border rounded w-full"
//         >
//           <option value="">None (Original Language)</option>
//           <option value="hi">Hindi</option>
//           <option value="fr">French</option>
//           <option value="es">Spanish</option>
//           <option value="de">German</option>
//           <option value="zh">Chinese</option>
//         </select>
//       </div>

//       {/* Analyze Button */}
//       <button
//         onClick={handleAnalyze}
//         disabled={loading}
//         className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:opacity-50"
//       >
//         {loading ? "Analyzing..." : "Analyze PDF"}
//       </button>

//       {/* Error Display */} 
//       {error && <p className="text-red-500 mt-4">❌ {error}</p>}

//       {/* PDF Preview */}
//       {pdfURL && (
//         <div className="mt-6 p-4 border rounded bg-gray-50">
//           <h3 className="text-lg font-semibold mb-2">📄 PDF Preview</h3>
//           <iframe
//             src={pdfURL}
//             width="100%"
//             height="600px"
//             title="PDF Preview"
//           ></iframe>
//         </div>
//       )}

//       {/* Extracted PDF Content */}
//       {extractResult && (
//       <div className="mt-6 p-4 border rounded bg-gray-50">
//         <h3 className="text-lg font-semibold mb-2">📄 Original PDF Content</h3>
//         <pre className="text-sm whitespace-pre-wrap">
//           {extractResult.original_text || "No text found in PDF"}
//         </pre>

//         {targetLanguage && extractResult.translated_text && (
//           <>
//             <h3 className="text-lg font-semibold mt-4 mb-2">🌐 Translated Content ({targetLanguage.toUpperCase()})</h3>
//             <pre className="text-sm whitespace-pre-wrap text-green-600">
//               {extractResult.translated_text}
//             </pre>
//           </>
//         )}
//       </div>
//     )}

//       {/* WCAG Compliance Result */}
//       {wcagResult && (
//         <div className="mt-6 p-4 border rounded bg-green-50">
//           <h3 className="text-lg font-semibold mb-2">✅ WCAG Compliance Report</h3>
//           <pre className="text-sm whitespace-pre-wrap">
//             {JSON.stringify(wcagResult, null, 2)}
//           </pre>
//         </div>
//       )}
//     </div>
//   );
// }