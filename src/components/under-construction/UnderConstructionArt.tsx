export function UnderConstructionArt() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px]">
      <div className="bg-ink absolute inset-0 overflow-hidden rounded-[24px]">
        <svg
          viewBox="0 0 400 500"
          fill="none"
          aria-hidden="true"
          focusable="false"
          className="absolute inset-0 h-full w-full"
        >
          <g stroke="#c7f037" strokeOpacity="0.22" strokeWidth="1.4">
            <path d="M34 468V228C34 132 108 56 200 56s166 76 166 172v240" />
            <path d="M66 468V232c0-80 60-142 134-142s134 62 134 142v236" />
            <path d="M98 468V236c0-62 46-110 102-110s102 48 102 110v232" />
            <path d="M18 468h364" />
            <path d="M18 484h364" />
            <circle cx="200" cy="318" r="56" />
            <circle cx="200" cy="318" r="82" />
            <path d="M200 236v164M118 318h164" />
            <path d="M142 260l58 58 58-58M142 376l58-58 58 58" />
          </g>
          <g fill="#c7f037">
            <path d="M200 258c6 18 14 26 32 32-18 6-26 14-32 32-6-18-14-26-32-32 18-6 26-14 32-32Z" />
            <path d="M88 118l4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z" />
            <path d="M312 118l4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z" />
            <path d="M200 24l4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z" />
          </g>
          <path
            d="M140 468V330c0-34 26-60 60-60s60 26 60 60v138h-28V334c0-18-14-32-32-32s-32 14-32 32v134h-28Z"
            fill="#c7f037"
          />
          <path
            d="M200 306c4 10 8 14 18 18-10 4-14 8-18 18-4-10-8-14-18-18 10-4 14-8 18-18Z"
            fill="#09251e"
          />
        </svg>

        <span className="bg-lime text-forest absolute top-5 left-5 inline-flex h-8 items-center gap-2 rounded-[4px] px-3 text-[13px] leading-none font-medium">
          <span aria-hidden="true" className="bg-forest size-1.5 rotate-45" />
          Sedang disiapkan
        </span>

        <div className="border-paper/10 bg-forest text-paper/85 absolute right-5 bottom-5 left-5 rounded-[8px] border px-4 py-3 text-[13px] leading-snug sm:left-auto">
          <p className="font-medium">Yayasan Yuzarsif</p>
          <p className="text-paper/55 mt-0.5">Merawat iman, membangun generasi</p>
        </div>
      </div>
    </div>
  );
}
