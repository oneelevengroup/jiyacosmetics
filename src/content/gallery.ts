/**
 * Before & After gallery data.
 *
 * To add a real case: give it `before` and `after` image paths (place the files
 * in /public/images/gallery/) and set `placeholder: false`. Items with
 * placeholder:true render a tasteful "coming soon" card. Categories match the
 * service category ids.
 */

export type GalleryCategory = {
  id: string;
  label: string;
};

export const galleryCategories: GalleryCategory[] = [
  { id: "all", label: "All" },
  { id: "eyelid", label: "Eye" },
  { id: "face", label: "Face" },
  { id: "nonsurgical", label: "Non-Surgical" },
  { id: "hair", label: "Hair" },
];

export type GalleryItem = {
  id: string;
  category: string;
  procedure: string;
  /** Combined before/after image (before on top, after on bottom). */
  image?: string;
  /** Or a separate before + after pair. */
  before?: string;
  after?: string;
  placeholder: boolean;
};

// Real before/after results (each image is before on top, after on bottom, unless
// noted). Procedure labels are best-guess from the photos, correct as needed.
const G = "/images/gallery";
export const galleryItems: GalleryItem[] = [
  // Eye / eyelid — real labeled cases (each image is a before/after)
  { id: "e1", category: "eyelid", procedure: "Endoscopic Brow & Midface Lift with Upper & Lower Blepharoplasty", image: `${G}/ba-eye-01.jpg`, placeholder: false },
  { id: "e2", category: "eyelid", procedure: "Lower Blepharoplasty with Fat Grafting & Laser Resurfacing", image: `${G}/ba-eye-02.jpg`, placeholder: false },
  { id: "e3", category: "eyelid", procedure: "Endoscopic Brow & Midface Lift with Upper & Lower Blepharoplasty", image: `${G}/ba-eye-03.jpg`, placeholder: false },
  { id: "e4", category: "eyelid", procedure: "Lower Blepharoplasty with Extended Approach for Festoons", image: `${G}/ba-eye-04.jpg`, placeholder: false },
  { id: "e5", category: "eyelid", procedure: "Upper Blepharoplasty with Ptosis Repair", image: `${G}/ba-eye-05.jpg`, placeholder: false },
  { id: "e6", category: "eyelid", procedure: "Endoscopic Brow Lift with Upper Blepharoplasty", image: `${G}/ba-eye-06.jpg`, placeholder: false },
  { id: "e7", category: "eyelid", procedure: "Lower Blepharoplasty with Skin Pinch & Laser Resurfacing", image: `${G}/ba-eye-07.jpg`, placeholder: false },
  { id: "e8", category: "eyelid", procedure: "Lower Blepharoplasty with Fat Grafting & Laser Resurfacing", image: `${G}/ba-eye-08.jpg`, placeholder: false },
  { id: "e9", category: "eyelid", procedure: "Lower Blepharoplasty with Fat Grafting & Laser Resurfacing", image: `${G}/ba-eye-09.jpg`, placeholder: false },
  { id: "e10", category: "eyelid", procedure: "Lower Blepharoplasty with Fat Grafting, SOOF Lift & Laser Resurfacing", image: `${G}/ba-eye-10.jpg`, placeholder: false },
  { id: "e11", category: "eyelid", procedure: "Upper Blepharoplasty with Double Eyelid Surgery", image: `${G}/ba-eye-11.jpg`, placeholder: false },
  { id: "e12", category: "eyelid", procedure: "Upper & Lower Blepharoplasty", image: `${G}/ba-eye-12.jpg`, placeholder: false },
  { id: "e13", category: "eyelid", procedure: "Upper Blepharoplasty", image: `${G}/ba-eye-13.jpg`, placeholder: false },
  { id: "e14", category: "eyelid", procedure: "Upper & Lower Blepharoplasty with Ptosis Repair", image: `${G}/ba-eye-14.jpg`, placeholder: false },
  { id: "e15", category: "eyelid", procedure: "Endoscopic Brow Lift with Upper & Lower Blepharoplasty, Fat Grafting, Skin Pinch & Laser Resurfacing", image: `${G}/ba-eye-15.jpg`, placeholder: false },
  { id: "e16", category: "eyelid", procedure: "Upper Blepharoplasty with Ptosis Repair", image: `${G}/ba-eye-16.jpg`, placeholder: false },
  { id: "e17", category: "eyelid", procedure: "Upper Blepharoplasty with Ptosis Repair", image: `${G}/ba-eye-17.jpg`, placeholder: false },
  { id: "e18", category: "eyelid", procedure: "Lower Blepharoplasty with Fat Grafting & Laser Resurfacing", image: `${G}/ba-eye-18.jpg`, placeholder: false },
  { id: "e19", category: "eyelid", procedure: "Lower Blepharoplasty with Fat Grafting & Laser Resurfacing", image: `${G}/ba-eye-19.jpg`, placeholder: false },
  { id: "e20", category: "eyelid", procedure: "Revision Lower Blepharoplasty with Endoscopic Midface Lift & Canthoplasty", image: `${G}/ba-eye-20.jpg`, placeholder: false },
  { id: "e21", category: "eyelid", procedure: "Upper & Lower Blepharoplasty with Fat Grafting & Laser Resurfacing", image: `${G}/ba-eye-21.jpg`, placeholder: false },
  { id: "e22", category: "eyelid", procedure: "Lower Blepharoplasty with Fat Grafting & Laser Resurfacing", image: `${G}/ba-eye-22.jpg`, placeholder: false },
  { id: "e23", category: "eyelid", procedure: "Upper Blepharoplasty", image: `${G}/ba-eye-23.jpg`, placeholder: false },
  { id: "e24", category: "eyelid", procedure: "Upper Blepharoplasty with Ptosis Repair", image: `${G}/ba-eye-24.jpg`, placeholder: false },
  { id: "e25", category: "eyelid", procedure: "Upper & Lower Blepharoplasty with Skin Pinch & Laser Resurfacing", image: `${G}/ba-eye-25.jpg`, placeholder: false },
  { id: "e26", category: "eyelid", procedure: "Endoscopic Brow Lift with Upper Blepharoplasty", image: `${G}/ba-eye-26.jpg`, placeholder: false },
  { id: "e27", category: "eyelid", procedure: "Lower Blepharoplasty with Fat Grafting", image: `${G}/ba-eye-27.jpg`, placeholder: false },
  { id: "e28", category: "eyelid", procedure: "Upper & Lower Blepharoplasty with Ptosis Repair, Fat Grafting & Laser Resurfacing", image: `${G}/ba-eye-28.jpg`, placeholder: false },
  { id: "e29", category: "eyelid", procedure: "Upper Blepharoplasty", image: `${G}/ba-eye-29.jpg`, placeholder: false },
  { id: "e30", category: "eyelid", procedure: "Endoscopic Brow Lift with Upper Blepharoplasty & Ptosis Repair, Lower Blepharoplasty", image: `${G}/ba-eye-30.jpg`, placeholder: false },
  { id: "e31", category: "eyelid", procedure: "Upper Blepharoplasty", image: `${G}/ba-eye-31.jpg`, placeholder: false },
  { id: "e32", category: "eyelid", procedure: "Blepharoplasty", image: `${G}/ba-eye-32.jpg`, placeholder: false },
  { id: "e33", category: "eyelid", procedure: "Upper & Lower Blepharoplasty", image: `${G}/ba-eye-33.jpg`, placeholder: false },
  { id: "e34", category: "eyelid", procedure: "Blepharoplasty", image: `${G}/ba-eye-34.jpg`, placeholder: false },
  { id: "e35", category: "eyelid", procedure: "Lower Blepharoplasty & Midface Rejuvenation", image: `${G}/ba-eye-35.jpg`, placeholder: false },
  { id: "e36", category: "eyelid", procedure: "Lower Blepharoplasty", image: `${G}/ba-eye-36.jpg`, placeholder: false },
  { id: "e37", category: "eyelid", procedure: "Blepharoplasty", image: `${G}/ba-eye-37.jpg`, placeholder: false },
  { id: "e38", category: "eyelid", procedure: "Lower Blepharoplasty", image: `${G}/ba-eye-38.jpg`, placeholder: false },
  { id: "e39", category: "eyelid", procedure: "Blepharoplasty", image: `${G}/ba-eye-39.jpg`, placeholder: false },
  { id: "e40", category: "eyelid", procedure: "Lower Blepharoplasty", image: `${G}/ba-eye-40.jpg`, placeholder: false },
  // Hair
  { id: "h1", category: "hair", procedure: "Hair Restoration", image: `${G}/ba-hair-01.jpg`, placeholder: false },
  // Face / neck — existing cases (kept pending review of retired face services)
  { id: "f1", category: "face", procedure: "Deep Plane Face & Neck Lift", image: `${G}/ba-deepplane-facelift.jpg`, placeholder: false },
  { id: "f2", category: "face", procedure: "Face & Neck Lift", image: `${G}/ba-face-neck-profile.jpg`, placeholder: false },
  { id: "f3", category: "face", procedure: "Facelift", image: `${G}/IMG_1549.JPG`, placeholder: false },
  { id: "f4", category: "face", procedure: "Face & Neck Lift", image: `${G}/IMG_1828.JPG`, placeholder: false },
  { id: "f5", category: "face", procedure: "Neck Lift", image: `${G}/IMG_1362.JPG`, placeholder: false },
  { id: "f6", category: "face", procedure: "Neck Lift", image: `${G}/IMG_4668.JPG`, placeholder: false },
  { id: "f7", category: "face", procedure: "Lip Lift", image: `${G}/IMG_2972.JPG`, placeholder: false },
];
