import breathiaIcon from "../../public/images/apps_breathia.webp";
import timityIcon from "../../public/images/apps_timity.webp";
import imgZenIcon from "../../public/images/apps_imgzen.webp";
import licensesIcon from "../../public/images/apps_licenses.webp";
import storyframeIcon from "../../public/images/apps_storyframe.webp";
import tandemIcon from "../../public/images/apps_tandem.webp";
import terraDeltaIcon from "../../public/images/apps_terradelta.webp";
import lidarZenIcon from "../../public/images/apps_lidarzen.webp";
import peekGlassIcon from "../../public/images/apps_peekglass.webp";

/** All apps by availability. Move an app out of "Coming soon" when it is released. */
const appCategories = [
  {
    title: "In the App Store",
    apps: [
      {
        name: "Breathia",
        url: "https://breathia.linkandreas.de",
        icon: breathiaIcon,
        platforms: "iPhone, iPad, Mac and Apple Watch",
        description: "Guided breathing exercises that show live how your heart rate and HRV respond, with a Bluetooth heart-rate sensor.",
      },
      {
        name: "Timity",
        url: "https://timity.linkandreas.de",
        icon: timityIcon,
        platforms: "iPhone, iPad, Mac and Apple Watch",
        description: "Countdowns to birthdays, trips and deadlines, and calculators for everyday questions about time.",
      },
      {
        name: "ImgZen",
        url: "https://imgzen.linkandreas.de",
        icon: imgZenIcon,
        platforms: "iPhone and iPad",
        description: "Converts photos and images between JPEG, HEIC, WebP, PNG, TIFF and BMP, many at once and entirely on your device.",
      },
      {
        name: "Licenses",
        url: "https://licenses.linkandreas.de",
        icon: licensesIcon,
        platforms: "Mac",
        description: "Collects the licenses of your SwiftPM, Carthage and CocoaPods dependencies and exports them as a spreadsheet.",
      },
    ],
  },
  {
    title: "On the web",
    apps: [
      {
        name: "Storyframe",
        url: "https://screenshots.linkandreas.de",
        icon: storyframeIcon,
        platforms: "Web",
        description: "Turns raw app screenshots into App Store screenshots with device frames and headlines, for every device and language.",
      },
      {
        name: "Tandem",
        url: "https://tandem.linkandreas.de",
        icon: tandemIcon,
        platforms: "Web",
        description: "Assigns feedback partners in a team, round after round, without repeating a pair.",
      },
      {
        name: "TerraDelta",
        url: "https://terra.linkandreas.de",
        icon: terraDeltaIcon,
        platforms: "Web",
        description: "Compares two aerial photos of the same area and uses AI to find what has changed, such as new buildings and roads.",
      },
    ],
  },
  {
    title: "Coming soon",
    apps: [
      {
        name: "LidarZen",
        url: "https://lidarzen.linkandreas.de",
        icon: lidarZenIcon,
        platforms: "iPhone and iPad",
        description: "Scans a whole floor with the LiDAR Scanner and turns it into a floor plan, the living area and a 3D model.",
      },
      {
        name: "PeekGlass",
        url: "https://peekglass.linkandreas.de",
        icon: peekGlassIcon,
        platforms: "Mac",
        description: "Mirrors your iPhone or iPad on your Mac inside a realistic device frame, for screenshots and recordings.",
      },
    ],
  },
];

export { appCategories };
