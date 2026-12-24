import { getResend, FROM_EMAIL } from "@/lib/resend";
import { getUnsubscribeUrl } from "@/lib/unsubscribe";
import { isShopOpen, SHOP_OPENS_LABEL } from "@/lib/commerce";

/**
 * Rooted Rhythms starter sequence (lead nurturing → shop).
 *
 * Subscribers who sign up with leadMagnet "rooted-rhythms-starter" get a source
 * that starts with STARTER_SOURCE_PREFIX. guide_sequence_step tracks them:
 *   0  signed up, starter file not ready yet (holding note sent)
 *   1  starter welcome sent (download link)
 *   2  "use one opening Monday" note      (day 3+)
 *   3  "the closing tells you what's next" (day 7+)
 *   4  shop cross-sell                     (day 12+)
 *
 * The starter file URL comes from STARTER_DOWNLOAD_URL. Until it's set,
 * signups get a short holding note, and the daily cron sends the real
 * welcome on the first run after the URL is added.
 */

export const STARTER_SOURCE_PREFIX = "starter-";
export const STARTER_LEAD_MAGNET = "rooted-rhythms-starter";

export const STARTER_STEPS = [
  { from: 1, to: 2, minDays: 3 },
  { from: 2, to: 3, minDays: 7 },
  { from: 3, to: 4, minDays: 12 },
] as const;

export function isStarterSource(source: string | null | undefined): boolean {
  return typeof source === "string" && source.startsWith(STARTER_SOURCE_PREFIX);
}

export function starterDownloadUrl(): string | null {
  const url = process.env.STARTER_DOWNLOAD_URL?.trim();
  return url ? url : null;
}

function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || "https://www.therootedlearner.com";
}

function shell(email: string, body: string): string {
  const unsubscribe = getUnsubscribeUrl(email);
  return `
    <div style="font-family: 'Inter', Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #2d2d2d; line-height: 1.55;">
      ${body}
      <p style="margin-top: 24px;">Michelle<br/><span style="color:#6b6b6b;">The Rooted Learner</span></p>
      <hr style="border: none; border-top: 1px solid #e8ded0; margin: 24px 0;" />
      <p style="font-size: 12px; color: #6b6b6b;">
        You're getting this because you asked for the free Rooted Rhythms starter at therootedlearner.com.
        <a href="${unsubscribe}" style="color: #5C6B4A;">Unsubscribe</a>
      </p>
    </div>
  `;
}

function button(href: string, label: string): string {
  return `<p style="margin: 24px 0;"><a href="${href}" style="display: inline-block; background-color: #5C6B4A; color: #ffffff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">${label}</a></p>`;
}

async function send(email: string, subject: string, html: string, label: string): Promise<void> {
  const { error } = await getResend().emails.send({ from: FROM_EMAIL, to: email, subject, html });
  if (error) {
    console.error(label, { toDomain: email.split("@")[1] || "unknown", error: error.message });
    throw new Error(error.message);
  }
}

/** Holding note when the starter file isn't uploaded yet. */
export async function sendStarterHolding(email: string): Promise<void> {
  await send(
    email,
    "You're on the list for the Rooted Rhythms starter",
    shell(
      email,
      `
        <h1 style="color: #1a1a1a; font-size: 22px;">Thanks. It's coming.</h1>
        <p>I'm finishing the last pieces of the Rooted Rhythms starter now: ten openings and closings that slot into any lesson.</p>
        <p>It will land in this inbox by ${SHOP_OPENS_LABEL}. You don't need to do anything else.</p>
      `,
    ),
    "sendStarterHolding",
  );
}

export async function sendStarterWelcome(email: string, downloadUrl: string): Promise<void> {
  await send(
    email,
    "Your Rooted Rhythms starter is here",
    shell(
      email,
      `
        <h1 style="color: #1a1a1a; font-size: 22px;">Your Rooted Rhythms starter</h1>
        <p>Here are ten openings and closings for grades 3–8. Each takes five minutes or less, and none of them asks a student to share more than they choose to.</p>
        ${button(downloadUrl, "Download the starter")}
        <p>Pick one opening for Monday. Don't plan around it; just use it before the lesson you already have. In a few days I'll send a short note on what to watch for.</p>
      `,
    ),
    "sendStarterWelcome",
  );
}

export async function sendStarterMondayNote(email: string): Promise<void> {
  await send(
    email,
    "One opening, same time, every day",
    shell(
      email,
      `
        <h1 style="color: #1a1a1a; font-size: 22px;">Predictable is the point</h1>
        <p>The openings in the starter work best when they stop being a surprise. Same opening, same spot in the period, for a full week. By Wednesday, students start it before you ask.</p>
        <p>That predictability is what makes it trauma-informed. Nobody is guessing what comes next, and nobody is cold-called into it.</p>
        <p>Next note: how the closing tells you who's ready for what.</p>
      `,
    ),
    "sendStarterMondayNote",
  );
}

export async function sendStarterClosingNote(email: string): Promise<void> {
  await send(
    email,
    "Let the closing tell you what to teach next",
    shell(
      email,
      `
        <h1 style="color: #1a1a1a; font-size: 22px;">A closing is evidence</h1>
        <p>Most closings end a lesson. The ones in the starter also sort it. When students answer, look for the pattern, not the score: who used the evidence, who restated the question, who stopped at the first idea.</p>
        <p>That pattern is your next small group. It's the same idea every Rooted Foundations lesson is built on: your students' answers decide what's next.</p>
        <p>One more note after this, with a look at the full collection.</p>
      `,
    ),
    "sendStarterClosingNote",
  );
}

export async function sendStarterShopNote(email: string): Promise<void> {
  const shopUrl = `${siteUrl()}/shop`;
  const open = isShopOpen();
  await send(
    email,
    open ? "The Rooted Foundations shop is open" : `The Rooted Foundations shop opens ${SHOP_OPENS_LABEL}`,
    shell(
      email,
      `
        <h1 style="color: #1a1a1a; font-size: 22px;">Everything you're asked to teach, in one plan</h1>
        <p>Rooted Rhythms is one of four series in Rooted Foundations, a set of grades 3–8 ELA and math lessons built to sit beside the curriculum your school already chose:</p>
        <ul>
          <li><strong>Word Roots Lab</strong>: morphology routines that sit alongside your core ELA.</li>
          <li><strong>Data Roots</strong>: math and data routines that sit alongside your core curriculum.</li>
          <li><strong>Rooted Rhythms</strong>: short SEL openings and closings for the day.</li>
          <li><strong>Rooted Readers</strong>: high-interest reading that keeps the grade-level text in reach.</li>
        </ul>
        <p>Each lesson names the standard, adds 10 to 20 minutes, and ends with a next step from your students' answers.</p>
        ${button(shopUrl, open ? "Visit the shop" : "See what's coming")}
        ${open ? "" : `<p>The shop opens ${SHOP_OPENS_LABEL}. You'll hear from me that day.</p>`}
      `,
    ),
    "sendStarterShopNote",
  );
}

export const STARTER_SENDERS: Record<number, (email: string) => Promise<void>> = {
  2: sendStarterMondayNote,
  3: sendStarterClosingNote,
  4: sendStarterShopNote,
};
