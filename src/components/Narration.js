// import React, { useState } from "react";
// import axios from "axios";
// // import "./Narration.css"; // optional styling

// function Narration() {
//   const [narrationText, setNarrationText] = useState("");
//   const [narrationUrl, setNarrationUrl] = useState(null);
//   const [narrationLoading, setNarrationLoading] = useState(false);
//   const [narrationError, setNarrationError] = useState(null);

//   const handleNarrationSubmit = async (e) => {
//     e.preventDefault();
//     setNarrationLoading(true);
//     setNarrationError(null);
//     setNarrationUrl(null);

//     try {
//       const response = await axios.post(
//         "http://localhost:8000/api/narration/generate/",
//         { text: narrationText, lang: "en" },
//         { headers: { "Content-Type": "application/json" } }
//       );

//       if (response.data.file_url) {
//         setNarrationUrl(`http://localhost:8000${response.data.file_url}`);
//       } else {
//         setNarrationError("No audio generated");
//       }
//     } catch (err) {
//       setNarrationError("Error generating narration: " + err.message);
//     }

//     setNarrationLoading(false);
//   };

//   return (
//     <div className="narration-container">
//       <h2>AI Voice Narration</h2>
//       <form onSubmit={handleNarrationSubmit} className="narration-form">
//         <textarea
//           value={narrationText}
//           onChange={(e) => setNarrationText(e.target.value)}
//           placeholder="Enter text for narration..."
//           rows={4}
//           required
//         />
//         <button type="submit" disabled={narrationLoading}>
//           {narrationLoading ? "Generating..." : "Generate Narration"}
//         </button>
//       </form>

//       {narrationError && <p className="error">{narrationError}</p>}

//       {narrationUrl && (
//         <div className="narration-result">
//           <h3>Preview Narration</h3>
//           <audio controls>
//             <source src={narrationUrl} type="audio/mpeg" />
//             Your browser does not support the audio element.
//           </audio>
//           <p>
//             <a href={narrationUrl} download="narration.mp3">
//               Download MP3
//             </a>
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Narration;