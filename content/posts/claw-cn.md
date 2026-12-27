---
title: 《猫爪船长》（虎胆神猫 / 虎克船长）简体中文汉化版
date: 2026-12-27
description: |-
  > Captain Claw Simplified Chinese Version
  > 《猫爪船长》简体中文汉化版
  > 基于 CrazyHook v1.4.5.4 整合版
resourceFolder: chinesetranslationpatch/claw-cn
cover: /uploads/cms/3dd74df7dcefd53ffd03554e0e5082b2c560840cceca1c13a1211fa86012fa64/e90b55e6a396a8e87203b41be23ec621c50be855fe4025764271cd8278c549a7/%E5%B0%81%E9%9D%A2%E5%9B%BE.png
tags:
  - 汉化
  - 游戏
pinned: false
gameSlug: claw
---

## 一、关于游戏

《猫爪船长》（Captain Claw）是 Monolith Productions 在 1997 年推出的横版动作游戏，就是后来做《无人永生》的那个 Monolith。

主角是一只当海盗的猫，纳撒尼尔·J·猫爪船长。他被抓进拉罗卡监狱，在牢房里意外发现了一张地图的残片，于是一路越狱、闯关，去找传说中的九命护符。游戏一共 14 关，手感偏硬核，跳台子跳到怀疑人生是常有的事。

游戏虽然很老了，但是国外的玩家社区却一直没散，一直到现在都还在更新增强补丁、做自制关卡。可惜整合版只有英文，所以我就动手做了汉化。

这次发布的是整合好的中文版，游戏、插件和汉化都已经装好，解压即玩。



---



## 二、整合包里有什么

- Claw v1.4.5.4 “CrazyHook”：玩家社区做的增强版，自带 cnc-ddraw，能在 Windows 10 和 Windows 11 上正常运行。
- 自制关卡合集：一共 600 多关，原版 14 关打完了还有得玩。
- 高清过场影片：可以直接在游戏里播放。
- Widescreen：宽屏画面，默认 16:9，也支持 16:10、21:9 和 32:9。
- Quick Saves：随时快速存档和读档，对手残党非常友好。
- CAFTA Addon 1.0.0：小地图、大地图、敌人血条、首领血条和镜头改进等。
- 简体中文汉化 1.0.0。

