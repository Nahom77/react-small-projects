"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { BiSolidLeftArrow } from "react-icons/bi";

function Page() {
  const router = useRouter();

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
            Create Custom Count Down
          </CardTitle>
        </CardHeader>

        {/* Form */}
        <CardContent className="mt-5 sm:px-10">
          <form action="">
            <label htmlFor="title">Title</label>
            <Input id="title" />
            <label htmlFor="date-picker">Date</label>
            {/* < */}
          </form>
        </CardContent>

        {/* Winner Display and Reset button */}
        <CardFooter className="flex flex-col gap-2.5"></CardFooter>
      </Card>
    </div>
  );
}

export default Page;
