import { supabase } from "@/integrations/supabase/client";
import type { UIMessage } from "ai";

const VISITOR_KEY = "kit_visitor_id";

export function getVisitorId(): string {
  if (typeof window === "undefined") return "ssr";
  let id = localStorage.getItem(VISITOR_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

export async function listThreads() {
  const visitorId = getVisitorId();
  const { data, error } = await supabase
    .from("chat_threads")
    .select("id,title,updated_at")
    .eq("visitor_id", visitorId)
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createThread(title = "New chat"): Promise<string> {
  const visitorId = getVisitorId();
  const { data, error } = await supabase
    .from("chat_threads")
    .insert({ visitor_id: visitorId, title })
    .select("id")
    .single();
  if (error) throw error;
  return data.id;
}

export async function deleteThread(id: string) {
  const { error } = await supabase.from("chat_threads").delete().eq("id", id);
  if (error) throw error;
}

export async function renameThread(id: string, title: string) {
  await supabase.from("chat_threads").update({ title }).eq("id", id);
}

export async function loadMessages(threadId: string): Promise<UIMessage[]> {
  const { data, error } = await supabase
    .from("chat_messages")
    .select("id,role,parts,ordinal")
    .eq("thread_id", threadId)
    .order("ordinal", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((m) => ({
    id: m.id,
    role: m.role as UIMessage["role"],
    parts: (m.parts as UIMessage["parts"]) ?? [],
  }));
}

export async function appendMessages(threadId: string, messages: UIMessage[], startOrdinal: number) {
  if (!messages.length) return;
  const rows = messages.map((m, i) => ({
    thread_id: threadId,
    role: m.role,
    parts: m.parts as unknown as any,
    ordinal: startOrdinal + i,
  }));
  await supabase.from("chat_messages").insert(rows);
  await supabase.from("chat_threads").update({ updated_at: new Date().toISOString() }).eq("id", threadId);
}
