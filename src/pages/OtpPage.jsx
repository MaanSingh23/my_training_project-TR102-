// import React, { useState } from "react";

// export default function OtpPage() {
//   const [otp, setOtp] = useState(new Array(6).fill(""));

//   const handleChange = (value, index) => {
//     if (/^[0-9]?$/.test(value)) {
//       const newOtp = [...otp];
//       newOtp[index] = value;
//       setOtp(newOtp);

//       if (value && index < otp.length - 1) {
//         document.getElementById(`otp-${index + 1}`).focus();
//       }
//     }
//   };

//   const handlePaste = (e) => {
//     const pasteData = e.clipboardData.getData("text").trim();
//     if (/^\d+$/.test(pasteData)) {
//       const digits = pasteData.split("").slice(0, otp.length);
//       setOtp((prev) => prev.map((_, i) => digits[i] || ""));
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Entered OTP: " + otp.join(""));
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
//       <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl p-8 w-[380px] text-center">
//         <h2 className="text-2xl font-bold text-white mb-2">OTP Verification</h2>
//         <p className="text-sm text-white/80 mb-6">
//           Please enter the 6-digit code sent to your email
//         </p>

//         <form onSubmit={handleSubmit}>
//           <div className="flex justify-center gap-3 mb-6" onPaste={handlePaste}>
//             {otp.map((digit, index) => (
//               <input
//                 key={index}
//                 id={`otp-${index}`}
//                 type="text"
//                 maxLength="1"
//                 value={digit}
//                 onChange={(e) => handleChange(e.target.value, index)}
//                 className="w-12 h-12 text-center text-xl font-semibold rounded-xl border border-white/30 bg-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
//               />
//             ))}
//           </div>

//           <button
//             type="submit"
//             className="w-full py-3 bg-pink-500 text-white rounded-xl font-semibold shadow-md hover:bg-pink-600 transition"
//           >
//             Verify OTP
//           </button>
//         </form>

//         <p className="text-sm text-white/70 mt-6">
//           Didn’t receive the code?{" "}
//           <button className="text-yellow-300 hover:underline">Resend</button>
//         </p>
//       </div>
//     </div>
//   );
// }