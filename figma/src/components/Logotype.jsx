import AmazonLogo from "./AmazonLogo";
import DribbbleLogo from "./DribbbleLogo";
import HubspotLogo from "./HubspotLogo";
import NetflixLogo from "./NetflixLogo";
import NotionLogo from "./NotionLogo";
import ZoomLogo from "./ZoomLogo";


export default function Logotype() {
  return (
    <section className="w-full bg-white px-6 py-8">

      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-8">
        <AmazonLogo />
        <DribbbleLogo />
        <HubspotLogo />
        <NetflixLogo />
        <NotionLogo />
        <ZoomLogo />


      </div>

    </section>
  );
}