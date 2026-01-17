import favicon from "#/packages/ui/src/static/icon.svg";
import Image from "next/image";

// TODO: refactor this with skeleton loading
export default function Loading() {
  return (
    <div className="flex h-screen flex-col items-center justify-center space-y-2 text-xl font-bold text-cyan-500">
      <Image src={favicon} alt="Loading Icon" width={64} height={64} />
      <div className="flex space-x-1">
        {["L", "o", "a", "d", "i", "n", "g", ".", ".", "."].map((char, i) => (
          <span
            key={i}
            className="animate-bounce"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
}
