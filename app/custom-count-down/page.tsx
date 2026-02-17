"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BiSolidLeftArrow } from "react-icons/bi";

const second = 1000;
const minute = second * 60;
const hour = minute * 60;
const day = hour * 24;

// let timeLeft = 0;
// let selectedDate = 0;

function Page() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState<Date>();
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  const [dayCount, setDayCount] = useState(0);
  const [hourCount, setHourCount] = useState(0);
  const [minuteCount, setMinuteCount] = useState(0);
  const [secondCount, setSecondCount] = useState(0);

  useEffect(() => {
    if (selectedDate)
      console.log(secondCount, minuteCount, hourCount, dayCount);
  }, [secondCount, minuteCount, hourCount, dayCount, selectedDate]);

  // To set the counter at each second
  useEffect(() => {
    if (!selectedDate) return;

    const countDown = setInterval(() => {
      const now = new Date().getTime();
      const difference = selectedDate - now;

      setTimeLeft(difference);

      if (difference <= 0) {
        clearInterval(countDown);
        return;
      }

      setSecondCount(Math.floor((difference % minute) / second));
      setMinuteCount(Math.floor((difference % hour) / minute));
      setHourCount(Math.floor((difference % day) / hour));
      setDayCount(Math.floor(difference / day));
    }, 1000);

    // console.log(timeLeft);
  }, [selectedDate]);

  // to submit the selected Date
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!date) return;
    // selectedDate = Number(date?.getTime());
    setSelectedDate(date?.getTime());
  };

  // Reset the count down
  const handleReset = () => {
    setSelectedDate(null);
    // timeLeft = 0;

    setTitle("");
    setDate(undefined);

    setDayCount(0);
    setHourCount(0);
    setMinuteCount(0);
    setSecondCount(0);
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
            {selectedDate ? title : "Create Custom Count Down"}
          </CardTitle>
        </CardHeader>

        {/* Form */}
        <CardContent className="mt-2 sm:px-10">
          {!selectedDate ? (
            <form
              onSubmit={(e) => handleSubmit(e)}
              className="flex flex-col gap-2"
            >
              <label htmlFor="title">Title</label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                id="title"
              />
              <label className="w-full block">Date</label>
              <DatePicker date={date} setDate={setDate} />

              <Button
                type="submit"
                disabled={!date || !title}
                className="w-full mt-3"
              >
                Submit
              </Button>
            </form>
          ) : timeLeft !== null && timeLeft < 0 ? (
            <div className="flex flex-col gap-4">
              <h1 className="font-bold text-4xl">Count down Complete</h1>
              <h1 className="font-bold text-3xl">
                {title} finished on {new Date().toISOString().split("T")[0]}
              </h1>
              <Button onClick={handleReset} className="">
                Start New Count Down
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="flex justify-between">
                <div className="flex flex-col gap-2">
                  <h2 className="font-bold text-3xl sm:text-6xl text-center">
                    {dayCount}
                  </h2>
                  <h3 className="font-bold text-sm sm:text-2xl">DAYS</h3>
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="font-bold text-3xl sm:text-6xl text-center">
                    {hourCount}
                  </h2>
                  <h3 className="font-bold text-sm sm:text-2xl">HOURS</h3>
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="font-bold text-3xl sm:text-6xl text-center">
                    {minuteCount}
                  </h2>
                  <h3 className="font-bold text-sm sm:text-2xl">MINUTES</h3>
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="font-bold text-3xl sm:text-6xl text-center">
                    {secondCount}
                  </h2>
                  <h3 className="font-bold text-sm sm:text-2xl">SECONDS</h3>
                </div>
              </div>
              <Button onClick={handleReset} className="">
                Reset
              </Button>
            </div>
          )}
        </CardContent>

        {/* Winner Display and Reset button */}
        <CardFooter className="flex flex-col gap-2.5"></CardFooter>
      </Card>
    </div>
  );
}

export default Page;
