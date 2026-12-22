# GIS Permission Model

Each permission is independent: true, false, UNKNOWN, or PROHIBITED. Only literal true authorizes an operation. All other values deny.

Operations: remote_visualization, local_download, offline_caching, modification, derivative_generation, derivative_use, redistribution, public_distribution, commercial_use, commercial_distribution.

Authorization also requires APPROVED or INTEGRATED state, an operation-specific entry in approved_operations, and valid non-expired evidence (64-character SHA-256 plus capture timestamp). Public/commercial distribution additionally requires redistribution=true. Approval requires an explicit administrator decision naming intended operations.

The loader checks permissions before invoking a fetcher or cache writer. Remote visualization does not imply local download, caching, modification, derivative use, or redistribution.
