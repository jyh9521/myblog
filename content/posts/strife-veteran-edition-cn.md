---
title: 《冲突：老兵版》简体中文汉化补丁
date: 2026-12-31
description: |-
  > Strife: Veteran Edition Simplified Chinese Patch
  > 《冲突：老兵版》简体中文汉化补丁
resourceFolder: chinesetranslationpatch/strife-veteran-edition-cn
cover: /uploads/cms/cf9827ffe8aa5cdc5b752e6fe62ce0b5cd9cf29ada1560764e812cc73a8c3650/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/%E5%8F%91%E5%B8%83%E5%9B%BE-16%E6%AF%949.png
tags:
  - 汉化
  - 游戏
  - Old School
pinned: false
gameSlug: strife-veteran-edition
---

## 一、关于游戏

《冲突：魔符任务》（Strife: Quest for the Sigil）是 Rogue Entertainment 在 1996 年 5 月推出的第一人称射击游戏，用的是《毁灭战士》的引擎。

但它的特殊之处在于，并不只是一路开枪。你可以跟镇上的人对话、接任务、买装备、提升能力，融入了非常多的 RPG 要素，你做出的选择还会影响结局，在 1996 年是相当超前的玩法。

可惜生不逢时，那一年玩家都去玩《毁灭公爵 3D》和《雷神之锤》了，它没能掀起多大水花。

故事说的是一颗彗星撞上了星球，释放出一种病毒，夺走了数百万人的生命。没死的人里，有一些成了狂信徒，自称“教团”，统治了这片土地。反抗他们的组织叫“阵线”，而你会被卷进这场冲突，去寻找一件叫“魔符”的武器。

