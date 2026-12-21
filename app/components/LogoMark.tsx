interface LogoMarkProps {
  className?: string;
  /** For 48 px and below: slightly shorter, so the bars stay crisp. */
  small?: boolean;
}

/**
 * The Unseen mark. The eyes are holes, so they show whatever is behind it.
 * Sources in the brand repository: `logo/mark/unseen-mark-color.svg` and `icons/favicon/favicon.svg`.
 */
export function LogoMark({ className, small = false }: LogoMarkProps) {
  const shape = small ? SMALL : REGULAR;
  return (
    <svg viewBox={shape.viewBox} className={className} aria-hidden="true">
      <path className="fill-unseen-un" d={shape.un} />
      <path className="fill-unseen-en" d={shape.en} />
      <path className="fill-unseen-se" d={shape.se} />
    </svg>
  );
}

const REGULAR = {
  viewBox: "0 0 168 188",
  un: "M0 84A84 84 0 0 1 57 4.458V68.031A16 16 0 1 0 57 99.969V160H56A28 28 0 0 1 0 160Z",
  se: "M56 4.804A84 84 0 0 1 112 4.804V68A16 16 0 0 0 112 100V160A28 28 0 0 1 56 160V100A16 16 0 0 0 56 68Z",
  en: "M168 84A84 84 0 0 0 111 4.458V68.031A16 16 0 1 1 111 99.969V160H112A28 28 0 0 0 168 160Z",
};

const SMALL = {
  viewBox: "0 0 15 16",
  un: "M0 7.5A7.5 7.5 0 0 1 5.089 0.398V5.603A1.4 1.4 0 1 0 5.089 8.397V13.5H5A2.5 2.5 0 0 1 0 13.5Z",
  se: "M5 0.429A7.5 7.5 0 0 1 10 0.429V5.6A1.4 1.4 0 0 0 10 8.4V13.5A2.5 2.5 0 0 1 5 13.5V8.4A1.4 1.4 0 0 0 5 5.6Z",
  en: "M15 7.5A7.5 7.5 0 0 0 9.911 0.398V5.603A1.4 1.4 0 1 1 9.911 8.397V13.5H10A2.5 2.5 0 0 0 15 13.5Z",
};
