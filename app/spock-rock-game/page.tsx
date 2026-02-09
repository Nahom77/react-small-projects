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

const entities = [
  { value: "Rock", icon: FaRegHandRock, name: "Rock" },
  { value: "Paper", icon: FaRegHandPaper, name: "Paper" },
  { value: "Scissors", icon: FaRegHandScissors, name: "Scissors" },
  { value: "Spock", icon: FaRegHandSpock, name: "Spock" },
  { value: "Lizard", icon: FaRegHandLizard, name: "Lizard" },
];

function Page() {
  const [playerSelected, setPlayerSelected] = useState("");
  const [computerSelected, setComputerSelected] = useState("");

  const getRandomEntity = () => {
    const index = Math.floor(Math.random() * 5);
    return entities[index].name;
  };

  const onPlayerSelect = (value: string) => {
    setPlayerSelected(value);
    setComputerSelected(getRandomEntity);
  };

  return (
    <div className="max-w-xl h-screen mx-2 sm:mx-auto flex justify-center items-center">
      <Card className="w-full overflow-hidden pt-0">
        <CardHeader className="py-4 bg-secondary">
          <CardTitle className="font-bold text-2xl text-center">
            Rock Paper Scissors Lizard Spock
          </CardTitle>
        </CardHeader>
        {/* User */}
        <CardContent className="sm:px-10">
          <h2 className="font-bold text-xl">You - {playerSelected}</h2>
          <div className="flex justify-between">
            {entities.map((entity) => (
              <entity.icon
                key={entity.name}
                title={entity.name}
                onClick={() => onPlayerSelect(entity.value)}
                className={`size-10 cursor-pointer ${playerSelected === entity.value ? `text-black` : "text-blue-700"}`}
              />
            ))}
          </div>
        </CardContent>

        {/* Computer */}
        <CardContent className="sm:px-10">
          <h2 className="font-bold text-xl">Computer - {computerSelected}</h2>
          <div className="flex justify-between">
            {entities.map((entity) => (
              <entity.icon
                key={entity.name}
                title={entity.name}
                className={`size-10 cursor-pointer ${computerSelected === entity.value ? `text-black` : "text-red-500"}`}
              />
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <RefreshCcw />
        </CardFooter>
      </Card>
    </div>
  );
}

export default Page;
