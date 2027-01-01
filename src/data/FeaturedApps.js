import breathiaMac from "../../public/images/home_breathia_mac.webp";
import breathiaIPhone from "../../public/images/home_breathia_iphone.webp";
import timity from "../../public/images/home_timity.webp";
import licenses from "../../public/images/home_licenses.webp";
import lidarZen from "../../public/images/home_lidarzen.webp";

/**
 * The apps with a large picture on the start page, in order. Names, texts and links come from AppData.js.
 * `look` is the class in FeaturedApp.module.css that arranges the pictures; wide entries take the full width.
 */
export const featuredApps = [
  {
    name: "Breathia",
    look: "breathia",
    wide: true,
    pictures: [
      { src: breathiaMac, alt: "Breathia on a Mac, with the heart rate and HRV of a finished session" },
      { src: breathiaIPhone, alt: "A breathing session in Breathia on an iPhone" },
    ],
  },
  {
    name: "Timity",
    look: "timity",
    pictures: [{ src: timity, alt: "A countdown in Timity: 12 days to go until the trip to Lisbon" }],
  },
  {
    name: "Licenses",
    look: "licenses",
    pictures: [{ src: licenses, alt: "The Licenses window, with a list of libraries and the license of the selected one" }],
  },
  {
    name: "LidarZen",
    look: "lidarzen",
    wide: true,
    pictures: [{ src: lidarZen, alt: "3D model of a furnished apartment, made by LidarZen" }],
  },
];
