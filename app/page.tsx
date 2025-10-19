// "use client";
// import React from "react";
// import { motion, easeOut, easeInOut } from "framer-motion";
// import { Sparkles, Wand2, Zap, Code, Palette, Rocket } from "lucide-react";

// export default function Home() {
//   // Only render particles on client side to avoid hydration mismatch
//   const [isMounted, setIsMounted] = React.useState(false);

//   React.useEffect(() => {
//     setIsMounted(true);
//   }, []);

//   // Generate particle positions once
//   const [particles] = React.useState(() =>
//     Array.from({ length: 30 }, (_, i) => ({
//       id: i,
//       left: Math.random() * 100,
//       top: Math.random() * 100,
//       duration: 3 + Math.random() * 2,
//       delay: Math.random() * 2,
//     }))
//   );

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { y: 20, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         duration: 0.6,
//         ease: easeOut,
//       },
//     },
//   };

//   const floatingVariants = {
//     animate: {
//       y: [0, -20, 0],
//       transition: {
//         duration: 3,
//         repeat: Infinity,
//         ease: easeInOut,
//       },
//     },
//   };

//   const glowVariants = {
//     animate: {
//       boxShadow: [
//         "0 0 20px rgba(168, 85, 247, 0.4)",
//         "0 0 60px rgba(168, 85, 247, 0.6)",
//         "0 0 20px rgba(168, 85, 247, 0.4)",
//       ],
//       transition: {
//         duration: 2,
//         repeat: Infinity,
//         ease: easeInOut,
//       },
//     },
//   };

//   const features = [
//     {
//       icon: Wand2,
//       title: "AI-Powered Design",
//       desc: "Watch as AI crafts your perfect website",
//     },
//     {
//       icon: Zap,
//       title: "Lightning Fast",
//       desc: "From idea to launch in minutes",
//     },
//     {
//       icon: Code,
//       title: "Clean Code",
//       desc: "Production-ready code generated automatically",
//     },
//     {
//       icon: Palette,
//       title: "Infinite Styles",
//       desc: "Unlimited design possibilities",
//     },
//     {
//       icon: Rocket,
//       title: "Instant Deploy",
//       desc: "Go live with a single click",
//     },
//     {
//       icon: Sparkles,
//       title: "Magic Edits",
//       desc: "Refine with natural language",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-gray-950 via-purple-950 to-gray-950 text-white overflow-hidden relative">
//       {/* Animated background particles */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {isMounted &&
//           particles.map((particle) => (
//             <motion.div
//               key={particle.id}
//               className="absolute w-1 h-1 bg-purple-400 rounded-full"
//               style={{
//                 left: `${particle.left}%`,
//                 top: `${particle.top}%`,
//               }}
//               animate={{
//                 y: [0, -100, 0],
//                 opacity: [0, 1, 0],
//                 scale: [0, 1.5, 0],
//               }}
//               transition={{
//                 duration: particle.duration,
//                 repeat: Infinity,
//                 delay: particle.delay,
//                 ease: "easeInOut",
//               }}
//             />
//           ))}
//       </div>

//       {/* Gradient orbs */}
//       <motion.div
//         className="absolute top-20 left-20 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl opacity-20"
//         animate={{
//           scale: [1, 1.2, 1],
//           x: [0, 50, 0],
//           y: [0, 30, 0],
//         }}
//         transition={{
//           duration: 8,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//       />
//       <motion.div
//         className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-600 rounded-full filter blur-3xl opacity-20"
//         animate={{
//           scale: [1, 1.3, 1],
//           x: [0, -50, 0],
//           y: [0, -30, 0],
//         }}
//         transition={{
//           duration: 10,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//       />

//       <div className="relative z-10 px-6 py-12 max-w-7xl mx-auto">
//         {/* Navigation */}
//         <motion.nav
//           initial={{ y: -50, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.6 }}
//           className="flex justify-between items-center mb-20"
//         >
//           <div className="flex items-center gap-2">
//             <motion.div
//               animate={{ rotate: 360 }}
//               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//             >
//               <Sparkles className="w-8 h-8 text-purple-400" />
//             </motion.div>
//             <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//               NexusAI
//             </span>
//           </div>
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-full font-medium transition-colors"
//           >
//             Sign In
//           </motion.button>
//         </motion.nav>

//         {/* Hero Section */}
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//           className="text-center mb-32"
//         >
//           <motion.div variants={itemVariants} className="mb-6">
//             <motion.span
//               animate={{ opacity: [0.5, 1, 0.5] }}
//               transition={{ duration: 2, repeat: Infinity }}
//               className="inline-block px-4 py-2 bg-purple-900/50 border border-purple-500/30 rounded-full text-sm text-purple-300"
//             >
//               ✨ The Future of Web Design
//             </motion.span>
//           </motion.div>

//           <motion.h1
//             variants={itemVariants}
//             className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
//           >
//             Build Websites
//             <br />
//             <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
//               With Your Mind
//             </span>
//           </motion.h1>

//           <motion.p
//             variants={itemVariants}
//             className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto"
//           >
//             Harness the power of AI to create stunning, professional websites in
//             seconds. Just describe what you want, and watch the magic happen.
//           </motion.p>

//           <motion.div
//             variants={itemVariants}
//             className="flex gap-4 justify-center flex-wrap"
//           >
//             <motion.button
//               variants={glowVariants}
//               animate="animate"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-lg shadow-lg"
//             >
//               Start Building Free
//             </motion.button>
//             <motion.button
//               whileHover={{
//                 scale: 1.05,
//                 backgroundColor: "rgba(88, 28, 135, 0.3)",
//               }}
//               whileTap={{ scale: 0.95 }}
//               className="px-8 py-4 border-2 border-purple-500 rounded-full font-bold text-lg hover:bg-purple-900/30 transition-colors"
//             >
//               Watch Demo
//             </motion.button>
//           </motion.div>
//         </motion.div>

//         {/* Features Grid */}
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32"
//         >
//           {features.map((feature, i) => (
//             <motion.div
//               key={i}
//               variants={itemVariants}
//               whileHover={{ y: -10, scale: 1.02 }}
//               className="p-6 bg-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl hover:border-purple-500/50 transition-all cursor-pointer"
//             >
//               <motion.div
//                 animate={{
//                   rotateY: [0, 360],
//                 }}
//                 transition={{
//                   duration: 3,
//                   repeat: Infinity,
//                   delay: i * 0.2,
//                   ease: "linear",
//                 }}
//                 className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mb-4"
//               >
//                 <feature.icon className="w-6 h-6" />
//               </motion.div>
//               <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
//               <p className="text-gray-400">{feature.desc}</p>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* CTA Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="text-center py-20 px-6 bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-3xl backdrop-blur-sm"
//         >
//           <motion.h2
//             variants={floatingVariants}
//             animate="animate"
//             className="text-4xl md:text-5xl font-bold mb-6"
//           >
//             Ready to Create Something Amazing?
//           </motion.h2>
//           <p className="text-xl text-gray-400 mb-8">
//             Join thousands of creators building the future of the web
//           </p>
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             variants={glowVariants}
//             animate="animate"
//             className="px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-xl shadow-2xl"
//           >
//             Get Started Now
//           </motion.button>
//         </motion.div>

//         {/* Footer */}
//         <motion.footer
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           className="mt-20 pt-10 border-t border-purple-500/20 text-center text-gray-500"
//         >
//           <p>© 2025 NexusAI. Crafted with AI magic.</p>
//         </motion.footer>
//       </div>
//     </div>
//   );
// }

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";

export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
    </div>
  );
}
