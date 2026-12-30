import Image from "next/image";

export type Grave = {
  _id: string;
  title: string;
  epitaph: string | null;
  coverUrl: string | null;
  abandonedFor: { _id: string; title: string } | null;
};

type TombstoneProps = {
  grave: Grave;
  /** Whether the game he left for has a tombstone on the page to link to. */
  successorIsVisible: boolean;
};

export function Tombstone({ grave, successorIsVisible }: TombstoneProps) {
  const { abandonedFor } = grave;

  return (
    <li
      id={grave._id}
      className="group scroll-mt-8 border-b-8 border-grass target:[&>article]:outline-4 target:[&>article]:outline-offset-4 target:[&>article]:outline-foreground"
    >
      <article className="mx-3 flex min-h-80 flex-col items-center gap-4 rounded-t-[8rem] bg-stone px-6 pt-10 pb-8 text-center text-ink">
        <p aria-hidden="true" className="font-display text-3xl leading-none">
          R.I.P.
        </p>
        {grave.coverUrl && (
          <Image
            src={grave.coverUrl}
            alt=""
            width={480}
            height={270}
            sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 90vw"
            className="aspect-video w-full rounded-sm object-cover grayscale transition-[filter] duration-300 group-hover:grayscale-0 motion-reduce:transition-none"
          />
        )}
        <h2 className="font-display text-4xl leading-none text-balance wrap-anywhere">
          {grave.title}
        </h2>
        {grave.epitaph && <p className="text-pretty wrap-anywhere">{grave.epitaph}</p>}
        {abandonedFor && (
          <p className="mt-auto text-sm wrap-anywhere">
            Abandoned for{" "}
            {successorIsVisible ? (
              <a
                className="font-semibold text-ink underline underline-offset-4"
                href={`#${abandonedFor._id}`}
              >
                {abandonedFor.title}
              </a>
            ) : (
              <strong className="font-semibold">{abandonedFor.title}</strong>
            )}
            {successorIsVisible && ", which he also abandoned"}
          </p>
        )}
      </article>
    </li>
  );
}
