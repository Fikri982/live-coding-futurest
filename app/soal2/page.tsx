"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface Anime {
  mal_id: number;
  title: string;
  episodes: number;
  images: {
    jpg: {
      image_url: string;
    };
  };
}

export default function Soal2() {
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAnime() {
      try {
        const response = await fetch("https://api.jikan.moe/v4/top/anime");
        if (!response.ok) {
          throw new Error("Gagal mengambil data");
        }
        const data = await response.json();
        setAnimeList(data.data);
      } catch (e: unknown) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError("Terjadi kesalahan");
        }
      } finally {
        setLoading(false);
      }
    }
    fetchAnime();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#1E1E2E] text-white">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#1E1E2E] text-red-500">
        Error: {error}
      </div>
    );
  }
  return (
    <main className="bg-[#1E1E2E] min-h-screen p-8 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-center text-[48px] md:text-[64px] font-bold text-white">
          TOP ANIME TODAY
        </h1>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4 justify-items-center">
          {animeList.map((anime) => (
            <div
              key={anime.mal_id}
              className="relative rounded-lg w-[320px] overflow-hidden shadow-lg h-[414px]"
            >
              <Image
                src={anime.images.jpg.image_url}
                alt={anime.title}
                fill
                className="object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-transparent"></div>

              <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                <h3
                  className="text-[32px] font-bold text-white line-clamp-2"
                  title={anime.title}
                >
                  {anime.title}
                </h3>
                <p className="text-[32px] font-bold text-white">
                  Eps: {anime.episodes}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
