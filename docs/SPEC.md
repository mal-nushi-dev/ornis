# Ornis: Project Specification

> **Note on UI/UX:** This document covers product scope, functional requirements, and data architecture. For all visual styling, typography, component states, and layout rules, refer strictly to the `DESIGN.md` file.

## Phase 1: Product Vision & Scope

* **Elevator Pitch:** A personal, read-only digital portfolio for showcasing local bird sightings around the Southend neighborhood. It serves as a practical sandbox for architectural practice while sharing a birdwatching hobby.
* **Target Audience:** The creator and anyone interested in learning about the local neighborhood birds.
* **In-Scope:** A responsive web application featuring an index page with an interactive gallery. Selecting a bird reveals specific details, including sighting coordinates, an integrated map, images, and one or more audio players.
* **Out-of-Scope:** Any form of user login, public accounts, user-submitted data, admin UI, or database write-access from the front end.

---

## Phase 2: Functional Requirements

### Core Pages

* **Index Page:** A welcoming landing page containing introductory information and the core interactive gallery. The default sort order for birds in the gallery is most-recent to last (based on their latest sighting date).
* **Bird Profile (Dedicated Page):** An expanded view triggered by selecting a bird from the gallery. It displays coordinates, a visual map plotting all sightings for that species (rendered exclusively on these individual pages to simplify mapping logic), images, and a list of available audio players.
* **Progressive Disclosure (UI Scaling):** To handle high volumes of data gracefully, if a specific bird has more than 3 recorded sightings, the profile page will initially display only the 3 most recent sighting detail cards, including dates and notes. All remaining sighting detail cards will be hidden behind an "Expand More" button to prevent visual clutter and reduce cognitive load. The map will still receive all sighting coordinates for the species.

### Handling Missing Data (Empty States)

* **Images:** If no photo is available, the system will provide a fallback empty state.
* **Gallery Thumbnails (`artwork_url`):** If the `artwork_url` is missing, a generic fallback icon will be rendered for that species in the gallery.
* **Audio:** If no audio is available for a sighting or species, the audio component will render in a disabled state and display a tooltip explaining the absence of audio upon interaction. If multiple audio clips are available, each clip will render as its own audio player.

### Gallery Usability

* **Infinite Scroll (Lazy Loading):** The gallery will use an infinite scroll mechanism instead of classic pagination. Thumbnails will dynamically load as the user scrolls down the page.
* **Search & Filter:** Users can filter the gallery via dropdown menus for `city`, `state`, and `country`, using explicit location fields stored on each sighting. A search bar will also allow querying by the bird's common name or scientific name.
* **Filtered Sort Behavior:** Without filters, birds will be sorted by the latest sighting date across all sightings. When location filters are active, birds will be sorted by the latest sighting date within the matching filtered sighting set.
* **In-Place Updates:** Searching and filtering will dynamically update the gallery on the index/homepage without routing the user to a completely new page.
* **Empty State:** If a search or filter yields no matching results, a clear empty state message (e.g., "No birds found") will be displayed in the gallery.

### Global Navigation & State Management

* A persistent global header featuring the Ornis logo, which acts as a global "Home" button.
* A contextual "Back to Gallery" button on individual profile pages.
* Search and filter states will be managed via URL query parameters to ensure users do not lose their filtered results when navigating back from a profile view.

### Loading, Error & Accessibility States

* **Loading & Errors:** The application will utilize consistent global error components and custom 404 handling. Loading states will feature thumbnail loading skeletons and buffering spinners inside audio players.
* **Accessibility:** Proper accessibility (a11y) standards will be strictly applied throughout the UI (e.g., semantic HTML, ARIA attributes, proper contrast levels).

## Phase 3: Data Architecture

### Data Sourcing Strategy

* Data will be entered into the system via a semi-manual pipeline.
* Sightings and media captured via Merlin will be exported, compressed, and manually uploaded to the Ornis architecture to ensure platform independence and stability.
* Administrative data entry will happen outside the Ornis application through Supabase Dashboard, Supabase CLI, SQL scripts, or controlled local import scripts. Ornis itself will not include an admin login or admin UI.

### Storage & Database Infrastructure

* **Database Engine:** Supabase PostgreSQL. A relational database is chosen to maintain strict data integrity, schema enforcement, and efficient querying (e.g., filtering sightings by species).
* **Media Storage:** Supabase Storage (Object Storage). All images and audio files will be heavily compressed before upload and stored here, keeping the database lightweight.

### Media Delivery & Image Optimization

