import Link from "next/link";
import { Button } from "../ui/button";

export default function SigninBtn() {
  return (
    <div className="flex flex-col gap-y-2">
      <Link href={`/register`}>
        <Button className="w-fit p-6 font-bold">
          สมัคร
        </Button>
      </Link>
      <Link href={`/check`}>
        <Button className="w-fit p-6 font-bold">
          ประกาศผล
        </Button>
      </Link>
    </div>
  );
}
