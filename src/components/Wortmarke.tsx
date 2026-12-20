const Wortmarke = ({ hell }: { hell?: boolean }) => (
  <span className="flex items-center gap-3">
    {/* Ventilsymbol aus dem Anlagenschema, Vorlauf rot, Rücklauf blau */}
    <svg viewBox="0 0 44 30" className="h-7 w-auto shrink-0" aria-hidden="true">
      <path d="M1 2 V28 L22 15 Z" fill="#E2452F" />
      <path d="M43 2 V28 L22 15 Z" fill="#2F6BEA" />
    </svg>
    <span className={`font-sans text-[1.3125rem] font-semibold leading-none ${hell ? 'text-white' : 'text-tusche'}`}>
      Ingenieurbüro Joos
    </span>
  </span>
);

export default Wortmarke;
