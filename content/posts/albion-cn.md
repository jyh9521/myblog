---
title: 《阿尔比恩》简体中文汉化版
date: 2026-12-31
description: |-
  > Albion Simplified Chinese Version
  > 《阿尔比恩》简体中文汉化版
  > 基于 M-HT/SR 的 Windows 原生移植
resourceFolder: chinesetranslationpatch/albion-cn
cover: /uploads/cms/c9a7c23206fc32a782aec91a7499019cfc10b2acad1d41f6ba452445d3616138/8bbc5ec4c43b95533fa32d2bf6128a33e2dec8a62ed9a126d4ab7a398a9afb12/%E9%98%BF%E5%B0%94%E6%AF%94%E6%81%A9-%E6%B1%89%E5%8C%96%E5%8F%91%E5%B8%83%E5%9B%BE-16%E6%AF%949.jpg
tags:
  - 汉化
  - 游戏
pinned: false
gameSlug: albion
---

## 一、关于游戏

《阿尔比恩》（Albion）是德国 Blue Byte 公司开发的角色扮演游戏，1995 年先出了德语版，第二年推出了英文版。本作和后来那个网游 Albion Online 没有任何关系，搜资料的时候比较容易混淆。

故事发生在 2227 年。主角汤姆·德里斯科尔是一名飞行员，跟着 DDT 公司的巨型采矿船“多伦多号”来到一颗资源丰富的行星，探测数据说那里只有沙漠。结果他驾驶穿梭机下去一看，这里不但有森林和城市，还住着长得像猫的伊斯凯人，甚至还有会魔法的凯尔特人。

而多伦多号，已经准备开挖了。

