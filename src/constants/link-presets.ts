import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { LinkPreset, type NavBarLink } from "@/types/config";

export const LinkPresets: { [key in LinkPreset]: NavBarLink } = {
	[LinkPreset.Home]: {
		name: i18n(I18nKey.home),
		url: "/",
		icon: "material-symbols:home-rounded",
	},
	[LinkPreset.About]: {
		name: i18n(I18nKey.about),
		url: "/about/",
		icon: "material-symbols:person-rounded",
	},
	[LinkPreset.Archive]: {
		name: i18n(I18nKey.archive),
		url: "/archive/",
		icon: "material-symbols:archive-rounded",
	},
	[LinkPreset.Categories]: {
		name: i18n(I18nKey.categories),
		url: "/categories/",
		icon: "material-symbols:category-rounded",
	},
	[LinkPreset.Novels]: {
		name: i18n(I18nKey.novels),
		url: "/novels/",
		icon: "material-symbols:menu-book-rounded",
	},
	[LinkPreset.Characters]: {
		name: i18n(I18nKey.characters),
		url: "/characters/",
		icon: "material-symbols:groups-rounded",
	},
	[LinkPreset.Friends]: {
		name: i18n(I18nKey.friends),
		url: "/links/",
		icon: "material-symbols:handshake-rounded",
	},
};
