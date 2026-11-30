export interface AnnouncementConfig {
	enable: boolean;
	title: string;
	content: string;
}

export const announcementConfig: AnnouncementConfig = {
	enable: true,
	title: "公告",
	content: `**本站提供两个访问域名，内容完全一致：**

- **主站**：[blog.furryawa.com](https://blog.furryawa.com)
- **备用**：[furrity.pages.dev](https://furrity.pages.dev)

推荐收藏主站；主站访问异常时，可临时改用备用域名。`,
};