原版文件都来自 [The Claw Recluse](https://captainclaw.net/en/downloads.html)，这是《猫爪船长》最大的爱好者网站。



---



## 三、项目背景

原版用的是单字节的文字函数，根本不认识汉字。好在 CrazyHook 本身支持插件，所以汉化也做成了一个插件：游戏要画英文的时候把它拦下来，查到译文就换成中文来画，游戏的主程序不用改。

比文字麻烦的是图片。这个游戏的标题、菜单、载入画面、藏宝图，甚至关卡里的招牌和通缉海报，上面的字全是画上去的，而且每张图还有好几种宽屏比例。这些只能先把原来的字抹掉，补好背景，再照着原来的字形、颜色和光影把中文画上去，加起来一共 515 张。

另外，原版的过场影片和关卡里的语音都没有字幕。猫爪船长一路上话很多，敌人也爱碎碎念，听不懂就少了很多乐趣，所以这次把字幕也补上了。关卡里的字幕会显示在说话的角色头顶，跟着角色一起移动。

顺便还处理了一个老问题：Windows 的屏幕缩放比例大于 100% 时，操作设置、玩家资料这些对话框会被放大到超出画面，英文版也一样。汉化版里改成了固定按 100% 的大小来画。



---



## 四、汉化内容

- 界面文字：菜单、对话框、游戏提示和制作人员名单，全部翻译。
- 插件：Widescreen、Quick Saves 和 CAFTA Addon 的菜单、大地图、提示和报错窗口，也都是中文。
- 过场字幕：9 段过场影片，一共 162 句。
- 语音字幕：关卡内的语音，一共 261 句。
- 图片文字：515 张，包括标题、菜单、载入图、藏宝图、帮助页、首领横幅、招牌和海报。

没有处理的部分：

- 语音保持英文。
- 自制关卡只翻译了屏幕提示，关卡名、作者名和作者自己画的图片保留原文。
- 过场影片画面里的英文标题没有改。



---



## 五、怎么玩

### 运行步骤

1. 把压缩包完整解压到一个普通文件夹，不要在压缩软件里直接运行。建议用英文路径，不要放在 Program Files 里。
2. 运行 `CLAW.exe`。
3. 想玩自制关卡的话，从“单人游戏”里的“载入自制关卡”进入。

### 被 Windows Defender 拦截怎么办

`CLAW.exe` 可能会被 Windows Defender 当成恶意软件拦截，甚至直接删掉。原因是 CrazyHook 会在游戏运行时往内存里注入代码，这种做法很容易触发杀毒软件，原版发布站也有[专门的说明](https://captainclaw.net/en/support.html#malwarereports)（英文）。

遇到这种情况，请自行把游戏文件夹加入白名单：

1. 打开“Windows 安全中心”，进入“病毒和威胁防护”。
2. 在“病毒和威胁防护”设置下点“管理设置”，再到“排除项”里点“添加或删除排除项”。
3. 点“添加排除项”，选“文件夹”，选中游戏所在的文件夹。
4. 如果 `CLAW.exe` 已经被删掉了，重新解压一次。

只需要排除这一个文件夹，不用关闭 Defender。

加不加白名单由你自己决定，信不过的话，就别玩了。

### 默认按键

| 按键 | 功能 |
| --- | --- |
| 方向键 | 移动、攀爬、蹲下 |
| 空格 | 跳跃 |
| Ctrl | 近身攻击 |
| Alt | 远程攻击（手枪、魔法、炸药） |
| Shift | 切换远程武器 |
| Z | 拾起、投掷 |
| F1 | 帮助 |
| F2 / F3 | 快速存档 / 快速读档 |
| Tab | 大地图 |
| Alt + F1 | CAFTA 设置菜单，进入关卡后使用 |
| Esc | 跳过过场影片 |

Alt 同时也是远程攻击键，所以按 Alt + F1 的时候可能会顺手开一枪。介意的话，可以在 CAFTA 设置菜单的“按键”页里，把“自定义菜单”换成别的键。

### 几个常用设置

- 血条和镜头改进：默认是关闭的，需要的话在 CAFTA 设置菜单里打开。
- 宽屏比例：显示器不是 16:9 的话，用记事本打开 `Plugins\widescreen.lua`，把第一行的 `"16:9"` 改成 `"16:10"`、`"21:9"`、`"32:9"` 或者 `"4:3"`。
- 窗口和画面滤镜：运行 `cnc-ddraw config.exe` 调整。
- 关闭字幕：用记事本打开 `Plugins\ClawCN\clawcn.ini`，把 `movie`（过场）或 `voice`（关卡内语音）改成 0。



---



## 六、已知问题

- 有几句台词实在听不清，只能按最可能的内容翻译。
- 玩家名请先用英文，中文输入还没有测试过。
- CAFTA 的小地图和血条颜色有时会变成黑白，这是插件本身的问题，和汉化无关。
- CAFTA 的难度选择还没有做完，选了也不起作用。



---



## 七、问题反馈

游戏流程比较长，后面的关卡还没有完整跑过一遍。如果遇到漏翻、错字、文字超出边框、字幕位置不对之类的问题，可以到 [GitHub Issues](https://github.com/jyh9521/CLAW-CN/issues) 或者[哔哩哔哩](https://space.bilibili.com/10119)告诉我。

最好带上截图，写清楚是在哪一关或者哪个菜单里。



---



## 八、游戏截图

![标题画面](/uploads/cms/32763f8a0514bae85c8fcc43349486057315cf115e722dd24890be4844c1c908/e90b55e6a396a8e87203b41be23ec621c50be855fe4025764271cd8278c549a7/%E6%A0%87%E9%A2%98%E7%94%BB%E9%9D%A2.png "标题画面")

![主菜单](/uploads/cms/8f9cbf5e14cf5e7d8be756e8259a8955606394732053d966830ef4f78f88cbba/e90b55e6a396a8e87203b41be23ec621c50be855fe4025764271cd8278c549a7/%E4%B8%BB%E8%8F%9C%E5%8D%95.png "主菜单")

![开场动画，猫爪船长下令开炮](/uploads/cms/4a4ae3fb63b7aa2c9c0a0f24de81e5daf4ce4bf4b2bb356208858943b414e4ec/e90b55e6a396a8e87203b41be23ec621c50be855fe4025764271cd8278c549a7/%E8%BF%87%E5%9C%BA%E5%AD%97%E5%B9%95.png "过场字幕")

![第1关拉罗卡，越狱开始](/uploads/cms/65b53f0681fa4b529da05687a35a17dbe73e1504ea5644740f7782c5ae698549/e90b55e6a396a8e87203b41be23ec621c50be855fe4025764271cd8278c549a7/%E7%AC%AC1%E5%85%B3%E6%8B%89%E7%BD%97%E5%8D%A1.png "第1关拉罗卡")

![第4关幽暗森林，对决凯瑟琳](/uploads/cms/4f91b52dea0a1e3859111cd6c1dedc7dc3af4714a41fccee38dc5e80ce82c200/e90b55e6a396a8e87203b41be23ec621c50be855fe4025764271cd8278c549a7/%E7%AC%AC4%E5%85%B3%E5%B9%BD%E6%9A%97%E6%A3%AE%E6%9E%97.png "第4关幽暗森林")

![第6关狼港，街头遇上卫兵](/uploads/cms/5488652a3177100d05f48041c77245e148ee622ad75b3e18939eca0840f14577/e90b55e6a396a8e87203b41be23ec621c50be855fe4025764271cd8278c549a7/%E7%AC%AC6%E5%85%B3%E7%8B%BC%E6%B8%AF.png "第6关狼港")

![第8关造船厂，加布里埃尔登场](/uploads/cms/e0ae81c15d73d6f5a35901d216389e96947a404883139a1f0d432c2b2c62a1eb/e90b55e6a396a8e87203b41be23ec621c50be855fe4025764271cd8278c549a7/%E7%AC%AC8%E5%85%B3%E9%80%A0%E8%88%B9%E5%8E%82.png "第8关造船厂")

![逐渐拼合的藏宝图](/uploads/cms/eb3b0054ba7358c6836d513a54abdd29f2d77c0dcd1f51e3b21f169038ae37cb/e90b55e6a396a8e87203b41be23ec621c50be855fe4025764271cd8278c549a7/%E8%97%8F%E5%AE%9D%E5%9B%BE.png "藏宝图")

![增强补丁菜单（Alt\+F1）](/uploads/cms/8d3dfbc60c5b1a3f1e4a7f5ad1264251a3fac7a14c6a32dcd57287741e5b1b50/e90b55e6a396a8e87203b41be23ec621c50be855fe4025764271cd8278c549a7/%E5%A2%9E%E5%BC%BA%E8%8F%9C%E5%8D%95.png "增强菜单")



---



## 九、下载地址

- [Google Drive](https://drive.google.com/drive/folders/1c6bP3kTzMeBBy1hrPOmQLNuRVou0dZkI?usp=sharing) 解压密码：blfy
- [百度网盘](https://pan.baidu.com/s/10UgJA3vBE4Pup97Rn4vtSw?pwd=blfy) 提取码：blfy
- [夸克网盘](https://pan.quark.cn/s/9666df7b5321) 提取码：jV4N

汉化的源码、译文和工具都在 [GitHub 仓库](https://github.com/jyh9521/CLAW-CN)里，仓库不提供游戏本体。



---



## 鸣谢

- Monolith Productions：创作了《猫爪船长》。
- CrazyHook：Zax37、cubuspl42、TSxD。
- [cnc-ddraw](https://github.com/FunkyFr3sh/cnc-ddraw)：FunkyFr3sh。
- Widescreen：TSxD 制作，Emoon 扩展了 21:9 和 32:9。
- Quick Saves：TSxD。
- CAFTA Addon：MaximTGMX。
- [The Claw Recluse](https://captainclaw.net/en/index.html)：收集并发布整合版，还整理了游戏里的台词，核对字幕时帮了大忙。
- 所有自制关卡的作者。

## 版权与开源声明

本项目为非官方简体中文汉化，与 Monolith Productions 及其他权利方无任何隶属关系。汉化代码采用 MIT 许可，译文采用 CC BY-SA 4.0 许可，汉化使用的字体采用 SIL OFL 1.1 许可，许可证在 `Plugins\ClawCN\licenses.txt` 里。游戏本体、插件、自制关卡及相关音画素材的权利均归各自的权利人所有。

本汉化免费发布，请勿用于倒卖、付费整合包等任何商业用途。

祝各位玩得开心。
