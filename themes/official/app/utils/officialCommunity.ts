export const officialCommunityHeading =
  "font-ubuntu-condensed m-0 font-normal leading-[1.2] text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]";

export function officialCommunityDate(
  value: string | null | undefined,
  locale: string,
) {
  return value
    ? new Date(value).toLocaleDateString(locale.replace("_", "-"), {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";
}
