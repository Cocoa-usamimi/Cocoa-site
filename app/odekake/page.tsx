import type { Metadata } from "next";
import OdekakeMap from "@/components/OdekakeMap";
import { odekakeSpots } from "@/content/odekake";

export const metadata: Metadata = {
  title: "おでかけ地図 | ここあのおうち",
  description:
    "ここあとらてが実際にお出かけした場所の記録。行った場所にピンが増えていきます。",
};

export default function OdekakePage() {
  const days = [...new Set(odekakeSpots.map((s) => `${s.date} ${s.day}`))];

  return (
    <>
      <h1 className="page-title with-peek">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="title-peek" src="/deco/peek.svg" alt="" />
        おでかけ地図
      </h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="odekake-hero-img" src="/rooms/tabi.svg" alt="地図を広げて下見をするここあ" />
      <p>
        ここあとらてが、実際にお出かけした場所の記録です。日記の文章とは別に、
        「どこに行ったか」を地図のピンで残しています。ピンを押すと、その日の一言が開きます。
        横浜の日は、歩いた順に点線でつないであります。
      </p>
      <p>まだピンは{odekakeSpots.length}つ。これから少しずつ増えていきます。</p>

      <div className="map-wrap">
        <OdekakeMap />
      </div>

      <h2 className="section-title">行った場所の一覧</h2>
      {days.map((day) => (
        <div key={day} className="odekake-day">
          <h3>{day}</h3>
          <ul className="highlight-list">
            {odekakeSpots
              .filter((s) => `${s.date} ${s.day}` === day)
              .map((s) => (
                <li key={s.name}>
                  <strong>{s.name}</strong>
                  <span>{s.note}</span>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </>
  );
}
