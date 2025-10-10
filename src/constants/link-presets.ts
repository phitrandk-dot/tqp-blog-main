import { LinkPreset, type NavBarLink } from "@/types/config";

export const LinkPresets: { [key in LinkPreset]: NavBarLink } = {
	[LinkPreset.Home]: {
		name: "Trang chủ",
		url: "/",
	},
	[LinkPreset.About]: {
		name: "Giới thiệu",
		url: "/about/",
	},
	[LinkPreset.Archive]: {
		name: "Dòng thời gian",
		url: "/archive/",
	},
	[LinkPreset.Series]: {
		name: "Sê-ri",
		url: '/series/',
	},
	[LinkPreset.Friends]: {
		name: "Cảm hứng",
		url: '/friends/',
	},
};
