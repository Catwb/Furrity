import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	OutdateWarningConfig,
	ProfileConfig,
	SiteConfig,
} from "../types/config";
import { LinkPreset } from "../types/config";
import { announcementConfig } from "./announcementConfig";

export const siteConfig: SiteConfig = {
	title: "龙星划空",
	subtitle: "朝花夕拾",
	lang: "zh_CN",
	background:  "url(/images/background.png)", //"url(https://api.furry.ist/furry-img/?mode=auto)",
	themeColor: {
		hue: 35,
		fixed: false,
	},
	banner: {
		enable: false,
		src: "assets/images/demo-banner.png",
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		enable: true,
		depth: 2,
	},
	favicon: [
		{
			src: "/favicon/favicon.webp",
		},
	],
	fonts: {
		heading: "'LXGW WenKai Medium', 'LXGW WenKai', system-ui, sans-serif",
		body: "'LXGW WenKai', system-ui, sans-serif",
		bold: "'LXGW WenKai Medium', 'LXGW WenKai', system-ui, sans-serif",
	},
	footer: {
		enable: true,
		content: [
			"本站由 [绮曜](/) 使用 Furrity 主题（基于 Fuwari 主题）创建。",
			"本博客所有文章除特别声明外，均采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 许可协议，转载请注明出处。",
			`[Copyright © since 2024-${new Date().getFullYear()} 绮曜](/)`,
			'<div class="footer-sep"></div>',
			'<div id="StaticBadge"><a target="_blank" rel="noopener" href="https://icp.gov.moe/?keyword=20240822"><img alt="Static Badge" loading="lazy" src="https://img.shields.io/badge/萌ICP备-20240822号-green?style=for-the-badge&cacheSeconds=31536000&logo=https%3A%2F%2Ficp.gov.moe%2Fmoe-icon.zip&logoSize=auto&labelColor=FF1485&link=https%3A%2F%2Ficp.gov.moe%2F%3Fkeyword%3D20240822"></a> <a target="_blank" rel="noopener" href="https://astro.build/"><img alt="Static Badge" loading="lazy" src="https://img.shields.io/badge/Powered_By-Astro-blue?style=for-the-badge&cacheSeconds=31536000"></a> <a target="_blank" rel="noopener" href="https://github.com/saicaca/fuwari"><img alt="Static Badge" loading="lazy" src="https://img.shields.io/badge/Theme-Furrity_by_Qiyao-blue?style=for-the-badge&cacheSeconds=31536000"></a> <a target="_blank" rel="noopener" href="https://www.netlify.com/"><img alt="Static Badge" loading="lazy" src="https://img.shields.io/badge/C_D_N-Netlify-green?style=for-the-badge&cacheSeconds=31536000&logo=netlify&logoSize=auto"></a></div>',
			'<a title="无聊湾 🥱 The Boring Bay" href="https://boringbay.com"><img alt="无聊湾 Badge" width="300" height="59" loading="lazy" src="https://boringbay.com/api/badge/blog.furryawa.com"></a>',
			"**感谢访问我的网站**",
			'<div style="font-size: 0.85rem"><span id="timeDate">载入天数...</span> <span id="times">载入时分秒...</span></div>',
			'<div class="footer-friends"><a style="text-decoration:none;color:var(--primary);" href="https://travel.moe/go.html" title="异次元之旅-跃迁-我们一起去萌站成员的星球旅行吧！" target="_blank"><img alt="异次元之旅" src="https://travel.moe/images/icon/icon64.png" loading="lazy">异次元之旅</a><a href="https://www.travellings.cn/go.html" target="_blank" rel="noopener" title="开往-友链接力"><img src="https://www.travellings.cn/assets/logo.gif" alt="开往-友链接力" loading="lazy" width="160" height="40"></a></div>',
			'<img alt="count" loading="lazy" src="https://count.getloli.com/@Qiyao?name=Qiyao&theme=minecraft&padding=7&offset=0&align=top&scale=1&pixelated=1&darkmode=auto" />',
		],
	},
	sidebar: {
		left: [
			{ type: "profile" },
			{ type: "music" },
			{ type: "site-status" },
		],
	right: [
			...(announcementConfig.enable
				? [{ type: "text" as const, title: announcementConfig.title, content: announcementConfig.content }]
				: []),
			{ type: "categories" },
			{ type: "tags" },
		],
	},
	twikoo: {
		enable: true,
		envId: "https://twikoo.245179.xyz/.netlify/functions/twikoo",
		region: "",
		lang: "zh-CN",
		cdn: "https://unpkg.com/twikoo@2.0.17/dist/twikoo.all.min.js",
		css: "https://cdn.245179.xyz/css/twikoo.css",
	},
	meting: {
		enable: true,
		api: "https://meting.furwolf.com/api?server=:server&type=:type&id=:id&auth=:auth&r=:r",
		fixed: {
			enable: true,
			server: "netease",
			type: "playlist",
			id: "6851447315",
			autoplay: false,
			volume: 0.8,
			theme: "#1BCDFC",
			loop: "all",
			order: "list",
			"list-max-height": "320px",
			"list-folded": true,
			preload: "none",
		},
	},
	lazyload: {
		enable: false,
		cdn: "https://unpkg.com/vanilla-lazyload@19.1.3/dist/lazyload.iife.js",
		threshold: 200,
	},
	preconnect: [
		{ href: "https://cdn.245179.xyz", crossorigin: "anonymous" },
	],
	custom: {
		head: [
			'<link rel="preload" href="https://cdn.245179.xyz/LXGWWenKai-Medium/result.css" as="style" onload="this.onload=null;this.rel=\'stylesheet\'" /><noscript><link rel="stylesheet" href="https://cdn.245179.xyz/LXGWWenKai-Medium/result.css" /></noscript>',
			'<link rel="preload" href="https://cdn.245179.xyz/LXGWWenKai-Regular/result.css" as="style" onload="this.onload=null;this.rel=\'stylesheet\'" /><noscript><link rel="stylesheet" href="https://cdn.245179.xyz/LXGWWenKai-Regular/result.css" /></noscript>',
		],
	},
	canonical: {
		origin: "https://blog.furryawa.com",
	},
	island: {
		enable: false,
		mode: "single",
		maxStack: 3,
		// 岛自身"不活跃"（比如音乐暂停）后，等多久收起。0 = 立刻收起。
		// 注意：这是岛的任务活跃度，不是用户有没有在操作 ——
		// 音乐放着你一直不动，岛也一直显示。
		inactiveGraceMs: 1500,
		// 关掉某项就把它从数组里删掉；全部删空等于禁用
		providers: ["loader", "player", "nav", "notice"],
	},
	analytics: {
		enable: true,
		url: "https://analyse.245179.xyz/tracker.min.js",
		websiteId: "blog.furryawa.com",
	},
};

