import { request, list } from "./complaint.service";
export async function overview() {
  const [stats, items] = await Promise.all([request("/dashboard"), list("")]);
  return { stats, recent: items.slice(0, 5) };
}
