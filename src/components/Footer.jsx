// 'use client'

// export default function Footer() {
//   const socials = ['Instagram', 'Twitter', 'Dribbble', 'LinkedIn']

//   return (
//     <>
//       <style>{`
//         .footer-root {
//           padding: 50px 60px;
//           border-top: 1px solid rgba(255, 255, 255, 0.07);
//           background: rgba(4, 1, 14, 0.98);
//           backdrop-filter: blur(20px);
//           -webkit-backdrop-filter: blur(20px);
//           display: flex;
//           justify-content: space-between;
//           align-items: flex-end;
//           gap: 40px;
//         }

//         .footer-brand-name {
//           font-family: 'Cinzel', serif;
//           font-size: 36px;
//           letter-spacing: 0.1em;
//           color: #f8f2e8;
//         }

//         .footer-brand-sub {
//           font-family: 'Space Mono', monospace;
//           font-size: 9px;
//           letter-spacing: 0.2em;
//           color: #5a5280;
//           margin-top: 8px;
//           text-transform: uppercase;
//         }

//         .footer-socials {
//           display: flex;
//           gap: 28px;
//           list-style: none;
//           flex-wrap: wrap;
//           justify-content: center;
//         }

//         .footer-socials a {
//           font-family: 'Space Mono', monospace;
//           font-size: 9px;
//           letter-spacing: 0.15em;
//           color: #5a5280;
//           text-decoration: none;
//           text-transform: uppercase;
//           transition: color 0.3s;
//         }

//         .footer-socials a:hover { color: #f5c842; }

//         .footer-copy {
//           font-family: 'Space Mono', monospace;
//           font-size: 9px;
//           color: #5a5280;
//           letter-spacing: 0.1em;
//           white-space: nowrap;
//         }

//         /* ── TABLET (≤ 1024px) ── */
//         @media (max-width: 1024px) {
//           .footer-root {
//             padding: 44px 40px;
//             gap: 28px;
//           }
//           .footer-brand-name { font-size: 28px; }
//           .footer-socials { gap: 20px; }
//         }

//         /* ── MOBILE (≤ 640px) ── */
//         @media (max-width: 640px) {
//           .footer-root {
//             padding: 48px 24px 40px;
//             flex-direction: column;
//             align-items: flex-start;
//             gap: 36px;
//           }

//           .footer-brand-name { font-size: 30px; }

//           /* Socials row — allow wrap, left-align */
//           .footer-socials {
//             justify-content: flex-start;
//             gap: 20px 24px; /* row-gap col-gap */
//           }

//           /* Copyright sits last, full-width, left-aligned */
//           .footer-copy {
//             width: 100%;
//             padding-top: 24px;
//             border-top: 1px solid rgba(255, 255, 255, 0.05);
//             font-size: 8px;
//           }
//         }
//       `}</style>

//       <footer className="footer-root">
//         {/* Brand */}
//         <div>
//           <div className="footer-brand-name">
//             AstraForge<sup style={{ fontSize: 12, color: '#f5c842' }}>®</sup>
//           </div>
//           <div className="footer-brand-sub">Creative Digital Agency</div>
//         </div>

//         {/* Social links */}
//         <ul className="footer-socials">
//           {socials.map(l => (
//             <li key={l}>
//               <a
//                 href="#"
//                 onMouseEnter={e => e.currentTarget.style.color = '#f5c842'}
//                 onMouseLeave={e => e.currentTarget.style.color = '#5a5280'}
//               >
//                 {l}
//               </a>
//             </li>
//           ))}
//         </ul>

//         {/* Copyright */}
//         <div className="footer-copy">© 2025 AstraForge</div>
//       </footer>
//     </>
//   )
// }

'use client'