* **Image Compression:** Source images will be compressed before upload to reduce Supabase Storage usage and origin egress.
* **Next.js Image Optimization:** Frontend image rendering will use the Next.js `<Image>` component for gallery artwork and sighting photos. `next.config.ts` will define a narrow `images.remotePatterns` allowlist for the exact Supabase Storage project domain and bucket path so remote image optimization is available without allowing arbitrary external image URLs.
* **Responsive Images:** Image components will provide stable dimensions through explicit `width`/`height` values when known, or through `fill` with fixed aspect-ratio containers and accurate `sizes` values. This keeps responsive image delivery efficient while preventing layout shift.
* **Free-Tier Guardrails:** Manual compression remains required even with `<Image>` because Next.js optimization improves browser delivery but does not reduce the original file size stored in Supabase. Image optimization usage and Supabase Storage egress should be monitored against free-tier limits.

### Data Models

* **Birds Table:** Stores taxonomic data and general species media.
  * `id`: UUID (Primary Key)
  * `common_name`: String
  * `scientific_name`: String (Unique, NOT NULL)
  * `artwork_url`: String (Link to the artwork used for the homepage gallery)
  * `description`: Text
  * `diet`: Text (What the bird eats, e.g. "Insects, berries, and seeds")
  * `rarity`: Enum — `common`, `uncommon`, `rare`, `very_rare` (How difficult the species is to spot)
  * `habitat`: Text (Where the bird typically lives, e.g. "Dense forest and woodland edges")
  * `fun_fact`: String (One small, memorable label displayed on the profile, e.g. "Big Red Hat" or "State Bird")
  * `created_at`: Timestamp

* **Sightings Table:** Stores individual event metadata.
  * `id`: UUID (Primary Key)
  * `bird_id`: UUID (Foreign Key -> Birds Table)
  * `date_spotted`: Date/Time (NOT NULL)
  * `latitude`: Float (NOT NULL)
  * `longitude`: Float (NOT NULL)
  * `city`: String (NOT NULL)
  * `state`: String (NOT NULL)
  * `country`: String (NOT NULL)
  * `location_description`: String
  * `notes`: String
  * `created_at`: Timestamp

* **Sighting_Photos Table:** Stores one or more real photos associated with a sighting.
  * `id`: UUID (Primary Key)
  * `sighting_id`: UUID (Foreign Key -> Sightings Table)
  * `image_url`: String (Link to the real photo)
  * `alt_text`: String
  * `caption`: String
  * `is_external_source`: Boolean (For internal tracking only; not rendered on UI)
  * `created_at`: Timestamp

* **Sighting_Audio Table:** Stores one or more audio clips associated with a sighting.
  * `id`: UUID (Primary Key)
  * `sighting_id`: UUID (Foreign Key -> Sightings Table)
  * `audio_url`: String (Link to the WebM audio file)
  * `vocalization_type`: String (e.g., "Song", "Call", "Alarm Chirp", nullable)
  * `created_at`: Timestamp

### Database Integrity & Security

* **Foreign Key Constraints:** All relational links between tables (e.g., from a photo to a sighting) must implement `ON DELETE CASCADE`. If a sighting is removed, all associated media records will automatically be deleted to prevent orphaned data.

* **Row Level Security (RLS):** The Supabase database will enforce strict RLS policies. The public `anon` role will be granted `SELECT` (read-only) access to enable gallery viewing. All write operations (`INSERT`, `UPDATE`, `DELETE`) will be restricted to administrative workflows outside the public application, such as Supabase Dashboard, Supabase CLI, SQL scripts, or server-side import scripts using privileged credentials that are never exposed to the browser.

### Data Querying & Performance

* **Database Views:** A `gallery_summary_view` will be created in Supabase for the default gallery. This virtual table will handle the SQL JOIN and aggregation work required to expose one row per bird, including bird names, IDs, homepage artwork (`artwork_url`), and `latest_sighting_at`. The view will use `artwork_url` for homepage thumbnails rather than real sighting photos.
* **View Security:** Supabase views must be configured so they do not accidentally bypass the underlying table security model. On supported Postgres versions, `gallery_summary_view` will be created with `security_invoker = true`; otherwise, access to the view must be explicitly restricted or moved into an unexposed schema.
* **Filtered Gallery Query:** Search and location-filtered gallery requests will use a server-side Supabase query or `get_gallery_cards` SQL function that computes one row per matching bird. The filtered query will expose the same `latest_sighting_at` field used by `gallery_summary_view`, but its value will be calculated from the latest sighting within the active search/filter parameters. This keeps the frontend card contract consistent while avoiding duplicate bird cards and preserving accurate filtered sorting when a species has sightings in multiple cities, states, or countries.

