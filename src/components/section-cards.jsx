import { IconArrowNarrowUp, IconCamera, IconTrendingDown, IconTrendingUp } from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function SectionCards() {
  return (
    <div
      className="grid grid-cols-1 gap-4 px-4 lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-5">
      <Card className="@container/card !bg-background"
        style={{
          border: "none",
          boxShadow: "0px 0px 5px 0px #00000040"
        }}
      >
        <CardHeader>
          <CardDescription className="text-[#62748E] text-[16px] font-[600] dark:text-white">Jami kamera savdosi</CardDescription>
          <CardTitle className="text-[#1D293D] text-[30px] font-[800] tabular-nums @[250px]/card:text-3xl dark:text-white">
            1,645
          </CardTitle>
          <CardAction className="bg-[#FCD10866] rounded-[10px] w-[40px] h-[40px] flex items-center justify-center">
            <IconCamera className="text-[#fff] text-[600]" />
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="text-muted-foreground flex gap-2">
            <div className="flex gap-0">
              <IconArrowNarrowUp className="size-4 text-[#00BC7D]" />
              <span className="text-[#00BC7D] text-[14px] font-[600]">12% </span>
            </div>
            <span className="text-[#90A1B9] text-[13px] font-[600]">o'tgan oyga nisbatan</span>
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card !bg-background"
        style={{
          border: "none",
          boxShadow: "0px 0px 5px 0px #00000040"
        }}
      >
        <CardHeader>
          <CardDescription className="text-[#62748E] text-[16px] font-[600] dark:text-white">Bugungi savdo summasi</CardDescription>
          <CardTitle className="text-[#1D293D] text-[30px] font-[800] tabular-nums @[250px]/card:text-3xl dark:text-white">
            3,756,200
          </CardTitle>
          <CardAction className="bg-[#FCD10866] rounded-[10px] w-[40px] h-[40px] flex items-center justify-center">
            <IconCamera className="text-[#fff] text-[600]" />
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="text-muted-foreground flex gap-2">
            <div className="flex gap-0">
              <IconArrowNarrowUp className="size-4 text-[#00BC7D]" />
              <span className="text-[#00BC7D] text-[14px] font-[600]">38% </span>
            </div>
            <span className="text-[#90A1B9] text-[13px] font-[600]">Kechagi kunga nisbatan</span>
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card !bg-background"
        style={{
          border: "none",
          boxShadow: "0px 0px 5px 0px #00000040"
        }}
      >
        <CardHeader>
          <CardDescription className="text-[#62748E] text-[16px] font-[600] dark:text-white">Jami kamera savdosi</CardDescription>
          <CardTitle className="text-[#1D293D] text-[30px] font-[800] tabular-nums @[250px]/card:text-3xl dark:text-white">
            1,645
          </CardTitle>
          <CardAction className="bg-[#FCD10866] rounded-[10px] w-[40px] h-[40px] flex items-center justify-center">
            <IconCamera className="text-[#fff] text-[600]" />
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="text-muted-foreground flex gap-2">
            <div className="flex gap-0">
              <IconArrowNarrowUp className="size-4 text-[#00BC7D]" />
              <span className="text-[#00BC7D] text-[14px] font-[600]">10% </span>
            </div>
            <span className="text-[#90A1B9] text-[13px] font-[600]">o'tgan oyga nisbatan</span>
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card !bg-background"
        style={{
          border: "none",
          boxShadow: "0px 0px 5px 0px #00000040"
        }}
      >
        <CardHeader>
          <CardDescription className="text-[#62748E] text-[16px] font-[600] dark:text-white">Jami kamera savdosi</CardDescription>
          <CardTitle className="text-[#1D293D] text-[30px] font-[800] tabular-nums @[250px]/card:text-3xl dark:text-white">
            1,645
          </CardTitle>
          <CardAction className="bg-[#FCD10866] rounded-[10px] w-[40px] h-[40px] flex items-center justify-center">
            <IconCamera className="text-[#fff] text-[600]" />
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="text-muted-foreground flex gap-2">
            <div className="flex gap-0">
              <IconArrowNarrowUp className="size-4 text-[#00BC7D]" />
              <span className="text-[#00BC7D] text-[14px] font-[600]">10% </span>
            </div>
            <span className="text-[#90A1B9] text-[13px] font-[600]">o'tgan oyga nisbatan</span>
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card !bg-background"
        style={{
          border: "none",
          boxShadow: "0px 0px 5px 0px #00000040"
        }}
      >
        <CardHeader>
          <CardDescription className="text-[#62748E] text-[16px] font-[600] dark:text-white">Jami kamera savdosi</CardDescription>
          <CardTitle className="text-[#1D293D] text-[30px] font-[800] tabular-nums @[250px]/card:text-3xl dark:text-white">
            1,645
          </CardTitle>
          <CardAction className="bg-[#FCD10866] rounded-[10px] w-[40px] h-[40px] flex items-center justify-center">
            <IconCamera className="text-[#fff] text-[600]" />
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="text-muted-foreground flex gap-2">
            <div className="flex gap-0">
              <IconArrowNarrowUp className="size-4 text-[#00BC7D]" />
              <span className="text-[#00BC7D] text-[14px] font-[600]">10% </span>
            </div>
            <span className="text-[#90A1B9] text-[13px] font-[600]">o'tgan oyga nisbatan</span>
          </div>
        </CardFooter>
      </Card>

    </div >
  );
}
