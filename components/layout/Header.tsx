import Link from "next/link";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header>
      <Container className="flex flex-wrap items-center gap-x-8 gap-y-1 pt-5 pb-3 sm:py-6">
        <Link
          href="/"
          className="order-1 font-serif text-xl font-medium tracking-tight text-fg sm:text-[1.375rem]"
        >
          {site.name}
        </Link>
        <nav aria-label="Main" className="order-3 w-full sm:order-2 sm:ms-auto sm:w-auto">
          <NavLinks />
        </nav>
        <div className="order-2 ms-auto -me-2 sm:order-3 sm:ms-0">
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
