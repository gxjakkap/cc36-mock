import SigninBtn from "@/components/auth/google-signin-btn";
import Image from "next/image";

export default async function SigninPage() {
  return (
    <div className="grid h-screen w-screen grid-cols-1 place-content-center place-items-center items-center justify-center gap-10 bg-[#0d0d0d] md:grid-cols-2">
      <div className="h-full w-fit">
        <div className="flex w-[18rem] justify-center md:w-[24rem]">
          <Image
            style={{ width: "100%", height: "auto" }}
            width={550}
            height={288}
            src="/static/image/logo.png"
            alt="ComCamp36Logo"
            priority
          />
        </div>
      </div>
      <div className="h-fit w-fit">
        <SigninBtn />
      </div>
    </div>
  );
}