* **Indexing Strategy:** To minimize database read times and support the frontend's rendering strategy, explicit indexes will be placed on foreign keys heavily utilized in queries: `bird_id` in the Sightings table, and `sighting_id` in both the Sighting_Photos and Sighting_Audio tables. Location-filtered gallery queries should prefer composite indexes aligned with the actual query patterns, such as `(city, date_spotted DESC)`, `(state, date_spotted DESC)`, or `(country, state, city, date_spotted DESC)`, rather than relying only on separate single-column indexes. Final index choices will be validated with `EXPLAIN ANALYZE` once the filtered gallery SQL or `get_gallery_cards` function is implemented.

* **Gallery Data Strategy:** The gallery will use a hybrid ISR plus paginated query strategy to stay friendly to the free tiers of Supabase and Vercel. The index page shell and default first gallery page will be statically generated or ISR-cached from `gallery_summary_view`. Infinite scroll, search, and filters will fetch small paginated result sets from a Next.js Route Handler or Server Component query backed by the filtered gallery query. Responses should use cache headers or Next.js fetch caching where appropriate, with cursor-based or range-based pagination to avoid loading the full bird catalog for every visitor. Cursor pagination must use a stable sort order with a unique tie-breaker, such as `ORDER BY latest_sighting_at DESC, bird_id ASC`, and cursors must include all sort fields to avoid duplicate or missing cards when multiple birds share the same `latest_sighting_at` value.

* **Query Strategy (ELT Pattern):** For Dedicated Bird Profiles, Next.js Server Components will utilize Supabase's nested queries to fetch the bird, all its sightings, and all associated media in a single network request. The Server Component will then transform (flatten) this nested JSON structure into clean arrays (e.g., a single master array of map coordinates, a master array of photos) before passing the data to Client Components.

### Entity-Relationship Diagram

```mermaid
erDiagram
    BIRDS ||--o{ SIGHTINGS : "has multiple"
    SIGHTINGS ||--o{ SIGHTING_PHOTOS : "contains"
    SIGHTINGS ||--o{ SIGHTING_AUDIO : "contains"

    BIRDS {
        uuid id PK
        string common_name
        string scientific_name "UNIQUE, NOT NULL"
        string artwork_url
        text description
        text diet
        enum rarity "common|uncommon|rare|very_rare"
        text habitat
        string fun_fact
        timestamp created_at
    }

    SIGHTINGS {
        uuid id PK
        uuid bird_id FK
        timestamp date_spotted "NOT NULL"
        float latitude "NOT NULL"
        float longitude "NOT NULL"
        string city "NOT NULL"
        string state "NOT NULL"
        string country "NOT NULL"
        string location_description
        text notes
        timestamp created_at
    }

    SIGHTING_PHOTOS {
        uuid id PK
        uuid sighting_id FK
        string image_url
        string alt_text
        string caption
        boolean is_external_source
        timestamp created_at
    }

    SIGHTING_AUDIO {
        uuid id PK
        uuid sighting_id FK
        string audio_url
        string vocalization_type
        timestamp created_at
    }
```

## Phase 4: Non-Functional Requirements & Tech Stack

### Core Technologies

* **Framework:** Next.js (utilizing React).
* **Language:** TypeScript for type safety and catching errors during development.
* **Styling:** Tailwind CSS for utility-first, responsive design. Custom components will be built from scratch rather than relying on pre-built UI libraries.
* **Hosting & Deployment:** Vercel (Free Tier).
* **Version Control:** GitHub.

### Data & Media Infrastructure

* **Database Engine:** Supabase PostgreSQL.
* **Media Storage:** Supabase Storage.

### Third-Party Integrations

* **Mapping:** Mapbox (via `react-map-gl`) to allow for highly customized, stylized map visuals matching the application's design system.

### Performance & Rendering Strategy

* **Rendering:** The application will use a hybrid rendering model: SSG/ISR for the index shell, the default first gallery page, and dedicated bird profile pages; cached paginated server queries for infinite scroll, search, and location filtering.
* **ISR Revalidation:** Cache invalidation strategies will be employed (e.g., time-based revalidation or on-demand via Supabase webhooks) to ensure the gallery and profile pages stay updated when new sightings are added to the database.
* **SEO & Dynamic Metadata:** Dedicated bird profile routes will use Next.js `generateMetadata` to produce dynamic titles, descriptions, canonical metadata, and Open Graph/social preview data from the bird's `common_name`, `scientific_name`, `description`, and `artwork_url`. If `artwork_url` is missing or unsuitable for sharing, a site-level fallback Open Graph image will be used.
* **Metadata Data Fetching:** Bird profile metadata and page rendering should share the same cached server-side data access function where possible, so `generateMetadata` does not introduce duplicate Supabase reads for the same route.
* **Objective:** Cacheable pages and small paginated reads will keep load speeds fast, maintain strong SEO compatibility for dedicated bird profiles, and minimize Supabase egress, database reads, and Vercel Function usage to stay well within free tier limits.
