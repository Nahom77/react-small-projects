"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <div className="min-h-screen flex justify-center items-center bg-zinc-50 dark:bg-black font-sans">
      <main className="">
        <Button onClick={() => router.push("/spock-rock-game")}>
          Spock rock Game
        </Button>
        <Button onClick={() => router.push("/custom-count-down")}>
          Custom Count Down
        </Button>
      </main>
    </div>
  );
}
