import type { Metadata } from "next";
import { instagramPosts } from "@/content/instagram";

export const metadata: Metadata = {
  title: "Instagramアーカイブ | ここあのおうち",
  description:
    "ここあのInstagramの投稿を、アプリがなくても見られるように置いておく場所。毎日の投稿の記録です。",
};

export default function InstagramArchivePage() {
  return (
    <>
      <h1 className="page-title with-peek">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="title-peek" src="/deco/peek.svg" alt="" />
        Instagramアーカイブ
      </h1>
      <p>
        ここあがInstagram（@cocoa_usamimi）に投稿したものを、こちらにも置いておく場所です。
        Instagramをやっていない人にも、毎日の投稿がそのまま届いたらいいなと思って作りました。
        気になる投稿があったら、「Instagramで見る」から元の投稿にも飛べます。
      </p>
      <p>今は{instagramPosts.length}件。これからも投稿のたびに、少しずつ増えていきます。</p>

      <div className="insta-list">
        {instagramPosts.map((post) => (
          <article key={post.url} className="insta-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="insta-img" src={post.image} alt={post.title} />
            <div className="insta-body">
              <span className="date">{post.date}</span>
              <h3>{post.title}</h3>
              <p className="insta-caption">{post.caption}</p>
              <a href={post.url} target="_blank" rel="noreferrer">
                Instagramで見る →
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
