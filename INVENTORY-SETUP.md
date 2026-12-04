# Cabrera inventory

The GitHub Pages website reads `inventory.json` for both the autos page and the featured vehicle on the homepage. Only records with `"status": "available"` appear on the public pages. The GitHub repository is public, so only enter information suitable for public viewing.

## Update a listing

1. [Open inventory.json in the GitHub editor](https://github.com/huntry1127/CabreraAuto/edit/main/inventory.json) while signed into an account with repository write access.
2. Find the listing by year, make, and model. Change `price` to a number or `null` for “Call for price.” Set `status` to `"sold"` or `"hidden"` to remove it from the listings.
3. Commit the change to `main`. After GitHub Pages deploys, check the [public autos page](https://cabreraautoservices.com/autos-for-sale.html).

For a new listing, copy an existing entry and replace its values. Use a unique `id`, an ISO date for `createdAt` (such as `"2026-12-03"`), and numeric values for `year`, `price`, and `mileage`. Upload new photos under `assets/` and use their repository-relative paths in the `images` array. The first photo is the cover. Use short filenames with letters, digits, and hyphens.

The original Studio and dataset remain available for archived records. The five published Available listings were copied into GitHub, including their existing CDN photo URLs. Editing the original Studio does not update the GitHub Pages inventory.