export default function Footer() {
  // ✏️ Replace these with your actual profile URLs
  const socials = [
    // { name: 'Instagram', url: 'https://instagram.com/yourhandle' },
    { name: 'Twitter',   url: 'https://twitter.com/astraforge_2025' },
    // { name: 'Dribbble',  url: 'https://dribbble.com/yourhandle' },
    // { name: 'LinkedIn',  url: 'https://linkedin.com/in/yourhandle' },
  ]

  return (
    <>
      <style>{`
        .footer-root {
          padding: 50px 60px;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          background: rgba(4, 1, 14, 0.98);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 40px;
        }

        .footer-brand-name {
          font-family: 'Cinzel', serif;
          font-size: 36px;
          letter-spacing: 0.1em;
          color: #f8f2e8;
        }

        .footer-brand-sub {
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.2em;
          color: #5a5280;
          margin-top: 8px;
          text-transform: uppercase;
        }

        .footer-socials {
          display: flex;
          gap: 28px;
          list-style: none;
          flex-wrap: wrap;
          justify-content: center;
        }

        .footer-socials a {
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.15em;
          color: #5a5280;
          text-decoration: none;
          text-transform: uppercase;
          transition: color 0.3s;
        }

        .footer-socials a:hover { color: #f5c842; }

        .footer-copy {
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          color: #5a5280;
          letter-spacing: 0.1em;
          white-space: nowrap;
        }

        /* ── TABLET (≤ 1024px) ── */
        @media (max-width: 1024px) {
          .footer-root {
            padding: 44px 40px;
            gap: 28px;
          }
          .footer-brand-name { font-size: 28px; }
          .footer-socials { gap: 20px; }
        }

        /* ── MOBILE (≤ 640px) ── */
        @media (max-width: 640px) {
          .footer-root {
            padding: 48px 24px 40px;
            flex-direction: column;
            align-items: flex-start;
            gap: 36px;
          }

          .footer-brand-name { font-size: 30px; }

          /* Socials row — allow wrap, left-align */
          .footer-socials {
            justify-content: flex-start;
            gap: 20px 24px; /* row-gap col-gap */
          }

          /* Copyright sits last, full-width, left-aligned */
          .footer-copy {
            width: 100%;
            padding-top: 24px;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
            font-size: 8px;
          }
        }
      `}</style>

      <footer className="footer-root">
        {/* Brand */}
        <div>
          <div className="footer-brand-name">
            AstraForge<sup style={{ fontSize: 12, color: '#f5c842' }}>®</sup>
          </div>
          <div className="footer-brand-sub">Creative Digital Agency</div>
        </div>

        {/* Social links */}
        <ul className="footer-socials">
          {socials.map(l => (
            <li key={l.name}>
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={e => e.currentTarget.style.color = '#f5c842'}
                onMouseLeave={e => e.currentTarget.style.color = '#5a5280'}
              >
                {l.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Copyright */}
        <div className="footer-copy">© 2025 AstraForge</div>
      </footer>
    </>
  )
}

// 'use client'

// export default function Footer() {
//   // ✏️ Replace the '#' hrefs with your actual profile URLs
//   const socials = [
//     { name: 'Instagram', url: 'https://instagram.com/yourhandle' },
//     { name: 'Twitter',   url: 'https://twitter.com/astraforge_2025' },
//     { name: 'Dribbble',  url: 'https://dribbble.com/yourhandle' },
//     { name: 'LinkedIn',  url: 'https://linkedin.com/in/yourhandle' },
//   ]

//   return (
//     <footer
//       className="
//         flex flex-col items-start gap-9
//         sm:flex-row sm:items-end sm:justify-between sm:gap-7
//         border-t border-white/[0.07] bg-[rgba(4,1,14,0.98)]
//         backdrop-blur-[20px]
//         px-6 py-12
//         sm:px-10 sm:py-11
//         lg:px-[60px] lg:py-[50px]
//       "
//     >
//       {/* Brand */}
//       <div>
//         <div className="font-['Cinzel',serif] text-[30px] sm:text-[28px] lg:text-[36px] tracking-[0.1em] text-[#f8f2e8]">
//           AstraForge<sup className="text-xs text-[#f5c842]">®</sup>
//         </div>
//         <div className="mt-2 font-['Space_Mono',monospace] text-[9px] tracking-[0.2em] uppercase text-[#5a5280]">
//           Creative Digital Agency
//         </div>
//       </div>

//       {/* Social links */}
//       <ul className="flex flex-wrap justify-start gap-5 sm:justify-center sm:gap-7 lg:gap-7 list-none">
//         {socials.map(({ name, url }) => (
//           <li key={name}>
//             <a
//               href={url}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="
//                 font-['Space_Mono',monospace] text-[9px] tracking-[0.15em] uppercase
//                 text-[#5a5280] no-underline
//                 transition-colors duration-300
//                 hover:text-[#f5c842]
//               "
//             >
//               {name}
//             </a>
//           </li>
//         ))}
//       </ul>

//       {/* Copyright */}
//       <div
//         className="
//           w-full pt-6 border-t border-white/[0.05]
//           sm:w-auto sm:pt-0 sm:border-0
//           font-['Space_Mono',monospace] text-[8px] sm:text-[9px]
//           tracking-[0.1em] whitespace-nowrap text-[#5a5280]
//         "
//       >
//         © 2025 AstraForge
//       </div>
//     </footer>
//   )
// }

// 'use client'

// export default function Footer() {
//   // ✏️ Replace the '#' hrefs with your actual profile URLs
//   const socials = [
//     { name: 'Instagram', url: 'https://instagram.com/yourhandle' },
//     { name: 'Twitter',   url: 'https://twitter.com/yourhandle' },
//     { name: 'Dribbble',  url: 'https://dribbble.com/yourhandle' },
//     { name: 'LinkedIn',  url: 'https://linkedin.com/in/yourhandle' },
//   ]

//   return (
//     <footer
//       className="
//         w-full box-border
//         flex flex-col items-start gap-10
//         sm:flex-row sm:items-end sm:justify-between sm:gap-7
//         border-t border-white/[0.07] bg-[rgba(4,1,14,0.98)]
//         backdrop-blur-[20px]
//         px-6 py-12
//         sm:px-10 sm:py-11
//         lg:px-[60px] lg:py-[50px]
//       "
//     >
//       {/* Brand */}
//       <div>
//         <div className="font-['Cinzel',serif] text-[30px] sm:text-[28px] lg:text-[36px] tracking-[0.1em] text-[#f8f2e8]">
//           AstraForge<sup className="text-xs text-[#f5c842]">®</sup>
//         </div>
//         <div className="mt-2 font-['Space_Mono',monospace] text-[9px] tracking-[0.2em] uppercase text-[#5a5280]">
//           Creative Digital Agency
//         </div>
//       </div>

//       {/* Social links */}
//       <ul className="flex flex-wrap justify-start gap-5 sm:justify-center sm:gap-7 lg:gap-7 list-none">
//         {socials.map(({ name, url }) => (
//           <li key={name}>
//             <a
//               href={url}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="
//                 font-['Space_Mono',monospace] text-[9px] tracking-[0.15em] uppercase
//                 text-[#5a5280] no-underline
//                 transition-colors duration-300
//                 hover:text-[#f5c842]
//               "
//             >
//               {name}
//             </a>
//           </li>
//         ))}
//       </ul>

//       {/* Copyright */}
//       <div
//         className="
//           w-full mt-2 pt-6 border-t border-white/[0.05]
//           sm:w-auto sm:mt-0 sm:pt-0 sm:border-0
//           font-['Space_Mono',monospace] text-[8px] sm:text-[9px]
//           tracking-[0.1em] whitespace-nowrap text-[#5a5280]
//         "
//       >
//         © 2025 AstraForge
//       </div>
//     </footer>
//   )
// }