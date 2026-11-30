export const officialHelpHeading =
  "font-ubuntu-condensed m-0 text-2xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]";

export const officialHelpSubheading =
  "font-ubuntu-condensed m-0 text-xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]";

export const officialHelpDivider =
  "my-[1.35em] h-2 border-0 bg-[radial-gradient(circle_at_8px_2.4px,rgba(0,0,0,0.3)_2.3px,transparent_2.6px)] bg-size-[16px_8px] bg-repeat-x";

export const officialHelpProse =
  "leading-[1.4]! [&_a]:text-white! [&_a]:no-underline! [&_a:hover]:underline! [&_h2]:font-ubuntu-condensed [&_h2]:text-2xl [&_h2]:font-normal [&_h2]:text-white [&_h2]:uppercase [&_h3]:font-ubuntu-condensed [&_h3]:text-xl [&_h3]:font-normal [&_h3]:text-white [&_h3]:uppercase [&_li]:my-0.5 [&_ol]:list-decimal [&_ol]:pl-[26px] [&_p:last-child]:mb-0! [&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-[26px]";

const buttonBase =
  "inline-flex min-h-0 items-center justify-center gap-2 rounded-[5px] border-2 border-solid px-6 py-3 text-base leading-[1.2] font-normal uppercase shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] transition-none hover:brightness-100 active:translate-y-0.5 active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)] disabled:cursor-not-allowed disabled:opacity-40";

export const officialHelpButtons = {
  blue: `${buttonBase} border-[#2a9cde] bg-[#0f7dbc] text-white hover:border-[#53bdf9] hover:bg-[#2a9cde] hover:text-white active:border-[#1e7b9e] active:bg-[#084d74]`,
  green: `${buttonBase} border-[#8eda55] bg-[#00813e] text-white hover:border-[#b9f373] hover:bg-[#00ab54] hover:text-white active:border-[#5abb37] active:bg-[#006743]`,
  yellow: `${buttonBase} border-[#ffea00] bg-[#ffb900] text-black hover:border-[#fffd70] hover:bg-[#ffd400] hover:text-black active:border-[#ffce37] active:bg-[#f89400]`,
  red: `${buttonBase} border-[#e2407e] bg-[#b00049] text-white hover:border-[#f56b9f] hover:bg-[#cc0b58] hover:text-white active:border-[#a8325e] active:bg-[#82003a]`,
};

export const officialHelpSmallButton = "px-3! py-1.5! text-sm! leading-[1.4]!";

export const officialHelpSelect =
  "block h-[35.2px] min-h-0 w-full rounded-[5px] border-[3px] border-solid border-[#275d8e] bg-[#ccd8df] py-0 pr-8 pl-3 text-base leading-[1.2] font-normal text-[#444] shadow-[inset_0_2px_0_0_#9ebecc] focus:border-[#0074a6] focus:bg-white focus:ring-0 focus:outline-none";

export const officialHelpLabel =
  "m-0 block text-base leading-[1.4] font-normal text-white";

export const officialHelpFormBox = "rounded-[3px] bg-[#103960] p-3";