Steam 上在售的[《Strife: Veteran Edition》](https://store.steampowered.com/app/317040/)是 Night Dive Studios 在 2014 年 12 月推出的增强版，加上了高分辨率、宽屏、动态光照和手柄支持，也就是这次汉化的《冲突：老兵版》。

游戏只有英文，对话和任务又特别多，看不懂的话，很容易不知道下一步该去哪，所以就有了这个汉化。



---



## 二、项目背景

这游戏的原版源码早就丢了，老兵版是在 Chocolate Doom 的基础上做出来的，所以引擎按 GPL 开源，源码就放在游戏目录里。

这可帮了大忙，不用逆向，直接改源码重新编译就行。



---



## 三、汉化内容

- 对话：对话、选项和任务日志，一共 1029 条。
- 界面：菜单、设置说明、物品、地名、提示和路人台词，900 多条。
- 字幕：过场旁白、结局，还有黑鸟在通讯器里说的话，一共 184 段。配音保留英文，原版的通讯器语音是没有字幕的。
- 图片：招牌、横幅、门锁屏幕和弹药箱，一共 34 张，都是按原图的风格改的。
- 图片文字：菜单标题、帮助页、状态弹窗，改成了中文点阵字，颜色取自原图。
- 标志：标题画面和主菜单的标志，重绘成了《冲突：老兵版》。

制作公司的标志、版权信息、制作人员名单和按键名称保留了原文。

顺手还修了两个小毛病：

- 没接手柄的时候，进入“高级选项”，光标会自己乱动。
- 有一条任务日志，原版的数据少了个结束符，后面偶尔会带上一串乱码。

人名和术语的翻译可以参考[名词表](https://github.com/jyh9521/Strife-Veteran-Edition-CN/blob/main/docs/GLOSSARY.md)。



---



## 四、安装和卸载

### 适用版本

目前只支持 Steam 版（buildid 7919178），GOG 版没有测试过。程序对不上的话，安装器会直接提示，不会乱改。

### 安装步骤

![安装器](/uploads/cms/951ed2b47178516dfcf650340ddef70364d9cd8bfe98db69696fadccabdd1cfa/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/2-%E5%B7%B2%E5%AE%89%E8%A3%85.png "安装器")

1. 退出游戏，运行 `Strife-Veteran-Edition-CN-v1.0.0.exe`。
2. 安装器会自己寻找游戏目录，如果没找到或者找错了，可以点「更改目录」手动选择。
3. 点「安装汉化」，如果弹出管理员权限，请允许。
4. 装完点「开始游戏」，或者从 Steam 启动都可以。

安装器就一个文件，支持 Windows 10 和 11，不需要另外装任何运行库。

以后有新版本，直接运行新的安装器更新就行，不用先卸载。

### 卸载汉化

安装的时候会备份原版程序，想恢复英文的话，再运行一次安装器，点「还原原版」即可。

如果只是想临时看看英文，不用卸载，在 Steam 的启动选项里加上 `-english` 就行。

### 几个可能遇到的问题

- 安装器没有签名，可能会被 Windows 或者杀毒软件拦截。Windows 弹出提示时，点「更多信息」→「仍要运行」即可。如果有疑虑，可以去 GitHub 审阅源码以后自己构建。
- 提示游戏程序不是支持的版本，先去 Steam 验证一下游戏文件的完整性，再重新安装。
- Steam 验证完整性或者更新游戏以后，可能会变回英文，再装一次就好。
- 不要删除游戏目录里的 `strife-ve-original.exe`，还原的时候要靠它。不过真删了也不要紧，Steam 验证一下就回来了。



---



## 五、已知问题

### 1. 招牌要打开“高画质”才是中文

招牌的中文只在“高画质”下生效，这个选项默认就是打开的。如果换成了原版的软件渲染，招牌还是英文，因为它只能按原来的尺寸显示贴图，真的写不下。

其他文字不受影响，两种画质下都是中文。

### 2. 无线电字幕可能有出入

黑鸟在通讯器里说的话没有官方文本，字幕是听写之后翻译的，个别句子可能听错。

### 问题反馈

遇到漏翻、错字、缺字、显示不正常之类的问题，可以到 [GitHub Issues](https://github.com/jyh9521/Strife-Veteran-Edition-CN/issues) 或者[哔哩哔哩](https://space.bilibili.com/10119)告诉我。

最好带上截图，写清楚是在哪个场景、和谁说话。无线电字幕有错的话，能告诉我你听到的是什么就更好了。



---



## 六、截图

![标题画面](/uploads/cms/bad8ad28cdc5c5b4a11693532985940681de9aeba2905fe4d5ca880d0a6e1f16/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/01-%E6%A0%87%E9%A2%98%E7%94%BB%E9%9D%A2.png "标题画面")

![主菜单](/uploads/cms/e7d156217137db728d892133d7b860e3c99463cf09f4c1949f9cba823882d848/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/02-%E4%B8%BB%E8%8F%9C%E5%8D%95.png "主菜单")

![开场动画字幕](/uploads/cms/4963cb11e9227daea3566f359adfd532fef7e58c58aec5e6463d3524ed6cf1c7/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/%E5%BC%80%E5%9C%BA%E5%8A%A8%E7%94%BB%E5%AD%97%E5%B9%95.png "开场动画字幕")

![和罗恩对话](/uploads/cms/dfe952918b8a1b1fa243b7fe566838fb52089909f7492b4539ed66dd4c5d300b/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/%E5%92%8C%E7%BD%97%E6%81%A9%E5%AF%B9%E8%AF%9D.png "和罗恩对话")

![对话对比](/uploads/cms/aa626ffa2f03fa59ce69ea41dd2354c85468225ed5a08a1ed322aea72b43a05e/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/%E5%AF%B9%E8%AF%9D%E5%AF%B9%E6%AF%94.png "对话对比")

![任务日志](/uploads/cms/740b7fb8b0a887ec314ea1117154fc951ed10004be7fe7ddf5870c09792c9775/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/%E4%BB%BB%E5%8A%A1%E6%97%A5%E5%BF%97.png "任务日志")

![武器和状态](/uploads/cms/6fd639713a206004432a50b011e0885d2b5b2bc96723d6a581df53d0239f76e0/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/%E6%AD%A6%E5%99%A8%E5%92%8C%E7%8A%B6%E6%80%81.png "武器和状态")

![地图](/uploads/cms/723779b1b3d63b3869b6164d7d1b2138c3a292b23af0a542000ebccdaa8fe82a/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/%E5%9C%B0%E5%9B%BE.png "地图")

![黑鸟无线电字幕](/uploads/cms/8e1155eebdddc662c6474ec86c266c7476f104def60844150a8c7024cd2bb19f/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/%E9%BB%91%E9%B8%9F%E6%97%A0%E7%BA%BF%E7%94%B5%E5%AD%97%E5%B9%95.png "黑鸟无线电字幕")

![医院招牌对比](/uploads/cms/b5d3777d2d36c2c18cf52626d16a80da3432e237fbaf3b57c6cb2e33c138dbf1/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/%E5%8C%BB%E9%99%A2%E6%8B%9B%E7%89%8C%E5%AF%B9%E6%AF%94.png "医院招牌对比")

![门锁对比](/uploads/cms/5ed5b7151d39b37ce3c14fdb03f99f0009682ee3f62f95d02c899cba8498306c/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/%E9%97%A8%E9%94%81%E5%AF%B9%E6%AF%94.png "门锁对比")

![弹药箱对比](/uploads/cms/43b004d0cd956ca4c1fdd2e9fd7436b63d1208ffec46a8add3282271e0c7bcda/314216afeb960a293ab95e0fbe6f890c60a51a9f57c406b1e2f87f338080d035/%E5%BC%B9%E8%8D%AF%E7%AE%B1%E5%AF%B9%E6%AF%94.png "弹药箱对比")



---



## 七、下载地址

[GitHub](https://github.com/jyh9521/Strife-Veteran-Edition-CN/releases)

[Google Drive](https://drive.google.com/drive/folders/1CVkrt__mycOfdlrX4cSbnFEEaA6Rmtol?usp=sharing)

[百度网盘](https://pan.baidu.com/s/1QLofS474R6vNsnYfvJr2_Q?pwd=blfy) 提取码：blfy

[夸克网盘](https://pan.quark.cn/s/d2f0bd357b07) 提取码：QeAD

本汉化补丁免费发布，不包含游戏本体，请先购买[正版游戏](https://store.steampowered.com/app/317040/)。



---



## 鸣谢

- Rogue Entertainment 和 Night Dive Studios：一个做出了这款游戏，一个让它在现代系统上重新活了过来。
- [Chocolate Doom](https://www.chocolate-doom.org/)：老兵版的引擎就是在它的基础上做的。
- [思源黑体](https://github.com/google/fonts/tree/main/ofl/notosanssc)、[思源宋体](https://github.com/google/fonts/tree/main/ofl/notoserifsc)：游戏和图片里的中文。



---



## 版权与开源声明

本项目为非官方简体中文汉化补丁，与游戏的开发商和发行商无任何隶属关系。引擎改动采用 GPL v2，工具代码采用 MIT 许可证，译文采用 CC BY-SA 4.0，字体遵循 SIL Open Font License 1.1。游戏本体及相关素材的版权归各自权利人所有。

请勿将本补丁用于倒卖、付费整合包等任何商业用途。

祝各位玩得开心。