游戏的城镇室内和野外大多是俯视视角，大城市和地牢会变成第一人称，战斗则是在格子上布阵的回合制。[HowLongToBeat](https://howlongtobeat.com/game/324) 上的主线时长是 48 小时左右，流程相当长。

GOG 上目前在售的[《Albion》](https://www.gog.com/en/game/albion)就是当年的 DOS 版套了个 DOSBox，支持英语、德语和法语，没有中文。



---



## 二、项目背景

开始之前依旧是先去找有没有现成的现代化方案。最后我选的是 [M-HT/SR](https://github.com/M-HT/SR)，这个项目把原版的 DOS 程序重新编译成了 Windows 程序，不需要 DOSBox，第一人称场景还能用更高的分辨率来画，汉化就是在此项目的基础上做的。

麻烦的地方主要有两点。

第一是字。原版画面只有 360×240，一个字只有 8 个像素高，汉字根本塞不进去。所以我给它另外加了一层文字：游戏照常在原来的位置写字，显示的时候再换成 4 倍分辨率的清晰中文。听起来挺简单，实际上文字被窗口盖住、滚动、淡出的时候都得跟着变，残影、碎字和奇怪的小黑点修了一轮又一轮……

第二是关键词。本作在和人聊天的时候，除了点击对应选项以外，还可以问对方某个关键词，很多线索就藏在里面。对方提到的关键词，会自动加进提问列表，点一下就能向其询问，也可以输入关键词来手动提问。汉化以后，现在也可以自己输入中文关键词来提问了。当然，手边有英文攻略的话，直接输入英文原词也可以，并没有丢失原有特性，比如“多伦多号”，输入 `Toronto` 也是一样的。



---



## 三、汉化内容

- 文本：剧情、对话、界面、物品、法术、怪物等，一共 5838 条，全部翻译完毕，已经对照英文逐条校对。
- 关键词：491 个，中文和英文都能用。
- 标题：主菜单的八张特写、片头和片尾里的标题，全部重画。
- 视频：片头结尾的对话框、制作人员名单石牌上的职务、结局的“剧终”。
- 按钮：角色画面里画在图片上的“退出”。
- 字体：对话和菜单用霞鹜文楷，多伦多号上的终端用像素字体，和原版一样能看出区别。

制作人员名单里的人名保留了原文。

人名、地名和物品的翻译可以参考[名词表](https://github.com/jyh9521/Albion-CN/blob/main/locales/zh-CN/glossary.tsv)，关键词的中英对照在[关键词表](https://github.com/jyh9521/Albion-CN/blob/main/locales/zh-CN/keywords.tsv)里，卡在“该问什么”的时候也可以翻一翻，不过会有剧透。



---



## 四、顺便修了一些东西

测试的时候撞上了不少会让游戏直接崩溃的问题，能修的就一起修了：

- 战斗中怪物倒下时崩溃：画面上的东西太多，图像位置用完了，原程序没有检查就直接往里写。
- 粒子太多时崩溃：几只怪同时被打倒，飞溅的粒子会自己再生出粒子，直到把位置全部占满。
- 大范围法术导致的崩溃：几百个粒子共用一张图，计数超过 255 就乱了，图还在用就被清掉。
- 反复读档后崩溃：每次读档都会漏掉一些旧记录没有清理，不退出游戏连续读几十次档以后就会出错。
- 发疯治好以后不听指挥：队员在战斗中发疯，吃药清醒以后，接下来整场战斗还是不出手。这个已经改了，但还没有在实战里碰上过，没法确认效果。

鼠标指针也换成了由系统来显示游戏里的图案，移动更跟手，也可以自由移出窗口。

我没有对游戏原本的难度和数值做出任何改动。



---



## 五、安装和运行

![安装器](/uploads/cms/cf888a9c16395ac426ddf975c61237c13e955aae0bb9249ccedb2bf88fd8e9df/8bbc5ec4c43b95533fa32d2bf6128a33e2dec8a62ed9a126d4ab7a398a9afb12/%E5%AE%89%E8%A3%85%E5%99%A8.png "安装器")

目前仅支持 GOG 版，其他版本没有经过测试。

1. 先在 GOG 安装好英文版的《Albion》。如果装的是德语或法语版，请先在 GOG Galaxy 里把语言换成英语。
2. 下载并运行 `Albion-CN-Setup-1.0.0.exe`。安装器会自动找到 GOG 的游戏目录，没找到的话点“更改”自己选，里面有 `game.gog` 的那个文件夹就是。
3. 选好汉化版要装到哪里，点“安装汉化”，一般十几秒就好。需要约 160 MB 空间。
4. 装完点“开始游戏”，以后从桌面或开始菜单里的“阿尔比恩”启动，不要再从 GOG 启动，那边还是英文原版。

安装器没有数字签名，Windows 可能会弹出蓝色的提示，点“更多信息”，再点“仍要运行”即可。

以后出了新版本，直接运行新的安装器更新就行，存档和设置都会保留。游戏文件损坏了也可以用它修复。想卸载的话，再次运行安装器，点“卸载”，存档会留在原来的文件夹里。

汉化版放在单独的文件夹里，不会改动 GOG 原来的游戏目录。

- 运行 `SR-Main.exe` 就能开始游戏，不需要 DOSBox。
- 存档在汉化版自己的 `SAVES` 文件夹里，和 GOG 原版的存档是分开的。
- 默认是 1280×960 的窗口。想改的话，用记事本打开 `Albion.cfg`，修改 `Display_ScaledWidth` 和 `Display_ScaledHeight`；想要全屏，就把 `Display_Fullscreen` 改成 `yes`。游戏画面是 4:3 的，请尽量按这个比例来填。
- 如果启动失败或者中途退出，会弹窗说明原因，同一个文件夹里还会有一份 `runlog.txt`，反馈问题的时候请带上它。



---



## 六、已知问题

我用了大约 70 小时通关了本作，不过支线是没有全部跑过，也不是每一句话都在游戏里看过，所以还是可能会有漏网之鱼。

### 1. 德林诺地牢有一个开关千万不要碰

这一条请务必看一下。

德林诺地牢的入口那一层，坐标（51，40）有一个开关，在九块石板的西北边。它和通往下一层的拉杆共用了同一个记录，先扳了它，后面插上拉杆就会提示“开关卡住了，扳不动”，再也下不了楼。

这是原版自己的问题，和汉化无关，我也没有改。测试的时候就掉进去了，还把存档给覆盖了，最后只能改存档才出来。

所以插拉杆之前，请单独留一个存档。

### 2. 传送的目的地可能不出现

后期可以用传送洞窟在各地之间移动。测试时有一次走进光里，目的地一个都没有列出来，重新读档以后就正常了。后来试了很多办法都没能重现，原因不明。遇到的话，读一次档再试试。

### 3. 连续玩太久，内存占用会越来越多

原因还没有查清，已经把游戏的内存加大了一倍。玩得久的话，建议偶尔存档，退出重开一次。

### 问题反馈

遇到漏翻、错字、文字显示不全、崩溃之类的问题，可以到 [GitHub Issues](https://github.com/jyh9521/Albion-CN/issues) 或者[哔哩哔哩](https://space.bilibili.com/10119)告诉我。

最好带上截图和 `runlog.txt`，写清楚是在哪个地方、和谁说话的时候。如果有出问题之前的存档就更好了。



---



## 七、截图

![标题](/uploads/cms/27693a25d96d0b3b7b3e3393a82266142c0e19845d8969dafff24d9648b61f25/8bbc5ec4c43b95533fa32d2bf6128a33e2dec8a62ed9a126d4ab7a398a9afb12/01-%E4%B8%AD%E6%96%87%E6%A0%87%E9%A2%98.png "标题")

![物品画面](/uploads/cms/7869608257b9054939028e6c622e6016510d3cf2c69f7cea1eb59b69a972e50c/8bbc5ec4c43b95533fa32d2bf6128a33e2dec8a62ed9a126d4ab7a398a9afb12/02-%E7%89%A9%E5%93%81%E7%94%BB%E9%9D%A2.png "物品画面")

![关键词列表](/uploads/cms/ade010f3a699dc54548d74aedfba52ac147874441d7f3414fa5e26b1cb0ae909/8bbc5ec4c43b95533fa32d2bf6128a33e2dec8a62ed9a126d4ab7a398a9afb12/03-%E5%85%B3%E9%94%AE%E8%AF%8D%E5%88%97%E8%A1%A8.png "关键词列表")

![输入中文关键词](/uploads/cms/4ee59c1a4ef117b6babd45989b0f6bbb9254bd7f21474777b8af5d18b7ec5a94/8bbc5ec4c43b95533fa32d2bf6128a33e2dec8a62ed9a126d4ab7a398a9afb12/04-%E8%BE%93%E5%85%A5%E4%B8%AD%E6%96%87%E5%85%B3%E9%94%AE%E8%AF%8D.png "输入中文关键词")

![法术列表](/uploads/cms/221626a5a115343c96c3c684a0879f46292f4dac06c0efa9862377265721facd/8bbc5ec4c43b95533fa32d2bf6128a33e2dec8a62ed9a126d4ab7a398a9afb12/05-%E6%B3%95%E6%9C%AF%E5%88%97%E8%A1%A8.png "法术列表")

![战斗布阵](/uploads/cms/dd32e6e23ae5c7ab4714a05580bc157efa3a5a9a31384668db7b904854e79f23/8bbc5ec4c43b95533fa32d2bf6128a33e2dec8a62ed9a126d4ab7a398a9afb12/06-%E6%88%98%E6%96%97%E5%B8%83%E9%98%B5.png "战斗布阵")

![剧情旁白](/uploads/cms/12ed355b2dc6b358b2c42f5f6e355055bc48b0260c06e37d1f4590497933109e/8bbc5ec4c43b95533fa32d2bf6128a33e2dec8a62ed9a126d4ab7a398a9afb12/07-%E5%89%A7%E6%83%85%E6%97%81%E7%99%BD.png "剧情旁白")

![传送目的地](/uploads/cms/fee5d7e087c5d49c02b1612e0fa2ac1f8416fe411e9af9df5b1313999d37afea/8bbc5ec4c43b95533fa32d2bf6128a33e2dec8a62ed9a126d4ab7a398a9afb12/08-%E4%BC%A0%E9%80%81%E7%9B%AE%E7%9A%84%E5%9C%B0.png "传送目的地")

![结局前的对话](/uploads/cms/5691a0bd5a5e1f8e6805c42e3b694a9ff18d5f4c4b69d7dc2bd8b5af47223742/8bbc5ec4c43b95533fa32d2bf6128a33e2dec8a62ed9a126d4ab7a398a9afb12/09-%E7%BB%93%E5%B1%80%E5%89%8D%E5%AF%B9%E8%AF%9D.png "结局前的对话")

![剧终](/uploads/cms/89974bdeb7d99c42855b33016650d85692b228c378682e278f227ce3c448cb6b/8bbc5ec4c43b95533fa32d2bf6128a33e2dec8a62ed9a126d4ab7a398a9afb12/10-%E5%89%A7%E7%BB%88.png "剧终")



---



## 八、下载地址

[GitHub](https://github.com/jyh9521/Albion-CN/releases/latest)

[Google Drive](https://drive.google.com/drive/folders/12SZcAdw0DOr6KeX0YQtBIioiIfTOsfTS?usp=sharing)

[百度网盘](https://pan.baidu.com/s/12D8C_lVfeUTBOJQV2hoPJA?pwd=blfy) 提取码：blfy

[夸克网盘](https://pan.quark.cn/s/f189d2ccdf56) 提取码：SYMv

本汉化免费发布，请先购买[正版游戏](https://www.gog.com/en/game/albion)。

源码、译文和工具都在 [GitHub 仓库](https://github.com/jyh9521/Albion-CN)里，仓库不提供游戏本体。



---



## 九、 攻略

随汉化附上一份中文 PDF 攻略，包含 11 章流程、城市和地牢地图、宝箱清单，以及法术、装备、怪物和商店资料，译名与汉化一致。

- 流程和技巧参考了 [RPG Gamers](https://rpggamers.com/walkthrough/albion-walkthrough) 收录的英文攻略（作者有 Ramon R. Brasser、Matthew Kenny 等）、[Cheatbook](https://www.cheatbook.de/wfiles/albion.htm)，以及德文的 [Kerstins Spielelösungen](https://kerstins-spieleloesungen.de/loesungen/albion.htm)（含 Blue Byte 官方提示）、[Mogelpower](https://www.mogelpower.de/cheats/loesung.php?id=17120) 和 [Albionweb](https://albionweb.miraheze.org/wiki/Spielhilfen)。
- 物品和秘籍另外参考了 [The Gamer's Journal](https://thegamersjournal.com/rpg/pc/albion/items.php) 和 [ChapterCheats](https://chaptercheats.com/cheats/pc/10582/Albion-Cheats.htm)。
- 游戏背景参考了 [Hardcore Gaming 101](https://www.hardcoregaming101.net/albion/)。

正文是综合这些资料重新写的，并非逐篇翻译。地图、宝箱位置和各项数值取自 GOG 版游戏数据，解析时参考了 [ualbion](https://github.com/csinkers/ualbion) 的格式资料。各家说法不一致的地方，书中都有标注。攻略没有逐条实机核对，如有出入，请以游戏为准，也欢迎指正。

[《阿尔比恩》完全攻略](/uploads/cms/fa5ce36ed8aa1b08e6b5ebf9c0c30d31bbe9d50bb150f915e77adc45a0b90ec0/8bbc5ec4c43b95533fa32d2bf6128a33e2dec8a62ed9a126d4ab7a398a9afb12/%E3%80%8A%E9%98%BF%E5%B0%94%E6%AF%94%E6%81%A9%E3%80%8B%E5%AE%8C%E5%85%A8%E6%94%BB%E7%95%A5.pdf "pdf-embed")



---



## 鸣谢

- Blue Byte：做出了《阿尔比恩》。
- [M-HT/SR](https://github.com/M-HT/SR)：让这个 DOS 游戏能直接在 Windows 上运行，没有它就没有这个汉化。
- [ualbion](https://github.com/csinkers/ualbion)：解析游戏文件格式时的重要参考。
- [霞鹜文楷 GB](https://github.com/lxgw/LxgwWenkaiGB)、[缝合像素字体](https://github.com/TakWolf/fusion-pixel-font)、[马善政毛笔楷书](https://github.com/google/fonts/tree/main/ofl/mashanzheng)：游戏和视频里的中文。

## 版权与开源声明

本项目为非官方简体中文汉化，与 Blue Byte、Ubisoft 等权利方无任何隶属关系。字体遵循 SIL Open Font License 1.1。工具代码采用 MIT License，译文采用 CC BY-SA 4.0，M-HT/SR 等第三方组件遵循各自的许可证。游戏本体及相关素材的版权归各自权利人所有。

请勿将本汉化用于倒卖、付费整合包等任何商业用途。

祝各位玩得开心。
