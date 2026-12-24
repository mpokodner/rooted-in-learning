/**
 * DRAFT COPY — owner review required
 * Public Phase 1 strings. Claims tests scan this file.
 */

import { COMPANY_NAME, PRODUCT_NAME } from "@/config/site";

export const copy = {
  home: {
    eyebrow: "Grades 3–8 ELA and math",
    heroTitle: "Everything you're asked to teach, woven into one plan.",
    heroLead:
      "Your data decides what's next. Built to work alongside the curriculum you already have.",
    launchTitle: "Rooted Foundations launches January 10, 2027.",
    launchBody: "Join the list for launch-day pricing and a free sample passage set.",
    pain: "You're asked to add science of reading, SEL, ML supports and AI, on top of your curriculum, with no extra time.",
    pivot: "Rooted Foundations weaves it in, so you don't have to.",
    frameworkTitle: "How we design.",
    frameworkLink: "Read the framework",
    michelleTitle: "Meet Michelle",
    michelleLines: [
      "12+ years in classrooms",
      "Curriculum specialist",
      "ELD and science of reading background",
    ],
    nextTitle: "We're also building AlignED, a pilot that turns student answers into next steps.",
    nextBody:
      "ScholarGen custom passages come first. AlignED is the pilot that uses those answers to choose what to teach next.",
    finalTitle: "Be first in line on January 10.",
  },
  whatsNext: {
    eyebrow: "What's Next",
    title: "ScholarGen",
    lead: "High-interest custom passage packages are coming soon. A subscription will give educators access to ScholarGen before the AlignED pilot automates grouping.",
    group: "AlignED will automatically group students from the passages ScholarGen creates.",
    credits: "Michelle Pokodner and Chris Carlozzi",
    alignedTitle: "The AlignED pilot",
  },
  framework: [
    { title: "Design Learning", line: "Tasks AI can't finish for a student." },
    { title: "Teach AI Literacy", line: "Educators learn to use AI for teaching, so the tool serves the lesson." },
    { title: "Facilitate Thinking", line: "Coaching judgment, not delivering information." },
    { title: "Build Human Skills", line: "Empathy, curiosity, resilience as explicit goals." },
    { title: "Measure Learning", line: "From \u201cwhat answer did you get?\u201d to \u201chow did you think?\u201d" },
  ],
  aligned: {
    title: `${PRODUCT_NAME}`,
    lead: "Turn assessment evidence into instructional groups teachers can use this week.",
    notice: "AssessAlign is now AlignED.",
    whatTitle: "What it is",
    whatBody: `${PRODUCT_NAME} is teacher-facing software that helps grades 3–8 ELA teams form small groups from item-level evidence, using the standards they already teach.`,
    notTitle: "What it is not",
    notBody:
      "It is not a screener, not a replacement for your assessment vendor, and not a student-facing product. Students do not log in.",
  },
  partner: {
    title: "For schools and districts",
    lead: `Partnership starts with a conversation about your data, your agreement, and whether ${PRODUCT_NAME} belongs in the stack.`,
    dpa: "We will walk through your data-protection agreement. We do not claim a pre-signed standard DPA on this page.",
    price: null as string | null,
  },
  educators: {
    title: "For educators",
    lead: "Start with the Claude AI and Cowork guide. Instructional videos and paid products are on the way.",
    guideTitle: "Claude AI and Cowork",
    guideBody:
      "For classroom teachers planning with Claude. Prompt templates and classroom workflows. It is free, and it arrives by email.",
    comingSoonTitle: "Coming soon",
    comingSoonBody: "Instructional videos and paid products are in progress. The teacher toolkit below is ready now.",
  },
  insights: {
    title: "Blog",
    lead: "Field notes from inside the work — diagnosis, grouping, and what actually holds up in a classroom.",
  },
  about: {
    title: "About",
    lead: `${COMPANY_NAME} is built by a classroom educator. The work starts with diagnosis, not a pitch.`,
    story:
      "Michelle Pokodner brings 12+ years in grades 1–8 classrooms, with a focus in the science of reading. This company exists because grouping from a single score kept failing the students in front of her.",
  },
  forms: {
    studentNotice: "Please do not submit student information through this form.",
  },
  contact: {
    title: "Request a conversation",
    lead: "Tell us who you are and what you are trying to solve. We read every note.",
    routes: {
      district: "School or district conversation",
      educator: "Educator or classroom question",
      press: "Press or partnership",
    },
  },
  footer: {
    blurb: "Rooted in how kids learn. Ready for the world they're growing into.",
  },
  shop: {
    collection: "Rooted Foundations",
    launchHeading: "Launching January 10, 2027",
    homeHeading: "Coming January 10",
    launchBody:
      "Grades 3–8 ELA and math resources that work alongside the curriculum you already have. Join the list to get launch-day pricing and a free sample.",
  },
} as const;
