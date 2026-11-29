import { directionsUrl, mapsUrl, site } from "@/config/site";

const hospital = "Healthway Qualimed Hospital, Donato Pison Ave, Mandurriao, Iloilo City";

describe("Google Maps links", () => {
  it("open the hospital's Google listing until the clinic has its own profile", () => {
    const url = new URL(mapsUrl({ ...site.location, googleProfileUrl: null }));

    expect(`${url.origin}${url.pathname}`).toBe("https://www.google.com/maps/search/");
    expect(url.searchParams.get("api")).toBe("1");
    expect(url.searchParams.get("query")).toBe(hospital);
  });

  it("use the clinic's Google profile once it's set", () => {
    const profile = "https://maps.app.goo.gl/clinic";

    expect(mapsUrl({ ...site.location, googleProfileUrl: profile })).toBe(profile);
  });

  it("route directions to the hospital by name, not a bare street address", () => {
    expect(new URL(directionsUrl()).searchParams.get("destination")).toBe(hospital);
  });
});