export const navBarConfig: NavBarConfig = {
	// icon 只影响「有没有图标」，不影响布局取向：桌面端图标从 lg 起才显示，
	// 768~1023px 这段宽度放不下（详见 Navbar.astro 里的说明）。
	links: [
		LinkPreset.Home,
		{
			name: "友链",
			icon: "material-symbols:handshake-rounded",
			children: [
				{
					name: "友链列表",
					url: "/links/",
					icon: "material-symbols:format-list-bulleted-rounded",
				},
				{
					name: "朋友圈",
					url: "/fcircle/",
					icon: "material-symbols:diversity-3-rounded",
				},
			],
		},
		{
			name: "页面",
			icon: "material-symbols:dashboard-rounded",
			children: [
				{
					name: "关于",
					url: "/about/",
					icon: "material-symbols:person-rounded",
				},
				{
					name: "小说",
					url: "/novels/",
					icon: "material-symbols:menu-book-rounded",
				},
				{
					name: "说说",
					url: "/shuoshuo/",
					icon: "material-symbols:chat-rounded",
				},
				{
					name: "加密",
					url: "/encrypt/",
					icon: "material-symbols:shield-lock-rounded",
				},
				{
					name: "游戏厅",
					url: "/play/",
					icon: "material-symbols:sports-esports-rounded",
				},
			],
		},
		LinkPreset.Archive,
		LinkPreset.Categories,
		{
			name: "链接",
			icon: "material-symbols:bookmarks-rounded",
			children: [
				{
					name: "GitHub",
					url: "https://github.com/Catwb",
					external: true,
					icon: "fa6-brands:github",
				},
				{
					name: "状态面板",
					url: "https://status.245179.xyz/",
					external: true,
					icon: "material-symbols:monitor-heart-rounded",
				},
				{
					name: "音乐馆",
					url: "https://qymusic.netlify.app/",
					external: true,
					icon: "material-symbols:music-note-rounded",
				},
				{
					name: "RSS",
					url: "/rss.xml",
					icon: "material-symbols:rss-feed-rounded",
				},
			],
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/avatar.png",
	name: "绮曜",
	bio: "人生近看是悲剧，远看是喜剧",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/Catwb",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const outdateWarningConfig: OutdateWarningConfig = {
	enable: true,
	thresholdDays: 180,
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// 注意：部分样式（如背景色）会被覆盖，详见 astro.config.mjs
	// 请选择一个深色主题，因为本博客主题目前仅支持深色背景
	theme: "github-dark",
	autoCollapseLines: 10,
};
