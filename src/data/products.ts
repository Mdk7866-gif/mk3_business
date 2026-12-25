export type ProductImage = Readonly<{
  src: `/images/products/${string}.webp`;
  alt: string;
}>;

export type Product = Readonly<{
  id: number;
  name: string;
  description: string;
  rateInr: number;
  unit: string | null;
  image: ProductImage | null;
}>;

function photo(file: string, alt: string): ProductImage {
  return { src: `/images/products/${file}.webp` as ProductImage["src"], alt };
}

// Preserve the source titles, order, and rates, including the separate Patta Reiling lines.
// A null unit means the measurement unit has not been confirmed.
export const products: readonly Product[] = [
  { id: 1, name: "C.F.G. Ceiling (3x3)", description: "C.F.G. ceiling in the 3x3 option. Confirm dimensions before ordering.", rateInr: 65, unit: "sq ft", image: photo("01-cfg-ceiling-3x3", "Illustrative square fibre-tile grid ceiling") },
  { id: 2, name: "Patta Reiling", description: "Separate Patta Reiling option. Ask us to confirm the profile and finish.", rateInr: 60, unit: "running ft", image: photo("02-patta-reiling-60", "Illustrative white POP tray ceiling with a narrow border and rounded plaster motifs") },
  { id: 3, name: "C.F.G. Ceiling (3x4)", description: "C.F.G. ceiling in the 3x4 option. Confirm dimensions before ordering.", rateInr: 85, unit: "sq ft", image: photo("03-cfg-ceiling-3x4", "Illustrative rectangular fibre-tile grid ceiling") },
  { id: 4, name: "Patta Reiling", description: "Separate Patta Reiling option. Ask us to confirm the profile and finish.", rateInr: 70, unit: "running ft", image: photo("04-patta-reiling-70", "Illustrative white POP tray ceiling with a stepped border and a larger rounded plaster motif") },
  { id: 5, name: "Gypsum Ceiling", description: "False ceiling made with gypsum boards.", rateInr: 75, unit: "sq ft", image: photo("05-gypsum-ceiling", "Illustrative flat gypsum-board false ceiling") },
  { id: 6, name: "Patta Reiling", description: "Separate Patta Reiling option. Ask us to confirm the profile and finish.", rateInr: 65, unit: "running ft", image: photo("06-patta-reiling-65", "Illustrative close view of a white POP tray border and rounded plaster motif") },
  { id: 7, name: "Gypsum Xpert Section (Gyproc)", description: "Gyproc section work. Ask us to confirm the components included.", rateInr: 95, unit: "qty", image: photo("07-gypsum-expert-section", "Illustrative exposed metal ceiling framework before boards are fitted") },
  { id: 8, name: "Wall Punning (Regular)", description: "A regular skim coat to smooth the wall surface.", rateInr: 32, unit: "sq ft", image: photo("08-wall-punning-regular", "Illustrative regular white wall skim coat in progress") },
  { id: 9, name: "Acoustic Ceiling", description: "Ceiling treatment designed to help reduce echo in a room.", rateInr: 175, unit: "sq ft", image: photo("09-acoustic-ceiling", "Illustrative perforated acoustic ceiling tiles") },
  { id: 10, name: "Curve Ceiling", description: "False ceiling formed with a curved profile.", rateInr: 120, unit: "qty", image: photo("10-curve-ceiling", "Illustrative curved gypsum ceiling cove") },
  { id: 11, name: "Wall Punning (Saint Gobain Gyproc)", description: "A wall-smoothing skim coat using Saint Gobain Gyproc material.", rateInr: 38, unit: "sq ft", image: photo("11-wall-punning-gyproc", "Illustrative smooth white wall skim at an inside corner") },
  { id: 12, name: "Ceiling Level", description: "Ceiling levelling work. Ask us to confirm the scope for your site.", rateInr: 60, unit: "qty", image: photo("12-ceiling-level", "Illustrative laser line used to check ceiling level") },
  { id: 13, name: "Gypsum Partition", description: "An interior divider built with gypsum boards.", rateInr: 145, unit: "sq ft", image: photo("13-gypsum-partition", "Illustrative finished gypsum office partition with a wood door and framed windows") },
  { id: 14, name: "Groove Dhar Round", description: "Round groove detail. Ask us to confirm the profile and location.", rateInr: 25, unit: "qty", image: photo("14-groove-dhar-round", "Illustrative smooth round recessed groove in a white POP ceiling") },
  { id: 15, name: "Double Gypsum Paneling", description: "Paneling with two layers of gypsum board.", rateInr: 130, unit: "sq ft", image: photo("15-double-gypsum-paneling", "Illustrative cut edge showing two gypsum-board layers") },
  { id: 16, name: "Double Paneling Habito Board Gyproc", description: "Double-layer paneling using Gyproc Habito board.", rateInr: 290, unit: "sq ft", image: photo("16-double-habito-paneling", "Illustrative pair of thick gypsum boards showing both layered edges") },
  { id: 17, name: "Flooring Sheet", description: "Ask us to confirm the sheet material and intended use.", rateInr: 27, unit: "sq ft", image: photo("17-flooring-sheet", "Illustrative stack of thin pale flooring sheets") },
  { id: 18, name: "Chicken Mesh Ceiling", description: "Ceiling work using chicken wire mesh. Confirm the finish for your site.", rateInr: 185, unit: "sq ft", image: photo("18-chicken-mesh-ceiling", "Illustrative dark suspended metal mesh ceiling with downlights") },
  { id: 19, name: "Patta Reiling", description: "Separate Patta Reiling option. Ask us to confirm the profile and finish.", rateInr: 90, unit: "running ft", image: photo("19-patta-reiling-90", "Illustrative wide stepped POP tray ceiling with rounded plaster motifs") },
  { id: 20, name: "Light Gala", description: "Ceiling detail for lighting. Ask us to confirm its shape and what is included.", rateInr: 60, unit: "qty", image: photo("20-light-gala", "Illustrative recessed POP ceiling with a central grid panel and empty round light cutouts") },
  { id: 21, name: "Profile Light Reiling", description: "Profile lighting detail. Ask us to confirm the fitting and finish.", rateInr: 80, unit: "running ft", image: photo("21-profile-light-reiling", "Illustrative nested rectangular LED profile lines in a white false ceiling") },
];
