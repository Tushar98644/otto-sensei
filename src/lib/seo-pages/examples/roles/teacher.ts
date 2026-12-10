import type { RoleExample } from "../types";

export const teacher = {
  slug: "teacher",
  role: "Teacher",
  occupation: "25-2031.00",
  titles: ["High School Teacher", "English Teacher", "Math Teacher"],
  updated: "2026-12-10",
  card: "Student growth, pass rates and classrooms that run, in a high school English room.",
  description:
    "A teacher resume example with lines on student growth, pass rates and routines in numbers, plus the credential and lesson planning skills posts ask for.",
  intro:
    "Principals read teacher resumes for three things: what and who you teach, how your students grew, and what you add to the school beyond your room. This example shows a high school English teacher's work in reading growth, AP results and a program he built.",
  person:
    "Michael is made up: a high school English teacher with 8 years in 2 public high schools in Sacramento. Names, companies and numbers are invented.",
  resume: {
    title: "Teacher resume",
    template: "minimal",
    basics: {
      name: "Michael Brennan",
      headline: "High School English Teacher",
      email: "michael.brennan@example.com",
      phone: "+1 916 555 0131",
      location: "Sacramento, CA",
      links: [{ label: "Portfolio", url: "michael-brennan.example.com" }],
    },
    summary:
      "High school English teacher with 8 years teaching grades 9 to 12, including AP English Language. Plans clear units, keeps a calm and busy classroom, and helps struggling readers catch up.",
    experience: [
      {
        company: "Cedar Fork High School",
        title: "English Teacher",
        location: "Sacramento, CA",
        startDate: "Aug 2021",
        endDate: "Present",
        bullets: [
          "Teach 5 sections of 10th grade English and AP English Language, about 160 students a year, with 72% of AP students scoring 3 or higher.",
          "Rewrote the 10th grade essay unit with 3 colleagues around daily writing, raising students at grade level on the district test from 48% to 63%.",
          "Started a lunchtime reading lab for 30 students 2 or more grades behind, and 21 of them gained at least 1 grade level in a year.",
          "Mentor 2 new teachers a year through the induction program, with weekly observations and planning time.",
        ],
      },
      {
        company: "Tule Meadow High School",
        title: "English Teacher",
        location: "Elk Grove, CA",
        startDate: "Aug 2018",
        endDate: "Jun 2021",
        bullets: [
          "Taught 9th grade English to 150 students a year, including 2 co-taught sections where a third of students had IEPs.",
          "Moved all course work to Google Classroom during distance learning in 2 weeks, keeping weekly work turned in above 80%.",
        ],
      },
    ],
    education: [
      {
        school: "Sierra Larkfield University",
        degree: "Teaching Credential Program",
        field: "Secondary English",
        startDate: "2017",
        endDate: "2018",
      },
      {
        school: "Sierra Larkfield University",
        degree: "B.A.",
        field: "English",
        startDate: "2013",
        endDate: "2017",
      },
    ],
    skills: [
      {
        label: "Teaching",
        items: [
          "Lesson planning",
          "Classroom management",
          "Differentiated instruction",
          "Co-teaching",
          "Writing instruction",
          "AP English Language",
        ],
      },
      { label: "Tools", items: ["Google Classroom", "Turnitin", "Aeries", "Google Workspace"] },
    ],
    certifications: [
      {
        name: "Clear Single Subject Teaching Credential: English",
        issuer: "California Commission on Teacher Credentialing",
        date: "2020",
      },
    ],
  },
  lines: [
    {
      weak: "Responsible for teaching English to high school students.",
      strong:
        "Teach 5 sections of 10th grade English and AP English Language, about 160 students a year, with 72% of AP students scoring 3 or higher.",
    },
    {
      weak: "Helped struggling readers improve.",
      strong:
        "Started a lunchtime reading lab for 30 students 2 or more grades behind, and 21 of them gained at least 1 grade level in a year.",
    },
    {
      weak: "Passionate educator who loves working with students.",
      strong:
        "Rewrote the 10th grade essay unit with 3 colleagues around daily writing, raising students at grade level on the district test from 48% to 63%.",
    },
  ],
  skills: [
    {
      label: "Teaching",
      items: [
        "Lesson planning",
        "Classroom management",
        "Differentiated instruction",
        "Curriculum development",
      ],
    },
    {
      label: "Students and tools",
      items: ["Special education", "Google Classroom", "Google Workspace"],
    },
  ],
  tips: [
    {
      title: "Lead with subject, grades and credential",
      text: "Write the subject and grade levels in your headline, and list your credential or license with its state, subject and year. Schools can only hire into roles your credential covers.",
    },
    {
      title: "Show growth, not only scores",
      text: "Pass rates are useful, but growth tells more: reading levels gained, students moved to grade level, a course with more students passing than before. Give the before and after.",
    },
    {
      title: "Add what you do beyond your room",
      text: "Mentoring, clubs, coaching, a curriculum team or a family night. Principals hire for the school, not only the class.",
    },
  ],
  mistakes: [
    {
      title: "Duties every teacher has",
      text: "“Planned lessons and graded papers” is true of every teacher. Say what you taught, to whom, and what changed for students.",
    },
    {
      title: "Words with no proof",
      text: "“Passionate educator” tells a principal nothing new. A program you started, or growth your students made, shows it.",
    },
    {
      title: "Hiding work with diverse learners",
      text: "Co-teaching, IEP and 504 plans, and English learner support are things many schools hire for. If you have done them, name them with numbers.",
    },
  ],
  faq: [
    {
      question: "What should a teacher resume include?",
      answer:
        "Your credential or license with state and subject, grades and subjects taught, class sizes, student growth or results, your work with diverse learners, the tools you use, and roles outside the classroom.",
    },
    {
      question: "How do I write a teacher resume for my first job?",
      answer:
        "Lead with your credential or license status and your student teaching: the school, the grades, the subject and what you taught. Add tutoring, coaching or camp work with young people.",
    },
    {
      question: "Should I add test scores to a teacher resume?",
      answer:
        "Yes, if they are fair and you can stand behind them. Pair a pass rate with how many students and what they started from, and never share data about a single student.",
    },
  ],
  related: ["social-worker", "administrative-assistant", "new-grad"],
} as const satisfies RoleExample;
