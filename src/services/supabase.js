import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = url && key ? createClient(url, key) : null;

export async function saveOrder(order) {
  if (!supabase)
    return {
      data: null,
      error: new Error(
        "Supabase is not configured. Add your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.",
      ),
    };
  return supabase.from("orders").insert(order).select().single();
}

export async function getOrders() {
  if (!supabase)
    return { data: [], error: new Error("Supabase is not configured.") };
  return supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });
}

export async function getProducts() {
  if (!supabase)
    return { data: null, error: new Error("Supabase is not configured.") };
  return supabase.from("products").select("*").eq("available", true);
}
