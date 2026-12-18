import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <div className="cover">
      <div className="frame chapter grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="font-mono">404</p>
          <h1 className="headline my-6">Off course</h1>
          <p className="prose-line">
            I couldn’t find that page. Try the homepage or take a look at my
            projects.
          </p>
          <div className="mt-8 flex items-center gap-6">
            <Button asChild variant="paper">
              <Link href="/">Home</Link>
            </Button>
            <Link className="text-link" href="/#projects">
              See my work
            </Link>
          </div>
        </div>
        <Image
          src="/images/profile/desk.webp"
          alt=""
          width={1374}
          height={1145}
          className="rounded-3xl"
        />
      </div>
    </div>
  );
}
