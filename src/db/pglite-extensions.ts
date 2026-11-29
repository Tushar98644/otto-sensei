import { pg_trgm } from "@electric-sql/pglite/contrib/pg_trgm";

// The contrib extensions the migrations create (pg_trgm for listings_search_idx); every PGlite that runs them loads these.
export const PGLITE_EXTENSIONS = { pg_trgm };
