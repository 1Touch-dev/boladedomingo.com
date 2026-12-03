import { NextResponse } from "next/server";
import { searchDeskArticles } from "@/lib/deskArticles";
import { SearchKindEnum } from "@/types";

export const dynamic = "force-dynamic";

export const GET = async (request: Request) => {
  const search = new URL(request.url).searchParams.get("search") ?? "";
  const articles = await searchDeskArticles(search, 8);

  return NextResponse.json({
    data: articles.map((item) => ({
      type: SearchKindEnum.NOTA,
      title: item.title,
      subtitle: item.excerpt,
      href: `/noticias/${item.slug}`,
      image: item.coverImage,
    })),
  });
};
