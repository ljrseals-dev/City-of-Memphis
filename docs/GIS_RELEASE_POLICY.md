# GIS Release Policy

GIS release validation runs independently from ordinary engine build/typecheck. Engine development may continue while all real Memphis datasets remain pending.

The release gate fails if any source artifact appears under restricted or pending-review directories, or if an approved/release directory contains files without APPROVED/INTEGRATED state, public_distribution=true, redistribution=true, and an evidence hash. Unregistered directories fail closed.

Do not copy unresolved sources into public assets, dist bundles, downloadable archives, or distributable derivatives. Do not silently cache. Only independently authored synthetic fixtures may be committed in test-fixtures; they must be labelled synthetic and not authoritative Memphis geography.
