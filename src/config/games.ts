/**
 * 游戏厅条目。
 *
 * 新增一个游戏时只需要动这里：写好对应的 /play-xxx/ 页面，再在下面补一条。
 * 顺序即展示顺序，自研的放前面。
 */
export interface GameEntry {
	/** 用于 key 与将来的统计区分，不直接出现在界面上 */
	id: string;
	title: string;
	url: string;
	/** 封面用的 emoji。卡片不放装饰图标，这一个就是门面 */
	cover: string;
	/** 一句话说明玩法，别写成功能介绍 */
	description: string;
	/**
	 * self     —— 内容在本仓库里，前端代码自己写的
	 * external —— 内容挂在别的站点上，靠 iframe 嵌进来
	 * 只用于排序，不在卡片上显示：三张卡里两张都是外站，标出来只会显得站很空。
	 */
	source: "self" | "external";
}

export const gameList: GameEntry[] = [
	{
		id: "flipcard",
		title: "翻牌游戏",
		url: "/play-flipcard/",
		cover: "🃏",
		description: "翻开两张找一样的，配对成功就留在场上。卡数和表情都能自己定。",
		source: "self",
	},
	{
		id: "eatcat",
		title: "吃掉小猫咪",
		url: "/play-eatcat/",
		cover: "🐱",
		description: "四轨音游，D、F、J、K 各管一条轨道，从最底下开始吃。",
		source: "external",
	},
	{
		id: "air-conditioner",
		title: "小空调",
		url: "/play-air-conditioner/",
		cover: "❄️",
		description: "一台便携小空调，开关、制冷、制热，上下键调温度。",
		source: "external",
	},
];
