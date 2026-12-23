// The RPL symbol, with the official outlines. Only two color versions exist on
// screen: navy body on light surfaces and white body on navy, both with the
// blue triangle. `--color-ink` resolves to the right one for the theme.
export default function Symbol({ className }) {
  return (
    <svg className={className} viewBox="455 363 385 427" aria-hidden="true">
      <path
        fill="var(--color-ink)"
        fillRule="evenodd"
        d="M455 363 H670 C740 363 795 419 795 493 C795 554 761 605 708 628 L840 790 H764 L586 580 H655 C700 580 732 545 732 500 C732 456 700 425 657 425 H520 Z M456 436 L516 492 V732 H637 L688 790 H456 Z"
      />
      <path fill="var(--color-accent)" d="M538 625 L622 712 H538 Z" />
    </svg>
  )
}
