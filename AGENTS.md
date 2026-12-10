# Project Architecture

- Utility tools use client-side React pages registered in `src/App.tsx` and linked from `SideMenu`, with `PageLayout` for consistent desktop framing; this keeps tools easy to find and visually aligned.
- Reusable text-conversion logic lives in small modules under `src/lib` rather than page markup; this separates processing from presentation and makes behavior easier to verify.
- Adsterra placements use a shared serialized browser loader because their embed depends on global `atOptions`; serialization avoids configuration races between simultaneous banner and sidebar scripts.