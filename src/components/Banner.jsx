import { Button } from "@heroui/react";
import Link from "next/link";

const Banner = () => {
  return (
    <div className="bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop')] h-[60vh] w-full bg-cover bg-no-repeat bg-center flex items-center rounded-lg shadow-2xl">
      {/* Overlay with a slightly more professional deep blue/black tint */}
      <div className="w-full h-full rounded-lg bg-slate-900/60 flex items-center">
        <div className="max-w-7xl mx-auto px-6 text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 max-w-2xl leading-tight">
            Upgrade Your Skills Today 🚀
          </h1>
          <p className="text-lg md:text-xl mb-6 max-w-xl text-slate-100">
            Learn from industry experts and master in-demand skills in Web Development, Design, and Marketing.
          </p>

          <div className="flex gap-4">
            <Link href="/courses">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold">
                Explore Courses
              </Button>
            </Link>

            <Link href="/programs">
              <Button size="lg" variant="bordered" className="text-white border-white hover:bg-white/10">
                View Programs
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;