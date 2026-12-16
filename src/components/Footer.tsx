export function Footer() {
  return (
    <footer className="bg-[#0B0A09] py-14 text-[#B8AEA1]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-8 border-b border-[#F4EFE6]/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl font-medium text-[#F4EFE6]">Warisan Tanah Deli</p>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#A3998C]">
              Cerutu Lokal Berkelas · Hand-rolled home production by Elbunno Patron in Medan, North
              Sumatra. Authorized PTPN Deli leaf · Honored at Istana Maimun.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs">
            <a href="#editions" className="transition-colors hover:text-[#F4EFE6]">
              Editions
            </a>
            <a href="#tasting" className="transition-colors hover:text-[#F4EFE6]">
              Tasting & Pairing
            </a>
            <a href="#heritage" className="transition-colors hover:text-[#F4EFE6]">
              Medan Heritage
            </a>
            <a href="#allocation" className="transition-colors hover:text-[#F4EFE6]">
              Private Allocation
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-xs text-[#857B6F] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Warisan Tanah Deli · Elbunno Patron. All rights reserved.</p>
          <p>Intended exclusively for adults of legal smoking age (21+).</p>
        </div>
      </div>
    </footer>
  );
}
