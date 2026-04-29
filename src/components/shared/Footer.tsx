// components/shared/Footer.tsx

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[#F8F4EE] px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <a
            href="#"
            className="text-sm font-semibold tracking-[0.35em] uppercase"
          >
            Hawah Naiga
          </a>

          <p className="mt-3 max-w-md text-sm leading-6 text-[#6E6E6E]">
            Strategic growth through meaningful connections, client acquisition,
            and relationship-led opportunity building.
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-sm text-[#6E6E6E]">
          <a href="#about" className="hover:text-[#1A1A1A]">
            About
          </a>
          <a href="#services" className="hover:text-[#1A1A1A]">
            Services
          </a>
          <a href="#approach" className="hover:text-[#1A1A1A]">
            Approach
          </a>
          <a href="#contact" className="hover:text-[#1A1A1A]">
            Contact
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 border-t border-black/10 pt-6 text-sm text-[#6E6E6E] md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Hawah Naiga. All rights reserved.</p>

        <p>
          Built for intentional growth, refined presence, and lasting
          partnerships.
        </p>
      </div>
    </footer>
  );
}