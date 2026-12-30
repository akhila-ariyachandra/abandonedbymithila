import Image from "next/image";

export type Grave = {
  _id: string;
  title: string;
  link: string;
  epitaph: string | null;
  coverUrl: string | null;
  abandonedFor: { _id: string; title: string } | null;
};

type GraveEntryProps = {
  grave: Grave;
  /** Whether the game he left for is also on the page to link to. */
  successorIsVisible: boolean;
};

export function GraveEntry({ grave, successorIsVisible }: GraveEntryProps) {
  const { abandonedFor } = grave;

  return (
    <li
      id={grave._id}
      className="flex scroll-mt-4 items-start gap-4 border-t border-line px-3 py-5 target:bg-line/60"
    >
      {grave.coverUrl ? (
        <Image
          src={grave.coverUrl}
          alt=""
          width={64}
          height={96}
          className="h-24 w-16 shrink-0 rounded-sm object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-24 w-16 shrink-0 items-center justify-center rounded-sm bg-line font-display text-xl text-muted"
        >
          R.I.P.
        </div>
      )}
      <div className="min-w-0">
        <h2 className="text-xl font-semibold text-balance wrap-anywhere">
          <a className="text-foreground" href={grave.link}>
            {grave.title}
          </a>
        </h2>
        {abandonedFor && (
          <p className="mt-1 wrap-anywhere text-muted">
            Abandoned for{" "}
            {successorIsVisible ? (
              <>
                <a
                  className="text-foreground underline underline-offset-4"
                  href={`#${abandonedFor._id}`}
                >
                  {abandonedFor.title}
                </a>
                , which he also abandoned
              </>
            ) : (
              <span className="text-foreground">{abandonedFor.title}</span>
            )}
            .
          </p>
        )}
        {grave.epitaph && (
          <p className="mt-1 text-pretty wrap-anywhere text-muted">{grave.epitaph}</p>
        )}
      </div>
    </li>
  );
}
