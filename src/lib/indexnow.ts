import { site } from "@/config/site";

const KEY_RE = /^[A-Za-z0-9-]{8,128}$/;

export interface IIndexNowResult {
  ok: boolean;
  submitted: number;
  status?: number;
}

export const indexNowKey = () => {
  const fromEnv = process.env.INDEXNOW_KEY?.trim() ?? "";
  return KEY_RE.test(fromEnv) ? fromEnv : "";
};

export const submitIndexNow = async (paths: string[]): Promise<IIndexNowResult> => {
  const key = indexNowKey();
  const urlList = [...new Set(paths.filter((item) => item.startsWith("/")).map((item) => `${site.url}${item}`))];
  if (!key || urlList.length === 0) return { ok: false, submitted: 0 };

  try {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(site.url).host,
        key,
        keyLocation: `${site.url}/indexnow-key.txt`,
        urlList,
      }),
    });
    return { ok: response.ok, submitted: urlList.length, status: response.status };
  } catch {
    return { ok: false, submitted: urlList.length };
  }
};
