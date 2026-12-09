import { describe, expect, it } from "vitest";
import { jobKey, jobPageUrl, sameJob } from "./job-key";

const WORKDAY =
  "https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite/job/US-CA-Remote/Senior-Infrastructure-Security-Engineer---EDA-Clusters_JR2028279";

describe("sameJob", () => {
  it("keeps a Workday job through every apply step, its rewritten address and its sign-in", () => {
    const steps = [
      `${WORKDAY}?source=linkedin`,
      `${WORKDAY.replace("US-CA-Remote", "US%2C-CA%2C-Remote")}/apply`,
      `${WORKDAY.replace("US-CA-Remote", "US%2C-CA%2C-Remote")}/apply/applyManually`,
      `${WORKDAY}/apply/autofillWithResume?step=2`,
      `${WORKDAY}/apply/useMyLastApplication`,
      `https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite/login?redirect=${encodeURIComponent(
        new URL(`${WORKDAY}/apply/applyManually`).pathname,
      )}`,
    ];
    for (const step of steps) expect(sameJob(WORKDAY, step), step).toBe(true);
    expect(sameJob(WORKDAY, WORKDAY.replace("JR2028279", "JR2028280"))).toBe(false);
    expect(sameJob(WORKDAY, WORKDAY.replace("nvidia.wd5", "other.wd5"))).toBe(false);
    expect(
      jobKey("https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite"),
    ).toBeNull();
  });

  it("keeps Greenhouse, Lever and Ashby jobs through their forms and thank-you pages", () => {
    expect(
      sameJob(
        "https://job-boards.greenhouse.io/acme/jobs/123",
        "https://job-boards.greenhouse.io/acme/jobs/123/confirmation",
      ),
    ).toBe(true);
    const lever = "https://jobs.lever.co/acme/8befaec7-bb9f-4cf3-a48c-46b5e3886bf3";
    expect(sameJob(lever, `${lever}/apply`)).toBe(true);
    expect(sameJob(lever, `${lever}/thanks`)).toBe(true);
    const ashby = "https://jobs.ashbyhq.com/acme/8befaec7-bb9f-4cf3-a48c-46b5e3886bf3";
    expect(sameJob(ashby, `${ashby}/application`)).toBe(true);
  });

  it("keeps a job on any other site through its /apply pages, and nothing else", () => {
    const job = "https://www.northwind.example/careers/senior-full-stack-engineer";
    expect(sameJob(job, `${job}/apply`)).toBe(true);
    expect(sameJob(job, `${job}/apply/step-2`)).toBe(true);
    expect(sameJob(job, "https://www.northwind.example/careers/data-engineer")).toBe(false);
    expect(sameJob(job, "https://www.northwind.example/careers")).toBe(false);
    expect(sameJob("not a url", "not a url")).toBe(false);
  });

  it('keeps a job through "/applications/new" and points an apply step at the job\'s own page', () => {
    const post =
      "https://workwithus.pinpointhq.com/en/postings/6fc547ee-7139-41eb-92c8-add28d89e8c5";
    expect(sameJob(post, `${post}/applications/new`)).toBe(true);
    expect(jobPageUrl(`${post}/applications/new`)).toBe(post);
    expect(
      jobPageUrl("https://urrly.breezy.hr/p/f5c96237341d-junior-software-engineer/apply"),
    ).toBe("https://urrly.breezy.hr/p/f5c96237341d-junior-software-engineer");
    expect(jobPageUrl("https://apply.workable.com/huggingface/j/2F83B48969/apply/")).toBe(
      "https://apply.workable.com/huggingface/j/2F83B48969",
    );
  });
});
