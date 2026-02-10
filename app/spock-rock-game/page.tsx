"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RefreshCcw } from "lucide-react";
import { useState } from "react";
import {
  FaRegHandLizard,
  FaRegHandPaper,
  FaRegHandRock,
  FaRegHandScissors,
  FaRegHandSpock,
} from "react-icons/fa";
import { getRandomIndex } from "@/lib/utils";
import { IconType } from "react-icons";
import { Button } from "@/components/ui/button";
import confetti from "canvas-confetti";
import { useRouter } from "next/navigation";
import { BiSolidLeftArrow } from "react-icons/bi";

type Choice = {
  value: string;
  icon: IconType;
  name: string;
  defeats: string[];
};

const choices: Choice[] = [
  {
    value: "rock",
    icon: FaRegHandRock,
    name: "Rock",
    defeats: ["scissors", "lizard"],
  },
  {
    value: "paper",
    icon: FaRegHandPaper,
    name: "Paper",
    defeats: ["rock", "spock"],
  },
  {
    value: "scissors",
    icon: FaRegHandScissors,
    name: "Scissors",
    defeats: ["paper", "lizard"],
  },
  {
    value: "spock",
    icon: FaRegHandSpock,
    name: "Spock",
    defeats: ["scissors", "rock"],
  },
  {
    value: "lizard",
    icon: FaRegHandLizard,
    name: "Lizard",
    defeats: ["paper", "spock"],
  },
];

function Page() {
  const [playerSelected, setPlayerSelected] = useState("");
  const [computerSelected, setComputerSelected] = useState("");
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [displayWinner, setDisplayWinner] = useState<string | null>(null);

  const router = useRouter();

  // TO fire a confetti
  const fireConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 700,
      origin: { y: 0.6 },
    });
  };

  // When a player selects to compute the winner
  const onPlayerSelect = (playerChoice: Choice) => {
    setPlayerSelected(playerChoice.value);

    const index = getRandomIndex(choices.length);
    const computerChoice = choices[index].value;

    setComputerSelected(computerChoice);

    // To Choose a winner
    if (playerChoice.value === computerChoice) {
      setDisplayWinner("It's a Tie");
    } else if (playerChoice?.defeats.includes(computerChoice)) {
      setDisplayWinner("You Won!");
      setPlayerScore((score) => score + 1);
      fireConfetti();
    } else {
      setDisplayWinner("You Lose");
      setComputerScore((score) => score + 1);
    }
  };

  const reset = () => {
    setPlayerSelected("");
    setComputerSelected("");
    setPlayerScore(0);
    setComputerScore(0);
    setDisplayWinner(null);
  };

  return (
    <div className="max-w-xl h-screen mx-2 sm:mx-auto flex flex-col justify-center gap-6 relative">
      {/* Back Button */}
      <Button onClick={() => router.back()} className="self-start">
        <BiSolidLeftArrow />
        Back
      </Button>
      {/* Header */}
      <Card className="w-full overflow-hidden pt-0 gap-8">
        <CardHeader className="py-4 bg-secondary">
          <CardTitle className="font-bold text-2xl text-center">
            Rock Paper Scissors Lizard Spock
          </CardTitle>
        </CardHeader>

        {/* User */}
        <CardContent className="mt-5 sm:px-10">
          <h2 className="mb-3 font-bold text-xl">
            You - {playerScore}{" "}
            <span className="text-blue-700">--{playerSelected}</span>
          </h2>
          <div className="flex justify-between">
            {choices.map((choice) => (
              <choice.icon
                key={choice.name}
                title={choice.name}
                onClick={() => onPlayerSelect(choice)}
                className={`size-10 cursor-pointer ${playerSelected === choice.value ? `text-black` : "text-blue-700"}`}
              />
            ))}
          </div>
        </CardContent>

        {/* Computer */}
        <CardContent className="mt-5 sm:px-10">
          <h2 className="mb-3 font-bold text-xl">
            Computer - {computerScore}{" "}
            <span className="text-red-500">--{computerSelected}</span>
          </h2>
          <div className="flex justify-between">
            {choices.map((choice) => (
              <choice.icon
                key={choice.name}
                title={choice.name}
                className={`size-10 cursor-pointer ${computerSelected === choice.value ? `text-black` : "text-red-500"}`}
              />
            ))}
          </div>
        </CardContent>

        {/* Winner Display and Reset button */}
        <CardFooter className="flex flex-col gap-2.5">
          <span
            className={`${displayWinner === "It's a Tie" ? "text-black-500" : displayWinner === "You Won!" ? "text-green-500" : "text-red-500"} font-bold text-2xl`}
          >
            {displayWinner}
          </span>
          <Button onClick={reset}>
            <RefreshCcw />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default Page;
