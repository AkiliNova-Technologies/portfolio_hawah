
export function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-black/5 bg-[#F8F4EE]/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#" className="text-sm font-semibold tracking-[0.35em] uppercase">
          Hawah Naiga
        </a>

        <div className="hidden items-center gap-8 text-sm text-[#6E6E6E] md:flex">
          <a href="#about" className="hover:text-[#1A1A1A]">About</a>
          <a href="#services" className="hover:text-[#1A1A1A]">Services</a>
          <a href="#approach" className="hover:text-[#1A1A1A]">Approach</a>
          <a href="#contact" className="hover:text-[#1A1A1A]">Contact</a>
        </div>

        <a
          href="#contact"
          className="rounded-full bg-[#1A1A1A] px-5 py-2 text-sm text-white hover:bg-[#314B63]"
        >
          Start a Conversation
        </a>
      </nav>
    </header>
  );
}