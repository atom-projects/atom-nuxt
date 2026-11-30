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

const officialCommunityTones = {
  blue: "border-[#2a9cde] bg-[#0f7dbc] text-white hover:border-[#53bdf9] hover:bg-[#2a9cde] hover:text-white active:border-[#1e7b9e] active:bg-[#084d74]",
  green:
    "border-[#8eda55] bg-[#00813e] text-white hover:border-[#b9f373] hover:bg-[#00ab54] hover:text-white active:border-[#5abb37] active:bg-[#006743]",
  yellow:
    "border-[#ffea00] bg-[#ffb900] text-[#593b00] hover:border-[#fff57a] hover:bg-[#ffd200] hover:text-[#593b00] active:border-[#e0a800] active:bg-[#e09d00]",
  red: "border-[#f37387] bg-[#c0174e] text-white hover:border-[#ff9598] hover:bg-[#f9586d] hover:text-white active:border-[#b73e56] active:bg-[#820022]",
};

export function officialCommunityButton(
  tone: keyof typeof officialCommunityTones,
) {
  return `inline-block min-h-0 rounded-[5px] border-2 border-solid px-4 py-2 text-base leading-[1.2] font-normal uppercase shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] transition-none hover:brightness-100 active:translate-y-0.5 active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)] disabled:opacity-40 ${officialCommunityTones[tone]}`;
}
