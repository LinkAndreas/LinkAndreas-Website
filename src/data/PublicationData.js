const RWTH = "https://hci.rwth-aachen.de";

/** All publications by kind, newest first. `pdfSize` is in MB. */
const publicationCategories = [
  {
    title: "Conference papers",
    publications: [
      {
        year: 2018,
        title: "Use the Force Picker, Luke: Space-Efficient Value Input on Force-Sensitive Mobile Touchscreens",
        authors: ["Christian Corsten", "Simon Voelker", "Andreas Link", "Jan Borchers"],
        venue: "CHI 2018, Montreal, Canada",
        venueName: "Proceedings of the 2018 CHI Conference on Human Factors in Computing Systems",
        award: "Best Paper Honorable Mention",
        summary: "Lets people pick a value, such as a time, by pressing the screen and rolling the thumb. It fits into a single table row, a fifth of the height of the iOS picker, without losing accuracy.",
        doi: "10.1145/3173574.3174235",
        pdf: `${RWTH}/publications/corsten2018a.pdf`,
        pdfSize: 22,
        video: "https://www.youtube.com/watch?v=iEsG7iSzdH0",
        bibTeX: `${RWTH}/bibtex?cite=corsten2018a`,
      },
      {
        year: 2016,
        title: "Understanding Back-to-Front Pinching for Eyes-Free Mobile Touch Input",
        authors: ["Christian Corsten", "Andreas Link", "Thorsten Karrer", "Jan Borchers"],
        venue: "MobileHCI 2016, Florence, Italy",
        venueName: "Proceedings of the 18th International Conference on Human-Computer Interaction with Mobile Devices and Services",
        summary: "Measures how precisely people touch a phone while looking at another screen, guided only by a finger on the back, and how large buttons must be to be hit 96% of the time.",
        doi: "10.1145/2935334.2935371",
        pdf: `${RWTH}/publications/corsten2016a.pdf`,
        pdfSize: 4,
        bibTeX: `${RWTH}/bibtex?cite=corsten2016a`,
      },
    ],
  },
  {
    title: "Theses",
    publications: [
      {
        year: 2017,
        title: "Bidirectional Force Input: Increasing and Decreasing Values on Mobile Devices with the Thumb",
        authors: ["Andreas Link"],
        venue: "Master’s thesis, RWTH Aachen University",
        summary: "Pressing harder can only change a value in one direction. The thesis proposes eighteen designs that work in both, and the two best reach an accuracy of almost 99%.",
        pdf: `${RWTH}/publications/link2017a.pdf`,
        pdfSize: 18,
        bibTeX: `${RWTH}/bibtex?cite=link2017a`,
      },
      {
        year: 2015,
        title: "Understanding Back-to-Front Pinching for Eyes-Free Mobile Touch Input",
        authors: ["Andreas Link"],
        venue: "Bachelor’s thesis, RWTH Aachen University",
        summary: "Uses 18,000 measurements to model how far the thumb lands from the finger on the back of a phone. Correcting for this allows 10% smaller buttons at the same accuracy.",
        pdf: `${RWTH}/publications/link2015a.pdf`,
        pdfSize: 41,
        bibTeX: `${RWTH}/bibtex?cite=link2015a`,
      },
    ],
  },
];

export { publicationCategories };
