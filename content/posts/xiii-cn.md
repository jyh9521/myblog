---
title: 《XIII》简体中文汉化补丁
date: 2026-12-17
description: |-
  > XIII Simplified Chinese Patch
  > 《XIII》简体中文汉化补丁
  > 基于 XIII: Mongoose Fix
resourceFolder: chinesetranslationpatch/xiii-cn
cover: /uploads/cms/c9d0314cc7bf8ad95ea0f7a6e000d4a1861d61cde2082c9736723b8d0cbc2761/38bcd293df231a4d2d491d910999403742a9228a31085c1e37c6823fefba0355/%E5%B0%81%E9%9D%A2%E5%9B%BE.png
tags:
  - 汉化
  - 游戏
pinned: false
updatedAt: 2026-12-19
updateNote: 修复脚步声贴图消失的问题。
gameSlug: xiii-classic
---

## 一、关于游戏

《XIII》是育碧巴黎开发、育碧于 2003 年发行的第一人称射击游戏，改编自比利时作家让·范·阿姆（Jean Van Hamme）与漫画家威廉·万斯（William Vance）在 1984 年开始连载的同名漫画。

故事从布莱顿海滩开始：主角在重伤失忆的状态下醒来，锁骨旁纹着罗马数字“XIII”，身上只有一把温斯洛银行保险箱的钥匙，紧接着便被卷入美国总统华特·谢里丹遇刺案、代号“二十人集团”的政变阴谋，以及职业杀手“猫鼬”的追杀之中。

游戏基于虚幻引擎 2 开发，让小时候的我印象深刻的是它彻头彻尾的美漫三渲二视觉表现。爆头、潜行暗杀或远处敌人异动时，画面会像翻开漫画书一样弹出连续分镜格；敌人的脚步声“TAP TAP”、枪声“BANG”、爆炸“BAOOMM”和死亡惨叫“AAAHH!”，也会直接变成漫画拟声词从场景里冒出来。

