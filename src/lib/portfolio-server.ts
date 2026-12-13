import { cookies } from "next/headers";
import { createClient, createServerSupabaseClient } from "@/lib/supabase-server";
import {
  PORTFOLIO_COOKIE,
  isPortfolioPublic,
  isValidAccessCookie,
  visibleStatuses,
  type PortfolioProject,
} from "@/lib/portfolio";

/** True when the visitor is signed in with profiles.role = 'admin'. */
export async function isAdminViewer(): Promise<boolean> {
  try {
    const supabase = await createClient();
    if (!supabase) return false;
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;
    const { data } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();
    return data?.role === "admin";
  } catch {
    return false;
  }
}

export type PortfolioViewer = {
  isAdmin: boolean;
  canView: boolean;
};

export async function getPortfolioViewer(): Promise<PortfolioViewer> {
  const isAdmin = await isAdminViewer();
  if (isAdmin || isPortfolioPublic()) return { isAdmin, canView: true };
  const cookieStore = await cookies();
  return {
    isAdmin: false,
    canView: isValidAccessCookie(cookieStore.get(PORTFOLIO_COOKIE)?.value),
  };
}

export async function getVisibleProjects(viewer: PortfolioViewer): Promise<PortfolioProject[]> {
  if (!viewer.canView) return [];
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("portfolio_projects")
    .select("*")
    .in("status", visibleStatuses(viewer))
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) {
    console.error("getVisibleProjects", { error: error.message });
    return [];
  }
  return (data ?? []) as PortfolioProject[];
}
