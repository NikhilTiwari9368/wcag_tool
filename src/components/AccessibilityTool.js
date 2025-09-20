// import React, { useState } from "react";

// const API_BASE = "http://localhost:8000/api/accessibility";

// export default function AccessibilityTool() {
//   const [file, setFile] = useState(null);
//   const [assetId, setAssetId] = useState("");
//   const [description, setDescription] = useState("");
//   const [analysis, setAnalysis] = useState(null);
//   const [metadata, setMetadata] = useState(null);
//   const [reports, setReports] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // 1. Upload and analyze asset
//   const handleUpload = async () => {
//     if (!file) return alert("Please select a file first!");
//     setLoading(true);

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const res = await fetch(`${API_BASE}/upload/`, {
//         method: "POST",
//         body: formData,
//       });
//       const data = await res.json();
//       setAnalysis(data);
//       setAssetId(data.asset_id);
//     } catch (error) {
//       console.error("Upload failed:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 2. Generate metadata for existing asset
//   const handleGenerateMetadata = async () => {
//     if (!assetId || !description) return alert("Provide Asset ID & Description!");
//     setLoading(true);

//     try {
//       const res = await fetch(`${API_BASE}/generate-metadata/`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ asset_id: assetId, description, use_gemini: true }),
//       });
//       const data = await res.json();
//       setMetadata(data.metadata);
//     } catch (error) {
//       console.error("Metadata generation failed:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 3. Retrieve asset metadata
//   const handleGetMetadata = async () => {
//     if (!assetId) return alert("Enter Asset ID!");
//     setLoading(true);

//     try {
//       const res = await fetch(`${API_BASE}/asset/${assetId}/metadata/`);
//       const data = await res.json();
//       setMetadata(data.metadata);
//     } catch (error) {
//       console.error("Fetching metadata failed:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 4. Get accessibility reports
//   const handleGetReports = async () => {
//     if (!assetId) return alert("Enter Asset ID!");
//     setLoading(true);

//     try {
//       const res = await fetch(`${API_BASE}/asset/${assetId}/reports/`);
//       const data = await res.json();
//       setReports(data);
//     } catch (error) {
//       console.error("Fetching reports failed:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-4 max-w-2xl mx-auto border rounded-lg shadow-md bg-white">
//       <h2 className="text-xl font-bold mb-4">Accessibility Tool</h2>

//       {/* File Upload */}
//       <input type="file" onChange={(e) => setFile(e.target.files[0])} className="mb-2" />
//       <button onClick={handleUpload} className="bg-blue-500 text-white px-3 py-1 rounded ml-2">
//         {loading ? "Uploading..." : "Upload & Analyze"}
//       </button>

//       {/* Generate Metadata */}
//       <div className="mt-4">
//         <input
//           type="text"
//           placeholder="Enter Asset ID"
//           value={assetId}
//           onChange={(e) => setAssetId(e.target.value)}
//           className="border p-1 rounded mr-2"
//         />
//         <input
//           type="text"
//           placeholder="Description"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           className="border p-1 rounded mr-2"
//         />
//         <button onClick={handleGenerateMetadata} className="bg-green-500 text-white px-3 py-1 rounded">
//           Generate Metadata
//         </button>
//       </div>

//       {/* Metadata & Reports */}
//       <div className="mt-4 flex gap-2">
//         <button onClick={handleGetMetadata} className="bg-gray-500 text-white px-3 py-1 rounded">
//           Get Metadata
//         </button>
//         <button onClick={handleGetReports} className="bg-purple-500 text-white px-3 py-1 rounded">
//           Get Reports
//         </button>
//       </div>

//       {/* Analysis Results */}
//       {analysis && (
//         <div className="mt-4 p-2 border bg-gray-50 rounded">
//           <h3 className="font-bold">Upload Analysis:</h3>
//           <pre>{JSON.stringify(analysis, null, 2)}</pre>
//         </div>
//       )}

//       {/* Metadata Results */}
//       {metadata && (
//         <div className="mt-4 p-2 border bg-green-50 rounded">
//           <h3 className="font-bold">Metadata:</h3>
//           <pre>{JSON.stringify(metadata, null, 2)}</pre>
//         </div>
//       )}

//       {/* Reports */}
//       {reports && (
//         <div className="mt-4 p-2 border bg-purple-50 rounded">
//           <h3 className="font-bold">Reports:</h3>
//           <pre>{JSON.stringify(reports, null, 2)}</pre>
//         </div>
//       )}
//     </div>
//   );
// }