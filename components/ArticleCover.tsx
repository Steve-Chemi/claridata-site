import Image from "next/image";
import type { PostMeta } from "@/lib/posts";
import { articlePhoto } from "@/lib/data/related";
import { Photo } from "./Photo";

/** Vignette d'un article : l'image du CMS si elle existe, sinon une photo du site. */
export function ArticleCover({ post, sizes, className = "" }: { post: PostMeta; sizes: string; className?: string }) {
  return (
    <span className={`zoom relative block aspect-[16/10] overflow-hidden bg-navy-900 ${className}`}>
      {post.image ? (
        <Image src={post.image} alt="" fill sizes={sizes} className="object-cover" />
      ) : (
        <Photo name={articlePhoto(post.slug).card} sizes={sizes} className="h-full w-full object-cover" />
      )}
    </span>
  );
}
