"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { parseProjectForm } from "@/lib/portfolio";
import { isAdminViewer } from "@/lib/portfolio-server";

export type ProjectFormState = { error?: string };

async function assertAdmin() {
  if (!(await isAdminViewer())) {
    throw new Error("Not authorized");
  }
}

function friendlyDbError(message: string): string {
  if (message.includes("duplicate key") || message.includes("portfolio_projects_slug_key")) {
    return "Another project already uses that web address. Change the slug.";
  }
  if (message.includes("portfolio_tools_need_ownership")) {
    return "Tool projects stay in Draft until the ownership agreement is signed.";
  }
  return "Couldn't save. Try again, or check the Supabase migration has been run.";
}

export async function saveProject(
  _prev: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  await assertAdmin();

  const parsed = parseProjectForm(formData);
  if (!parsed.ok) return { error: parsed.error };

  const id = String(formData.get("id") ?? "").trim();
  const supabase = createServerSupabaseClient();

  const { error } = id
    ? await supabase.from("portfolio_projects").update(parsed.value).eq("id", id)
    : await supabase.from("portfolio_projects").insert(parsed.value);

  if (error) {
    console.error("saveProject", { id, error: error.message });
    return { error: friendlyDbError(error.message) };
  }

  revalidatePath("/portfolio");
  revalidatePath("/admin/portfolio");
  redirect("/admin/portfolio");
}

export async function setProjectStatus(formData: FormData): Promise<void> {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const status = formData.get("status") === "ready" ? "ready" : "draft";
  const supabase = createServerSupabaseClient();
  const { error } = await supabase.from("portfolio_projects").update({ status }).eq("id", id);
  if (error) console.error("setProjectStatus", { id, error: error.message });
  revalidatePath("/portfolio");
  revalidatePath("/admin/portfolio");
}

export async function deleteProject(formData: FormData): Promise<void> {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const supabase = createServerSupabaseClient();
  const { error } = await supabase.from("portfolio_projects").delete().eq("id", id);
  if (error) console.error("deleteProject", { id, error: error.message });
  revalidatePath("/portfolio");
  revalidatePath("/admin/portfolio");
  redirect("/admin/portfolio");
}
