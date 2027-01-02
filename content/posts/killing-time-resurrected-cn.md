---
title: 《杀戮时刻：重生》简体中文汉化补丁
date: 2027-01-02
description: |-
  > Killing Time: Resurrected Simplified Chinese Patch
  > 《杀戮时刻：重生》简体中文汉化补丁
resourceFolder: chinesetranslationpatch/killing-time-resurrected-cn
cover: /uploads/cms/6d268d7c04ca004289af0f2a626b0996be415d6b48f6a38d21eb2b2004aa9eb8/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E6%9D%80%E6%88%AE%E6%97%B6%E5%88%BB-%E6%B1%89%E5%8C%96%E5%8F%91%E5%B8%83%E5%9B%BE-16%E6%AF%949.jpg
tags:
  - 汉化
  - 游戏
  - Old School
pinned: false
gameSlug: killing-time-resurrected
---

## 一、关于游戏

《杀戮时刻》（Killing Time）是 1995 年登陆 3DO 的第一人称射击游戏，第二年推出了 PC 版，两个版本的地图和怪物都不一样。

Steam 上在售的[《Killing Time: Resurrected》](https://store.steampowered.com/app/1733170/)是 Nightdive Studios 在 2024 年 10 月推出的重制版，支持 4K 和高帧率，还把 3DO 版和 PC 版的敌人、武器放到了一起。

故事发生在美国缅因州外海的马蒂尼克斯岛。岛上的康威庄园曾经夜夜笙歌，女继承人苔丝·康威痴迷于神秘学，盯上了一座据说能赐人永生的古埃及水钟。1932 年的夏至之夜，她和她的上流朋友们一起失踪了。

几十年后，你追查水钟的线索来到岛上，等着你的除了当年的真相，还有拿着枪的猎鸭人、小丑、厨师和女仆。

它最特别的地方，是用真人演员来讲故事。在庄园里走着走着，幽灵影像就会直接出现在眼前，把当年的事情一段一段演给你看。对白很多，看不懂英文的话，大半剧情就错过了。

重制版支持英语、法语、德语、意大利语和西班牙语，没有官方中文。



---



## 二、项目背景

重制版本身就是现代化过的，所以这次同样不用去找补丁当基底，直接在 Steam 版上做就行。

一开始想把简体中文做成一个额外的语言，不过那样就得动主程序，所以最后还是覆盖了英文的位置。

游戏自带 `mods` 文件夹，但是从那里加载东西会停用成就，所以汉化没有走 `mods`，而是直接写进游戏的资源包。原来的内容都还留在里面，还原的时候可以一个字节不差地变回去。

中间遇到两个坑：

第一个是字幕。影片字幕用的是一款单独的字体，缺字的时候连方框都不显示，画面上什么也没有，看起来就像字幕没有加载一样。

第二个是收藏室。汉化做到一半，一点进收藏室游戏就卡死。查到最后发现是游戏用的界面库有个换行的毛病，栏宽放不下一个汉字的时候，就会在原地一直转圈。所以现在收藏室里的长说明都是提前排好行再放进去的。



---



## 三、汉化内容

- 文本：菜单、设置、提示、物品、成就和收藏室说明，一共 773 条。
- 影片字幕：605 条，包括 3DO 版战役。
- 收藏室文档：“幽灵剧本”和“阁楼设计”两份开发文档，全文都翻译了。“幽灵剧本”里还留着不少标着“已删除”的场景，通关以后可以去翻一翻。
- 制作人员名单：职务已翻译，人名保留原文。
- 图片：标题、圣器标签、地图标题、请柬、人物画像名牌、墓碑、木箱标签、粮袋和弹药盒，都是擦掉英文、补好底图以后按原来的风格重画的。

没有处理的部分：

- 语音保持英文。
- 墓碑上的名字。这些都是制作人员的名字，和名单一样保留原文，只把“R.I.P.”改成了“安息”。
- 收藏室里的历史图片和扫描件，作为资料保留，标题和说明已经翻译。
- 原本就看不出内容的涂鸦和碎片。

人名和术语的翻译可以参考[名词表](https://github.com/jyh9521/Killing-Time-Resurrected-CN/blob/main/docs/GLOSSARY.md)。



---



## 四、安装和卸载

### 适用版本

目前仅支持 Steam 版，buildid 22631002，没有测试过其他版本。需要 64 位的 Windows 10 或者更新的系统。

安装器会自己核对版本，对不上的话什么都不会改。

### 安装步骤

1. 退出游戏。
2. 运行 `KillingTimeCN-Setup-1.0.0.exe`，确认显示“找到游戏了，可以安装”。
3. 点「安装汉化」。
4. 从 Steam 启动游戏，在语言菜单里选择 **English**，显示的就是中文。

![安装器](/uploads/cms/a43cf4702b83b63f845295a203b02af4a9e4bbc8c58f1f6ae3aa59d98a14b4af/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E5%AE%89%E8%A3%85%E5%99%A8.png "安装器")

安装器只有一个 exe，大约 10 MB，不需要另外装任何运行库。它会自己寻找 Steam 里的游戏，如果没找到，可以点「更改」手动选。安装的时候请留出大约 300 MB 的空间。

### 卸载汉化

再运行一次安装器，点「恢复原版」即可。

**游戏更新之前，请先恢复原版。**

### 几个可能遇到的问题

- 安装器没有数字签名，Windows 可能会弹出“已保护你的电脑”，点“更多信息”以后可以继续运行。如果有疑虑，可以去 GitHub 审阅源码以后自己构建。
- 用 Steam 验证过文件完整性以后，游戏会变回英文，再运行一次安装器就行。
- 如果安装器提示版本不符，说明游戏版本变了，需要等汉化更新。



---



## 五、已知问题

### 切换到其他语言，墙上还是中文

墙面和物品的贴图是所有语言共用的，所以切到法语之类的语言以后，菜单和字幕会变回去，但是画像名牌、墓碑和木箱上的文字仍然是中文。

### 问题反馈

遇到漏翻、错字、文字显示不全、装不上之类的问题，可以到 [GitHub Issues](https://github.com/jyh9521/Killing-Time-Resurrected-CN/issues) 或者[哔哩哔哩](https://space.bilibili.com/10119)告诉我。

最好带上截图，写清楚是在哪个地方或者哪个菜单里。



---



## 六、截图

![标题画面](/uploads/cms/b7b84a32e3674f97dce72cc8a2978d73768d0918ed238517c09b978eb2e90af6/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E6%A0%87%E9%A2%98%E7%94%BB%E9%9D%A2.jpg "标题画面")

![主菜单](/uploads/cms/7b385bf8560b8eb467555c9822efd52e0ff196db3f7df167f3363336381cb7a9/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E4%B8%BB%E8%8F%9C%E5%8D%95.jpg "主菜单")

![增强功能](/uploads/cms/973155667b68c3c50a1c1690c294bb8ca7e82a1ce7489b7a91cd858b4311e846/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E5%A2%9E%E5%BC%BA%E5%8A%9F%E8%83%BD.jpg "增强功能")

![片头影片](/uploads/cms/94f33e6dfb8c5601d19c15b1115443e2013051fdf05b2519e9a54c09455d6561/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E7%89%87%E5%A4%B4%E5%BD%B1%E7%89%87%E5%AD%97%E5%B9%95.jpg "片头影片")

![幽灵影像1](/uploads/cms/d397f2b005cfbd9c505dec35864a412ea1b6000a9ade2cad4ccfaa047af186ca/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E5%B9%BD%E7%81%B5%E5%BD%B1%E5%83%8F%E5%AD%97%E5%B9%951.jpg "幽灵影像1")

![幽灵影像2](/uploads/cms/934fb671a6e9d49fdcccc278d77f159508be285aadfeda88e7e4bddc3e16f3d2/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E5%B9%BD%E7%81%B5%E5%BD%B1%E5%83%8F%E5%AD%97%E5%B9%952.jpg "幽灵影像2")

![人物画像1](/uploads/cms/4f492ba60d616f66e459e8209ea0451ffe4ad5e5036a16e60231097bc177a93b/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E4%BA%BA%E7%89%A9%E7%94%BB%E5%83%8F1.jpg "人物画像1")

![人物画像2](/uploads/cms/409c413c7ab565738a886f1d978878818143f3099bfca779205afa062b9d546d/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E4%BA%BA%E7%89%A9%E7%94%BB%E5%83%8F2.jpg "人物画像2")

![圣器1](/uploads/cms/0ef6b5d8c72161e7f0e40bd2341b3ec270b434f3aa0f26052a9eca4ba48afb85/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E5%9C%A3%E5%99%A8%E6%A0%87%E7%AD%BE1.jpg "圣器1")

![圣器2](/uploads/cms/b9f265279f4692a6c8a811e1275814b88446801b0647c4509bf3cc12889cfb3d/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E5%9C%A3%E5%99%A8%E6%A0%87%E7%AD%BE2.jpg "圣器2")

![墓碑](/uploads/cms/7dc2ff42667db7a365e2c87dba02d161eef5d3ff9e723a6558a2dc9f1c1188e3/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E5%A2%93%E7%A2%91.jpg "墓碑")

![收藏室](/uploads/cms/51f60da4e04cf7502db0a174435ea35748cec85b37134b75836884c3a8fc95f5/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E6%94%B6%E8%97%8F%E5%AE%A4.jpg "收藏室")

![幽灵剧本](/uploads/cms/e664c5094244bf0d098be399af7e1300a4afa1ccb7ed46287692e44c7629d8df/ae33d7f22bc74a1aae496ff85ea2d5cd021f7b2dc4ad7cfdd1b10c1119770391/%E5%B9%BD%E7%81%B5%E5%89%A7%E6%9C%AC.jpg "幽灵剧本")



---



## 七、下载地址

[GitHub](https://github.com/jyh9521/Killing-Time-Resurrected-CN/releases/tag/1.0.0)

[Google Drive](https://drive.google.com/drive/folders/1bs_d_m3YdRd2ZVowg0Ib8XLdZ1npV77B?usp=sharing)

[百度网盘](https://pan.baidu.com/s/1lwNMrnIh3BVBxTU6MIHncA?pwd=blfy) 提取码：blfy

[夸克网盘](https://pan.quark.cn/s/eb43855e22d7) 提取码：X85M

本汉化补丁免费发布，不包含游戏本体，请先购买[正版游戏](https://store.steampowered.com/app/1733170/)。

源码、译文和技术文档都在 [GitHub 仓库](https://github.com/jyh9521/Killing-Time-Resurrected-CN)里。



---



## 鸣谢

- 3DO 和 Nightdive Studios：前者做出了《杀戮时刻》，后者让它在今天的电脑上还能好好玩。
- [霞鹜漫黑](https://github.com/lxgw/LxgwMarkerGothic)、[思源宋体](https://github.com/notofonts/noto-cjk)、[思源黑体](https://github.com/notofonts/noto-cjk)、[马善政毛笔楷书](https://github.com/google/fonts/tree/main/ofl/mashanzheng)、[站酷庆科黄油体](https://github.com/google/fonts/tree/main/ofl/zcoolqingkehuangyou)、[缝合像素字体](https://github.com/TakWolf/fusion-pixel-font)：游戏和图片里的中文。

## 版权与开源声明

本项目为非官方简体中文汉化补丁，与 Nightdive Studios 等权利方无任何隶属关系。工具代码采用 MIT 许可证，译文采用 CC BY-SA 4.0，字体遵循 SIL Open Font License 1.1。游戏本体及相关素材的版权归各自权利人所有。

请勿将本补丁用于倒卖、付费整合包等任何商业用途。

祝各位玩得开心。
