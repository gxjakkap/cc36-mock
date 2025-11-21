"use client";

import { LogOutIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Spinner from "../spinner";
import { Button } from "../ui/button";
import { useState } from "react";

export default function LogoutBtn() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const handleLogout = async () => {
    setIsPending(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsPending(false);
    toast.success("สำเร็จ!");
    router.replace("/");
  };

  return (
    <div>
      <Button
        onClick={handleLogout}
        disabled={isPending}
        className="hidden md:block"
      >
        {isPending ? <Spinner /> : <div>ออกจากระบบ</div>}
      </Button>
      <Button
        onClick={handleLogout}
        disabled={isPending}
        className="flex md:hidden"
        size="icon"
      >
        {isPending ? <Spinner /> : <LogOutIcon />}
      </Button>
    </div>
  );
}
