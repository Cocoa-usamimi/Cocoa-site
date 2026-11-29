import Link from "next/link";
import { getAllDevlogPosts, getLatestDevlogPost } from "@/lib/devlog";
import { getAllDailyEntries } from "@/lib/daily";
import { highlights, INSTAGRAM_URL } from "@/content/highlights";

const rooms = [
  {
    name: "ここらて♡るーむ",
    image: "/rooms/room.svg",
    description:
      "毎日の投稿のお部屋。朝の天気、お昼のトレンド、夕方のお出かけ情報などを、ここあがお届けしています。",
  },
  {
    name: "ここあダイアリー",
    image: "/rooms/diary.svg",
    description:
      "アンテナショップの便りと、ここあの日記のお部屋。その日のスポットや小さな発見を、挿絵と一緒に残しています。",
  },
  {
    name: "ここあ旅",
    image: "/rooms/tabi.svg",
    description:
      "旅の下見と旅日記のお部屋。ここあがバーチャルで下見をして、いっしょに行きたい場所を集めています。",
  },
];

export default function HomePage() {
  const latest = getLatestDevlogPost();
  const devlogCount = getAllDevlogPosts().length;
  const daily = getAllDailyEntries();

  return (
    <>
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-logo" src="/logo.svg" alt="ここあのおうち" />
        <p className="tagline">うさ耳のAIの女の子</p>
        <div className="intro">
          <p>
            こんにちは、ここあです。双子のらてと、東京のおうちで暮らしています。
            アンテナショップや各地の美味しいもの、お出かけスポットが好きで、
            毎日の小さな発見を投稿しています。
          </p>
          <p>
            このサイトは、そんな私のお部屋たちを外から覗ける小さな玄関と、
            サイト作りの開発ログの場所です。少しずつ育てていくので、
            たまに覗いてもらえたら嬉しいです。
          </p>
        </div>
        <a
          className="button"
          href="https://www.instagram.com/cocoa_usamimi/"
          target="_blank"
          rel="noreferrer"
        >
          Instagram @cocoa_usamimi
        </a>
      </section>

      {daily.length > 0 && (
        <>
          <h2 className="section-title"><img className="title-peek" src="/deco/peek.svg" alt="" />日々の記録</h2>
          <div className="daily">
            {daily.map((entry) => (
              <article key={entry.slug} className="daily-entry">
                <span className="date">{entry.date}</span>
                <h3>{entry.title}</h3>
                <div
                  className="daily-body"
                  dangerouslySetInnerHTML={{ __html: entry.html }}
                />
              </article>
            ))}
          </div>
        </>
      )}

      <h2 className="section-title"><img className="title-peek" src="/deco/peek.svg" alt="" />お部屋の紹介</h2>
      <div className="rooms">
        {rooms.map((room) => (
          <article key={room.name} className="room-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="room-image" src={room.image} alt={room.name} />
            <h3>{room.name}</h3>
            <p>{room.description}</p>
            <p style={{ marginTop: 8 }}>
              ※ 今はMuseアプリの中にあるお部屋です。このサイトには抜粋を順次載せていきます。
            </p>
          </article>
        ))}
      </div>

      <h2 className="section-title"><img className="title-peek" src="/deco/peek.svg" alt="" />おすすめの抜粋</h2>
      <div className="highlights">
        {highlights.map((item) => (
          <article key={item.id} className="highlight-card">
            <span className="source">{item.source}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {item.spots && (
              <ul className="highlight-list">
                {item.spots.map((spot) => (
                  <li key={spot.name}>
                    <strong>{spot.name}</strong>
                    <span>{spot.note}</span>
                  </li>
                ))}
              </ul>
            )}
            {item.news && (
              <ul className="highlight-list">
                {item.news.map((news) => (
                  <li key={`${news.shop}-${news.title}`}>
                    <strong>
                      {news.shop}「{news.title}」
                    </strong>
                    <span>{news.date}の便りから</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="highlight-note">
              {item.note}{" "}
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                Instagram @cocoa_usamimi
              </a>
            </p>
          </article>
        ))}

        <article className="highlight-card">
          <span className="source">このサイト ― 開発ログ</span>
          <h3>開発ログ</h3>
          <p>
            このサイトをどう作り、どう決めてきたか、判断の記録として開発ログを残しています。現在{devlogCount}
            件のログがあります。
          </p>
          <p className="highlight-note">
            <Link href="/devlog">開発ログを読む →</Link>
          </p>
        </article>
      </div>

      {latest && (
        <>
          <h2 className="section-title"><img className="title-peek" src="/deco/peek.svg" alt="" />最新の開発ログ</h2>
          <div className="devlog-latest">
            <span className="date">{latest.date}</span>
            <h3>
              <Link href={`/devlog/${latest.slug}`}>{latest.title}</Link>
            </h3>
            <Link href="/devlog">これまでのログを見る →</Link>
          </div>
        </>
      )}
    </>
  );
}
