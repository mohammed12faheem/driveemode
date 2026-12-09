import { createFileRoute } from "@tanstack/react-router";
import { Intro, Nav } from "@/components/site/Nav";
import { About, Fleet, Hero, Journey, Locations } from "@/components/site/Story";
import { Business, Dashboard, DriverApp, Service, Technology, TrackingSecurity } from "@/components/site/Platform";
import { Contact, Footer, Odyssey, Operations, Vision, Why } from "@/components/site/Closing";

const title = "DriveeMode — EV Fleet Leasing & Mobility Technology";
const description = "DriveeMode provides electric vehicle leasing, driver support and fleet management in Hyderabad and Bangalore.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Intro />
      <Nav />
      <main>
        <Hero /><About /><Journey /><Locations /><Fleet /><Business /><Technology /><DriverApp /><Dashboard /><TrackingSecurity /><Service /><Operations /><Odyssey /><Why /><Vision /><Contact />
      </main>
      <Footer />
    </>
  );
}
