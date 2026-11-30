export const officialShopGreenButton =
  "flex w-full min-h-0 items-center justify-center gap-2 rounded-[5px] border-2 border-solid border-[#8eda55] bg-[#00813e] px-6 py-3 text-base leading-[1.2] font-normal text-white uppercase shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] transition-none hover:border-[#b9f373] hover:bg-[#00ab54] hover:brightness-100 active:translate-y-0.5 active:border-[#5abb37] active:bg-[#006743] active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)] disabled:cursor-not-allowed disabled:opacity-40";

export const officialShopSmallButton =
  "inline-flex min-h-0 items-center justify-center rounded-[5px] border-2 border-solid border-[#2a9cde] bg-[#0f7dbc] px-3 py-1.5 text-xs leading-[1.2] font-normal whitespace-nowrap text-white uppercase shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] transition-none hover:border-[#53bdf9] hover:bg-[#2a9cde] hover:brightness-100 active:translate-y-0.5 active:border-[#1e7b9e] active:bg-[#084d74] active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)] disabled:opacity-40";

export const officialShopError =
  "m-0 mb-3 rounded-[3px] bg-[#b00049] p-3 text-sm leading-[1.4] text-white";

export const officialShopHeading =
  "font-ubuntu-condensed m-0 text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]";

/** Coin pile sprites from small to large, for packages without a picture. */
export const officialShopCoinPiles = [
  "[--sprite:-1216px_-738px] [--sprite-2x:-410px_-198px]",
  "[--sprite:-1216px_-838px] [--sprite-2x:0_-316px]",
  "[--sprite:-1216px_-938px] [--sprite-2x:-99px_-316px]",
  "[--sprite:-1216px_-1038px] [--sprite-2x:-198px_-316px]",
  "[--sprite:-222px_-1084px] [--sprite-2x:-297px_-316px]",
  "[--sprite:-322px_-1084px] [--sprite-2x:-396px_-316px]",
];

export function officialShopCoinPile(amountMinor: number): string {
  const steps = [300, 700, 1500, 2500, 5000];

  const size = steps.findIndex((limit) => amountMinor < limit);

  return officialShopCoinPiles[size === -1 ? steps.length : size]!;
}
