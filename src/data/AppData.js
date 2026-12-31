import breathiaIcon from "../../public/images/apps_breathia.webp";
import timityIcon from "../../public/images/apps_timity.webp";
import imgZenIcon from "../../public/images/apps_imgzen.webp";
import licensesIcon from "../../public/images/apps_licenses.webp";
import storyframeIcon from "../../public/images/apps_storyframe.webp";
import tandemIcon from "../../public/images/apps_tandem.webp";
import terraDeltaIcon from "../../public/images/apps_terradelta.webp";
import lidarZenIcon from "../../public/images/apps_lidarzen.webp";
import peekGlassIcon from "../../public/images/apps_peekglass.webp";

/** All apps by availability. `webApp` is the address of an app that runs in the browser. When an app is released, move it out of "Coming soon" and add its `appStore` link. */
const appCategories = [
  {
    title: "In the App Store",
    apps: [
      {
        name: "Breathia",
        website: "https://breathia.linkandreas.de",
        appStore: "https://apps.apple.com/app/id6812983709",
        icon: breathiaIcon,
        platforms: "iPhone, iPad, Mac and Apple Watch",
        description: "Guided breathing with live heart rate and HRV from a Bluetooth sensor.",
      },
      {
        name: "Timity",
        website: "https://timity.linkandreas.de",
        appStore: "https://apps.apple.com/app/id491746507",
        icon: timityIcon,
        platforms: "iPhone, iPad, Mac and Apple Watch",
        description: "Countdowns to birthdays, trips and deadlines, plus time calculators.",
      },
      {
        name: "ImgZen",
        website: "https://imgzen.linkandreas.de",
        appStore: "https://apps.apple.com/app/id6757331137",
        icon: imgZenIcon,
        platforms: "iPhone and iPad",
        description: "Converts images between JPEG, HEIC, WebP, PNG, TIFF and BMP, on your device.",
      },
      {
        name: "Licenses",
        website: "https://licenses.linkandreas.de",
        appStore: "https://apps.apple.com/app/id1545822966",
        icon: licensesIcon,
        platforms: "Mac",
        description: "Exports the licenses of your SwiftPM, Carthage and CocoaPods dependencies as a spreadsheet.",
      },
    ],
  },
  {
    title: "On the web",
    apps: [
      {
        name: "Storyframe",
        webApp: "https://screenshots.linkandreas.de",
        icon: storyframeIcon,
        description: "Turns raw app screenshots into App Store screenshots, for every device and language.",
      },
      {
        name: "Tandem",
        webApp: "https://tandem.linkandreas.de",
        icon: tandemIcon,
        description: "Assigns feedback partners in a team, round after round, without repeating a pair.",
      },
      {
        name: "TerraDelta",
        webApp: "https://terra.linkandreas.de",
        icon: terraDeltaIcon,
        description: "Finds what has changed between two aerial photos, such as new buildings and roads.",
      },
    ],
  },
  {
    title: "Coming soon",
    apps: [
      {
        name: "LidarZen",
        website: "https://lidarzen.linkandreas.de",
        icon: lidarZenIcon,
        platforms: "iPhone and iPad",
        description: "Turns a LiDAR scan of a whole floor into a floor plan, the living area and a 3D model.",
      },
      {
        name: "PeekGlass",
        website: "https://peekglass.linkandreas.de",
        icon: peekGlassIcon,
        platforms: "Mac",
        description: "Mirrors your iPhone or iPad on your Mac, in a device frame for screenshots and recordings.",
      },
    ],
  },
];

export { appCategories };
