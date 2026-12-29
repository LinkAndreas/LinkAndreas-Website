import React from "react";
import Image from 'next/image'
import Head from "next/head";
import { pageSeo, SITE_URL } from "../util/seo.js";
import AppInfo from "../components/AppInfo.js";
import MacAppStoreBadge from "../components/MacAppStoreBadge.js";
import Feature from "../components/Feature.js";
import FeatureGrid from "../components/FeatureGrid.js";
import AppleLegalNotes from "../components/AppleLegalNotes.js";
import styles from "../styles/Licenses.module.css";

import screenshot from "../../public/images/licenses_app.png";
import appIcon from "../../public/images/licenses_appIcon.png";
import swiftPmIcon from "../../public/images/licenses_SwiftPM.png";
import carthageIcon from "../../public/images/licenses_Carthage.png";
import cocoaPodsIcon from "../../public/images/licenses_CocoaPods.png";
import csvIcon from "../../public/images/licenses_CSV.png";

export default function Licenses() {
  return (
    <>
      <Head>
        {/* Next SEO tags */}
        {
          pageSeo({
            title: "Licenses for Mac: Export Dependency Licenses – Andreas Link",
            description: "Licenses is a macOS app that collects the licenses of your SwiftPM, Carthage and CocoaPods dependencies and exports them as a CSV spreadsheet.",
            path: "/licenses",
            images: [
              {
                url: `${SITE_URL}/images/licenses_app.png`,
                width: 2282,
                height: 1342,
                alt: 'The Licenses app on the Mac',
                type: 'image/png',
              }
            ],
          })
        }
      </Head>
      <div className={styles.licensesContainer}>
        <AppInfo
          title="Licenses"
          subtitle="Spot and export licenses"
          icon={appIcon}
        />
        <Image
          className={styles.licensesAppScreenshot}
          src={screenshot}
          alt="Licenses on the Mac"
        />
        <MacAppStoreBadge url="https://apps.apple.com/us/app/licenses/id1545822966" />
        <FeatureGrid>
          <Feature
            title="SwiftPM Manifests"
            subtitle='Import "Package.resolved" manifest files.'
            icon={swiftPmIcon}
            alt="SwiftPM Manifests"
          />
          <Feature
            title="Carthage Manifests"
            subtitle='Import "Cartfile.resolved" manifest files.'
            icon={carthageIcon}
            alt="Carthage Manifests"
          />
          <Feature
            title="CocoaPods Manifests"
            subtitle='Import "Podfile.lock" manifest files.'
            icon={cocoaPodsIcon}
            alt="CocoaPods Manifests"
          />
          <Feature
            title="CSV Export"
            subtitle="Export licenses as spreadsheet file."
            icon={csvIcon}
            alt="CSV Support"
          />
        </FeatureGrid>
        <AppleLegalNotes />
      </div>
    </>
  );
}