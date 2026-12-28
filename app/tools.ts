export const tools = [
  {
    title: "Resume Builder",
    icon: "resume",
    screen: "resume",
    summary: "Turn your career profile into a polished PDF resume.",
    tip: "Start with your experience, education and skills. Preview the layout, edit your details and share a PDF when you’re ready.",
  },
  {
    title: "Application Tracker",
    icon: "tracker",
    screen: "applications",
    summary: "Keep track of every role, from application to offer.",
    tip: "Add the company and role when you apply. Update the stage as you hear back and keep the full history in one place.",
  },
  {
    title: "Interview Prep",
    icon: "interview",
    screen: "interview",
    summary: "Practice common questions and save your answers.",
    tip: "Pick a question and use the STAR prompts to describe the situation, your task, the action you took and the result.",
  },
  {
    title: "Salary Calculator",
    icon: "salary",
    screen: "salary",
    summary: "Compare offers with estimated Philippine take-home pay.",
    tip: "Choose a pay period and add allowances or deductions. Compare estimated monthly pay across two offers.",
  },
  {
    title: "Career Calendar",
    icon: "calendar",
    screen: "calendar",
    summary: "See upcoming interviews alongside application dates.",
    tip: "Schedule an interview in the tracker, then select its date on the calendar to review the company and role.",
  },
  {
    title: "Skills Assessment",
    icon: "skills",
    screen: "skills",
    summary: "Identify skill gaps and set weekly learning goals.",
    tip: "Rate your confidence in four skills. Choose one to practice and break your goal into steps for the week.",
  },
  {
    title: "Cover Letter Builder",
    icon: "letter",
    screen: "cover-letter",
    summary: "Tailor a letter to each job using your profile.",
    tip: "Enter the job details, decide whether to include your education and personalize the draft before exporting.",
  },
  {
    title: "Career Profile",
    icon: "profile",
    screen: "profile",
    summary: "Keep your work history, education and skills together.",
    tip: "Save each section as you go. Your profile supplies details for your resume and cover letters so you only enter them once.",
  },
] as const;

export type ToolScreen = (typeof tools)[number]["screen"];
