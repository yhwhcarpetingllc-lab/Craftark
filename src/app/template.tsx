import Image from "next/image";

/** Re-mounts on every navigation: a curtain covers the incoming page and lifts away. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="curtain">
        <Image src="/icons/logo-sage.svg" alt="" width={190} height={37} />
      </div>
      {children}
    </>
  );
}
