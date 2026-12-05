# Image preservation

The 26 uploaded images previously served by `static.readdy.ai` are preserved byte-for-byte in `originals/`. `manifest.json` records their source URLs and SHA-256 hashes. Optimized WebP display copies (maximum width 1600 pixels, without enlargement) are in `local/`. Existing local spice photos and QR assets remain in place.

The owner requested that current product photos remain pending a new replacement set. This migration changes hosting and compression, not depicted packaging or product content. Remaining generated-image URLs were not substituted with invented product photos. Uploaded assets are existing website material, not independent verification of provenance, permission, identity or current packaging.

The incorporation certificate is separate, under `assets/documents/`, and was not optimized or modified. Its hash is checked by the regression suite.

Original image files and this manifest are preserved in the repository but excluded from the public `dist` build. The public incorporation image remains included.
