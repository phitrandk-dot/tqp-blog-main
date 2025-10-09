import { LinkPreset, type NavBarLink } from "@/types/config";

export const LinkPresets: { [key in LinkPreset]: NavBarLink } = {
	[LinkPreset.Home]: {
		name: "Trang chủ",
		url: "/",
	},
	[LinkPreset.About]: {
		name: "Về tôi",
		url: "/about/",
	},
	[LinkPreset.Archive]: {
		name: "Lưu trữ",
		url: "/archive/",
	},
	[LinkPreset.Series]: {
		name: "Chủ đề",
		url: '/series/',
	},
	[LinkPreset.Friends]: {
		name: "Bạn bè",
		url: '/friends/',
	},
};
