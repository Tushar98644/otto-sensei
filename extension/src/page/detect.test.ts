import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { pageFromHtml } from "../testing/mini-dom";
import { applicationForm, detectJobPage } from "./detect";
import { readPagePost } from "./post";

const fixture = (file: string) =>
  readFileSync(new URL(`../../fixtures/${file}`, import.meta.url), "utf8");
const detect = (file: string, url: string, framed = false) =>
  detectJobPage(pageFromHtml(fixture(file), url), framed);

describe("detectJobPage, on any site", () => {
  it("finds a declared JobPosting and reads it", () => {
    const url = "https://www.northwind.example/careers/senior-full-stack-engineer";
    expect(detect("auto/jobposting.html", url)).toEqual({ kind: "post", via: "jsonld" });
    const post = readPagePost(pageFromHtml(fixture("auto/jobposting.html"), url));
    expect(post).toMatchObject({
      site: "other",
      title: "Senior Full-Stack Engineer",
      company: "Northwind",
      source: "jsonld",
    });
    expect(
      detect("careers-jsonld.html", "https://litware.example/careers/product-designer"),
    ).toEqual({ kind: "post", via: "jsonld" });
  });

  it("finds a hiring system's page by its address and one by its markup", () => {
    expect(
      detect(
        "workday.html",
        "https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite/job/US-CA-Remote/Senior-Security-Engineer_JR2022836",
      )?.kind,
    ).toBe("post");
    const icims =
      "<html><body><h1>Warehouse Supervisor</h1><p>Lead the night shift.</p></body></html>";
    expect(
      detectJobPage(
        pageFromHtml(
          icims,
          "https://careers-contoso.icims.com/jobs/4821/warehouse-supervisor/job?in_iframe=1",
        ),
        true,
      ),
    ).toEqual({ kind: "post", via: "ats" });
    const taleo =
      '<html><body><h1>Nurse</h1><div id="requisitionDescriptionInterface">Care.</div></body></html>';
    expect(detectJobPage(pageFromHtml(taleo, "https://jobs.hospital.example/search"))).toEqual({
      kind: "post",
      via: "ats",
    });
  });

  it("leaves a page around a hiring system's frame to the frame", () => {
    expect(detect("auto/ats-frame.html", "https://www.contoso.example/careers/4821")).toEqual({
      kind: "frame",
    });
  });

  it("finds a plain careers page by its address, one Apply and a job's sections", () => {
    const url = "https://proseware.example/careers/customer-success-manager";
    expect(detect("auto/heuristic.html", url)).toEqual({ kind: "post", via: "heuristic" });
    expect(readPagePost(pageFromHtml(fixture("auto/heuristic.html"), url))).toMatchObject({
      title: "Customer Success Manager",
      source: "readable",
    });
    // The same page anywhere else, or in a frame, isn't enough.
    expect(
      detect("auto/heuristic.html", "https://proseware.example/blog/customer-success"),
    ).toBeNull();
    expect(detect("auto/heuristic.html", url, true)).toBeNull();
    // A careers page with no Apply waits for the toolbar button.
    expect(detect("careers-plain.html", "https://proseware.example/careers/csm")).toBeNull();
  });

  it("finds an application form: a resume upload, name and email", () => {
    const url = "https://www.northwind.example/careers/senior-full-stack-engineer/apply";
    expect(detect("auto/apply-form.html", url)).toEqual({ kind: "form" });
    const form = applicationForm(pageFromHtml(fixture("auto/apply-form.html"), url).root);
    expect(form?.getAttribute("id")).toBe("apply");
  });

  it("never takes a sign-in page for an application", () => {
    const page = pageFromHtml(
      fixture("forms/workday-signin.html"),
      "https://example.com/careers/1/apply",
    );
    expect(applicationForm(page.root)).toBeNull();
  });

  it.each([
    [
      "auto/not-news.html",
      "https://dailyledger.example/2026/12/08/jobs/hiring-slows-openings-fall",
    ],
    ["auto/not-shop.html", "https://fabrikam.example/products/trail-runner-2"],
    ["auto/not-shop.html", "https://fabrikam.example/careers/trail-runner-2"],
    ["auto/not-listing.html", "https://proseware.example/careers/jobs"],
    ["auto/not-listing.html", "https://proseware.example/careers/jobs/open"],
  ])("stays away from %s at %s", (file, url) => {
    expect(detect(file, url)).toBeNull();
  });

  it("stays away from pages that aren't web pages, or are mail and banking", () => {
    const mail =
      "<html><body><h1>Inbox</h1><a>Compose</a><p>Your application was received. Responsibilities, requirements, benefits.</p></body></html>";
    expect(
      detectJobPage(pageFromHtml(mail, "https://mail.example.com/mail/u/0/#inbox")),
    ).toBeNull();
    expect(detectJobPage(pageFromHtml(mail, "chrome://extensions/"))).toBeNull();
  });
});