2020 年 Microids 曾经推出过一版重制版，但是口碑彻底翻车，反而让很多玩家回头去找 2003 年的原版。Steam 上目前在售的[《XIII - Classic》](https://store.steampowered.com/app/1170760/XIII__Classic/)正是当年的原版，不过一直没有官方中文的支持。

本次汉化针对的就是 2003 年原版的 Steam 版本，请勿与 2020 年重制版混淆。



---



## 二、项目背景

一直想做，最近空出了点时间，就先从其他项目抽身，把这个游戏先做了。

汉化老游戏，首先自然还是先去找现代化补丁，经过一番搜索，我把基底定在了社区开源的现代化修复插件 [XIII: Mongoose Fix](https://github.com/TGP482/XIII-MongooseFix) 上。得益于修复插件良好的扩展性，我这次直接把中文显示做成了修复插件的一个内置模块，玩家只需要把补丁解压覆盖进游戏目录，宽屏适配、高帧率修复、高分辨率界面缩放和完整简体中文就一次性全齐了。

真正动手之后，最折磨人的不是技术问题，而是无处不在的图片字。

《XIII》毕竟是一部“能玩的漫画”，游戏里到处都是手绘质感的文字：35 张载入画面、大量阴谋集团往来信件、报纸、传真、血书、验尸报告，再到关卡里的霓虹招牌、通缉令、门禁卡、酒瓶标签，甚至敌人头顶冒出来的每一句拟声词，全都在贴图里。如果只把对话翻完，进游戏依然满眼英文，漫画味直接少了一半；可如果随便拿个现成黑体往贴图上一盖，又会和原本的手绘笔触格格不入。本项目的大量时间用在了反复修改图片上……

做到后面干脆一不做二不休，专门写了一套按汉字笔画骨架复刻原图笔形的重绘工具，顺手把社区那套 [AI 高清材质包](https://www.moddb.com/mods/xiii-classic-ai-upscaled-textures)也拉进来当底图重做了一遍。



---



## 三、汉化内容

本次汉化覆盖了游戏的界面、剧情文本、带字贴图、漫画拟声词和过场视频字幕，并直接内置了完整的高清材质包：

- 界面、简报与剧情文本：`system\*.int` 共 39 个文件、4691 条文本全部完成翻译，涵盖主菜单、选项设置、按键名称、任务目标、关卡简报、服役记录、剧情对白及教程提示。（另有 `Core`、`Window`、`WinDrv`、`D3DDrv` 等 9 个只用于 Windows 原生对话框、日志和编辑器的系统文件，不经过游戏画布渲染，保留了英文以避免乱码。）
- Mongoose Fix 插件设置页：游戏内新增的现代化设置菜单及各项说明文字均已汉化，并修正了高分辨率下的说明文字缩放。
- 菜单、载入画面与剧情档案图（60 张图 / 72 张贴图）：包括 35 张漫画风载入画面、暂停画面、警报插图，以及白宫信函、给十一号的紧急传真、《全美进入模拟战争状态》报纸、阴谋集团绝密信件、史蒂夫的血书、总统酒会请柬、纽约警局犯罪报告、温斯洛银行支持者名单、蓝丘诊所手术单、军方阵亡档案等收集文件。
- 关卡场景与道具贴图（166 组）：关卡里的招牌、通缉令、储物柜、海滩告示、屋顶竞选广告牌、汽车旅馆霓虹灯、武器弹药箱、白宫通行证、急救箱、护照、银行转账单、验尸单、宫殿平面图等，按原图的笔形、配色、磨损与透视逐字重绘。
- 漫画拟声词（36 张透明底特效字及惨叫字母）：主菜单、操作说明和战斗场景中的脚步“嗒嗒”、枪声“砰 / 嘭”、爆炸“轰隆隆”、落水“扑通”、碎玻璃“叮”、风声“嗖嗖 / 呼呼呼”，以及敌人头顶的惨叫“啊啊啊！”（含圣诞彩蛋版的“和平 / 谢谢！ / 爱”）全部按漫画风重画为中文。
- 过场视频中文字幕（16 段，共 159 条）：全部 `.bik` 过场动画保留英语原声，运行时叠加 125 条中文对白字幕，画面里出现的章节标题、地点名称和文件内容则用 34 条顶部小字注释。
- 存档界面关卡名中文化：存读档列表和快速存档槽里的关卡名显示为中文，同时保持底层存档文件格式不变，换回英文原版也能正常读取。
- 自带完整高清材质：补丁已包含社区高清材质包 `AI Upscaled Textures for XIII - Classic v1.2.2` 的全部贴图，所有中文贴图均在高清底图上重绘完成，无需另行寻找和安装高清包。



---



## 四、安装与卸载方法

### 适用版本

- 仅支持 **Steam 版《XIII - Classic》（AppID：1170760）**。GOG 版与早期零售光盘版未经过测试。
- <span data-text-color="#dc2626" data-text-size="">请勿</span>**与 Unofficial XIII Patch 等其他会改动同一批游戏文件的第三方补丁同时安装。** 建议安装前保持原版游戏目录干净（装过其他补丁的可以先在 Steam 里验证一次游戏文件完整性）。
- 补丁**已自带**完整的社区高清材质包（AI Upscaled Textures for XIII - Classic v1.2.2）并在高清贴图上重绘了中文，<span data-text-color="#dc2626" data-text-size="">不需要</span>**另外安装高清材质包**；以前装过同款高清包的，直接覆盖即可。

### 安装步骤

本次发布的是免安装器的直接覆盖版：

1. 在 Steam 库中右键 XIII - Classic → 管理 → 浏览本地文件，打开游戏根目录。
2. 解压下载好的汉化补丁压缩包，将里面的 `system` 和 `TexturesPC` 两个文件夹直接复制到游戏根目录，提示文件重复时选择“全部替换”。
3. 从 Steam 正常启动游戏，看到主菜单变成简体中文即代表安装成功。

### 卸载汉化

如果想恢复英文原版：

1. 打开游戏目录下的 `system` 文件夹，删除新增的 `dinput8.dll`、`XIIIChinese.u` 以及 `plugins` 文件夹。
2. 在 Steam 库中右键游戏 → 属性 → 已安装文件 → 验证游戏文件的完整性，Steam 会自动把其余被替换的文件还原为原版。

### 常见问题与设置说明

- 宽屏、帧率与画面设置：可以在游戏主菜单进入已汉化的 Mongoose Fix 设置页直接调整，也可以用文本编辑器打开 `游戏根目录\system\plugins\XIIIMongooseFix.ini` 修改窗口模式、视野（FOV）、帧率上限等参数。
- 画面只显示左上角一部分、菜单被异常放大：插件已默认开启按显示器的高 DPI 感知；如果个别系统环境下仍然遇到显示缩放裁切，请右键 `system\XIII.exe` → 属性 → 兼容性 → 更改高 DPI 设置 → 勾选“替代高 DPI 缩放行为”，并在下拉框中选择“应用程序”，保存。



---



## 五、测试情况与问题反馈

如果在游玩过程中遇到以下情况，欢迎到 [GitHub Issues](https://github.com/jyh9521/XIII-Classic-CN/issues) 反馈：

- 文本漏译、错译、语境不符或专有名词前后不一致。
- 对话气泡、菜单或文档界面出现文字溢出、截断、重叠或缺字。
- 场景贴图残留英文笔画、底图破损或拟声词显示异常。
- 过场视频字幕时间轴明显偏离或挡住画面关键内容。
- 特定分辨率、缩放比例下的显示异常或程序崩溃。

提交反馈时，请尽量附上：**补丁版本、所在关卡与操作步骤、问题截图，以及 `system\plugins\XIIIMongooseFix.log` 日志文件**，这样定位起来会快很多。



---



## 六、游戏截图

![进入游戏](/uploads/cms/db0c261378aee46fd4b6c52ef1c59bb54b99f7665396fb51906aec5cc92ac474/38bcd293df231a4d2d491d910999403742a9228a31085c1e37c6823fefba0355/20261217045808_1.jpg "进入游戏")

![主菜单](/uploads/cms/aeab1ceea03a902c318d7dc311241f050d2b27bb0fe50eb1ad9453f5b4cc9555/38bcd293df231a4d2d491d910999403742a9228a31085c1e37c6823fefba0355/20261217045816_1.jpg "主菜单")

![资料](/uploads/cms/9354798e5d39d5bdd24be8f93faa6ee58879791bf27303b71ad817c521fd5f2a/38bcd293df231a4d2d491d910999403742a9228a31085c1e37c6823fefba0355/20261217045824_1.jpg "资料")

![游戏内](/uploads/cms/5e3d970b1c123d4662d980b818ca85db4a61a5a8e689e3134ecf5bb6c2fc14fe/38bcd293df231a4d2d491d910999403742a9228a31085c1e37c6823fefba0355/20261217045833_1.jpg "游戏内")

![拟声词](/uploads/cms/fab206431b6bd7f42ae8f330da3fe5899e4e478f6d675a22f5cad2bbf6e0f055/38bcd293df231a4d2d491d910999403742a9228a31085c1e37c6823fefba0355/20261217143258_1.jpg "拟声词")

![Mongoose Fix 设置](/uploads/cms/c3d263d12976b0660ca47b62c2b819763fcfe6a9c5a71bd8dbf323538528b135/38bcd293df231a4d2d491d910999403742a9228a31085c1e37c6823fefba0355/20261217045845_1.jpg "Mongoose Fix 设置")

![存档界面](/uploads/cms/2a691d080a81b47f99c9d83e107758f1a8ebe4a1bec5c00daccd9d2c9e36011c/38bcd293df231a4d2d491d910999403742a9228a31085c1e37c6823fefba0355/20261217045849_1.jpg "存档界面")



---



## 七、下载地址

[GitHub](https://github.com/jyh9521/XIII-Classic-CN/releases)

[Google Drive](https://drive.google.com/drive/folders/1U2gufdP8LLQhh1f_9PIvQN3IYFOa0PLT?usp=sharing)

[百度网盘](https://pan.baidu.com/s/18gVr7B_F4I7uLHXY04Q5LQ?pwd=blfy) 提取码: blfy

[夸克网盘](https://pan.quark.cn/s/bf43b251df80) 提取码：dgJ9

本汉化补丁免费发布，不包含原版游戏本体，仅供已购买[正版游戏](https://store.steampowered.com/app/1170760/XIII__Classic/)的玩家使用。



---



## 八、最后

2003 年前后的 FPS 黄金期里，诞生过不少敢在美术和叙事形式上胡来的作品，《XIII》无疑是其中气质相当鲜明的一部。虽说这游戏的潜行判定、存档点设计之类的难免带着千禧年初老游戏的粗糙感，但当消音手枪击倒哨兵、屏幕右上角啪地跳出三格连环画分镜的那一刻，那种独一份的漫画临场感依然没有任何一款后来者能够替代。

如果你以前因为语言门槛一直没碰过这部老作品，或者当年玩过却没能把“二十人集团”背后的阴谋来龙去脉看明白，希望这份补丁能让你舒舒服服地把这段故事从头到尾走上一遍。



---



## 鸣谢

感谢以下开发者、开源项目与社区同好为本汉化项目提供的基础与支持：

- 插件基底：感谢 TGP482 开发的 [XIII: Mongoose Fix](https://github.com/TGP482/XIII-MongooseFix)（MIT），让这款二十多年前的虚幻引擎 2 游戏得以在现代系统与宽屏显示器上体面运行。
- 高清材质：感谢社区高清材质包 [AI Upscaled Textures for XIII - Classic](https://www.moddb.com/mods/xiii-classic-ai-upscaled-textures)（v1.2.2）的制作者，为本次贴图重绘提供了清晰的高清底图。
- 开源字体（SIL Open Font License 1.1）：
- [霞鹜漫黑（LXGW Marker Gothic）](https://github.com/lxgw/LxgwMarkerGothic)：用于游戏内中文字库、载入画面与警报插图，漫画马克笔质感与原作气质非常契合。
- [霞鹜文楷 / 霞鹜文楷等宽（LXGW WenKai）](https://github.com/lxgw/LxgwWenKai)：用于各类信件、档案与手写文件贴图。
- 思[源宋体 / 思源黑体（Noto Serif SC / Noto Sans SC）](https://github.com/notofonts/noto-cjk)：用于暂停画面、请柬、报纸标题等印刷体元素。
- [缝合像素字体（Fusion Pixel Font）](https://github.com/TakWolf/fusion-pixel-font)：用于 13 像素以下的微缩标签与表格文字。
- 图形与笔画数据：感谢 [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) 提供的汉字笔画骨架数据，以及 [LaMa](https://github.com/advimman/lama) 图像修复模型在复杂纹理补底上的帮助。

具体的组件版本、哈希与许可证文本，可查阅仓库根目录下的 [LICENSING.md](https://github.com/jyh9521/XIII-Classic-CN/blob/main/LICENSING.md) 或补丁安装目录下的 `system\plugins\XIIIChinese\licenses\`。



---



## 版权与开源声明

本项目为非官方简体中文汉化补丁，与 Ubisoft 等官方权利方无任何隶属关系。项目中的工具脚本、文档及 mongoose 插件修改部分遵循 MIT 许可证开源；游戏本体及相关音画素材的版权均归各自原权利人所有。请勿将本补丁用于倒卖、付费整合包等任何商业用途。

祝各位玩得开心。
