# Next-Gen Student Dashboard Prototype

A high-performance, dark-theme bento grid dashboard leveraging Next.js React Server Components (RSC) for zero-latency initial state processing and dynamic live connection updates from Supabase.

## Architectural Choices

### Server / Client Breakdown Strategy
To meet the stringent rule requirements for rendering, layout processing is split down the middle:
- Server Components (`app/page.tsx`):** Safely handles communication out to our remote PostgreSQL instances using secure environment configurations. Since the dataset is built server-side, it skips shipping unnecessary client dependencies down the stream, dropping bundle sizes right down to the ground.
- Client Components (`components/bento-grid.tsx`, `components/sidebar.tsx`):** Enforces layout states, dynamic transitions, and non-linear micro-interactions managed via Framer Motion. 

### Defeating Core Web Vitals Layout Shifts (CLS)
- To prevent heavy repaints or layout flashes, all animations use `transform` configurations, structural positioning overrides, or hardware-accelerated adjustments (utilizing `will-change-transform` tags).
- Replaced direct dynamic code-splitting modules with a simple component key map object in `components/icons.tsx`. This avoids heavy dynamic initialization layout lag spikes.

##  Local Development Integration

1. Clone the repository and install project dependencies:
   ```bash
   npm install
   cp .env.example .env.local
   npm run dev  
