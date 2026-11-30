import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { educationCaptionLines } from "@/lib/about/editorial";
import { riseIndex } from "@/lib/motion";

type Mark = {
  name: string;
  src: string;
  width: number;
  height: number;
};

// Match the institution or credential name rather than the editable list's order.
// Items without a known mark keep their text and simply render without media.
// Marks sit on a fixed ivory tile in both themes: third-party logos are not recolored.
const schoolMarks: Mark[] = [
  {
    name: "The University of Texas at Austin",
    src: "/logos/education/ut-austin.svg",
    width: 1037,
    height: 298,
  },
  {
    name: "Western Governors University",
    src: "/logos/education/wgu.svg",
    width: 133,
    height: 30,
  },
];

const certificationMarks: Mark[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    src: "/badges/aws-certified-cloud-practitioner.png",
    width: 600,
    height: 600,
  },
  {
    name: "AWS Certified AI Practitioner",
    src: "/badges/aws-certified-ai-practitioner.png",
    width: 600,
    height: 600,
  },
];

// Status and level words from the editable source become a badge. Everything
// else stays as visible supporting text, so nothing authored is dropped.
const STATUS =
  /^(in progress|completed|foundational|associate|professional|specialty)$/i;

type Credential = {
  key: string;
  title: string;
  details: string[];
  status?: string;
  mark?: Mark;
};

function toCredential(item: string, marks: Mark[]): Credential {
  const lines = educationCaptionLines(item).map((line) =>
    line.replace(/\.$/, "").trim(),
  );
  const [title, ...rest] = lines;
  const status = rest.find((line) => STATUS.test(line));
  return {
    key: item,
    title,
    details: rest.filter((line) => line !== status),
    status,
    mark: marks.find((mark) => item.includes(mark.name)),
  };
}

export function EducationCredentials({
  heading,
  items,
}: {
  heading: string;
  items: string[];
}) {
  const isCertification = (item: string) =>
    certificationMarks.some((mark) => item.includes(mark.name)) ||
    /certified|certificate of/i.test(item);
  const degrees = items
    .filter((item) => !isCertification(item))
    .map((item) => toCredential(item, schoolMarks));
  const certifications = items
    .filter(isCertification)
    .map((item) => toCredential(item, certificationMarks));

  return (
    <div
      aria-labelledby="education-heading"
      role="group"
      className="mt-8 border-t border-border pt-8"
    >
      <h3 id="education-heading" className="text-lg font-semibold">
        {heading}
      </h3>

      {degrees.length ? (
        <>
          <p className="editorial-eyebrow mt-5 text-muted">Degrees</p>
          <ItemGroup className="mt-4 grid gap-6 md:grid-cols-2 md:gap-8">
            {degrees.map((credential, index) => (
              <Item
                key={credential.key}
                role="listitem"
                variant="outline"
                style={riseIndex(index)}
                className="rise-in min-w-0 flex-nowrap items-start gap-4 rounded-none border-0 p-0"
              >
                {credential.mark ? (
                  <ItemMedia
                    aria-hidden="true"
                    className="h-16 w-28 rounded-lg border border-border bg-surface-dark-ink px-3 sm:w-32"
                  >
                    <Image
                      src={credential.mark.src}
                      alt=""
                      width={credential.mark.width}
                      height={credential.mark.height}
                      unoptimized
                      className="h-auto max-h-9 w-auto max-w-full object-contain"
                    />
                  </ItemMedia>
                ) : null}
                <ItemContent className="min-w-0">
                  <ItemTitle className="text-lg leading-snug text-foreground">
                    {credential.title}
                  </ItemTitle>
                  {credential.details.map((detail) => (
                    <ItemDescription
                      key={detail}
                      className="line-clamp-none text-pretty text-muted"
                    >
                      {detail}
                    </ItemDescription>
                  ))}
                  {credential.status ? (
                    <Badge
                      variant="secondary"
                      className="mt-1.5 bg-surface-sage text-foreground"
                    >
                      {credential.status}
                    </Badge>
                  ) : null}
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        </>
      ) : null}

      {certifications.length ? (
        <>
          <p className="editorial-eyebrow mt-8 text-muted">Certifications</p>
          <ItemGroup className="mt-3 grid gap-4 rounded-xl bg-surface-sage/55 p-4 sm:p-5 md:grid-cols-2">
            {certifications.map((credential, index) => (
              <Item
                key={credential.key}
                role="listitem"
                variant="outline"
                style={riseIndex(degrees.length + index)}
                className="rise-in min-w-0 flex-nowrap gap-4 rounded-none border-0 p-0"
              >
                {credential.mark ? (
                  <ItemMedia aria-hidden="true" className="size-16">
                    <Image
                      src={credential.mark.src}
                      alt=""
                      width={credential.mark.width}
                      height={credential.mark.height}
                      unoptimized
                      className="size-full object-contain"
                    />
                  </ItemMedia>
                ) : null}
                <ItemContent className="min-w-0">
                  <ItemTitle className="text-foreground">
                    {credential.title}
                  </ItemTitle>
                  {credential.details.map((detail) => (
                    <ItemDescription
                      key={detail}
                      className="line-clamp-none text-pretty text-muted"
                    >
                      {detail}
                    </ItemDescription>
                  ))}
                  {credential.status ? (
                    <Badge
                      variant="outline"
                      className="mt-1.5 border-border bg-background text-foreground"
                    >
                      {credential.status}
                    </Badge>
                  ) : null}
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        </>
      ) : null}
    </div>
  );
}
