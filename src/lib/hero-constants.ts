// All tuning knobs for pixel-perfect layout control


// MOBILE SHAPE DIMENSIONS

export const MOBILE_SHAPE_W = 358;
export const MOBILE_BLUE_SHIFT_Y = -95;
export const MOBILE_BLUE_HEIGHT = 520;
export const MOBILE_WHITE_OVERLAP = -145;
export const MOBILE_WHITE_HEIGHT = 347;


// MOBILE BLUE CONTENT POSITIONING

export const MOBILE_BLUE_CONTENT_PT = 124;
export const MOBILE_BLUE_CONTENT_PX = 28;
export const MOBILE_H1_SIZE = 32;
export const MOBILE_H1_LEADING = 0.96;
export const MOBILE_P_SIZE = 14;
export const MOBILE_P_MAXW = 275;
export const MOBILE_BUTTON_H = 50;


// MOBILE WHITE SHAPE CONTENT POSITIONING

export const MOBILE_AEC_TOP = 14;
export const MOBILE_AEC_RIGHT = 18;
export const MOBILE_GRAPH_TOP = 92;
export const MOBILE_GRAPH_LEFT = -1;
export const MOBILE_GRAPH_RIGHT = -1;
export const MOBILE_NAV_BOTTOM = 20;
export const MOBILE_NAV_LEFT = 48;
export const MOBILE_SCROLL_OUTSIDE_RIGHT = 4;
export const MOBILE_SCROLL_OUTSIDE_BOTTOM = 12;


// MOBILE SCROLL FIX

export const MOBILE_SCROLL_BUFFER = 240;


// ASSET PATHS

export const ASSETS = {
  hero: {
    desktopLeftMask: "/assets/hero/Rectangle 16 (1).png",
    desktopRightMask: "/assets/hero/Rectangle 15.svg",
    mobileTopMask: "/assets/hero/Rectangle 16 mobile.svg",
    mobileBottomMask: "/assets/hero/Rectangle 15 mobile.svg",
    building: "/assets/hero/building.png",
    video: "/assets/hero/0_Protest_Resistance_1920x1080.mp4",
    scrollButton: "/assets/hero/Rectangle scroll.svg",
    scrollArrow: "/assets/hero/Vector.svg",
    enquiryTab: "/assets/hero/Group 2147239285.svg",
  },
  icons: {
    freeCaseReview: "/assets/hero/icons/free-case-review.svg",
    servingNationwide: "/assets/hero/icons/serving-nationwide.svg",
    noWinNoFee: "/assets/hero/icons/no-win-no-fee.svg",
  },
};


// DROPDOWN OPTIONS

export const LAWSUIT_OPTIONS = [
  "Talcum Powder Lawsuit",
  "Roundup Lawsuit",
  "Mesothelioma Lawsuit",
  "Depo-Provera Lawsuit",
] as const;


// SERVICE CARDS DATA

export const SERVICE_CARDS = [
  {
    title: "Free case\nReview",
    iconSrc: ASSETS.icons.freeCaseReview,
  },
  {
    title: "Serving\nNationwide",
    iconSrc: ASSETS.icons.servingNationwide,
  },
  {
    title: "No Win,\nNo Fee",
    iconSrc: ASSETS.icons.noWinNoFee,
  },
] as const;


// CASE SUMMARY DATA

export const CASE_SUMMARY_CARDS = [
  {
    label: "Average \nSettlement",
    value: "$100K – $1M",
  },
  {
    label: "Time to Receive \nSettlement",
    value: "18–30 Months",
  },
  {
    label: "Time in Court \n(if not settled)",
    value: "4–5 Weeks",
  },
] as const;
