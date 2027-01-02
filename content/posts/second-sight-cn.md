---
title: 《第二视界》（重见光明）简体中文汉化补丁
date: 2026-12-31
description: |-
  > Second Sight Simplified Chinese Patch
  > 《第二视界》（重见光明）简体中文汉化补丁
resourceFolder: chinesetranslationpatch/second-sight-cn
cover: /uploads/cms/690b6f48687a68e6a664fd07895fe960d6207048c1b0197abad32388cee973df/551d437508106e842eca0f0613cf6f98c827a326425e1a896adfc0e55143d44e/%E7%AC%AC%E4%BA%8C%E8%A7%86%E7%95%8C-%E6%B1%89%E5%8C%96%E5%8F%91%E5%B8%83%E5%9B%BE-16%E6%AF%949.jpg
tags:
  - 汉化
  - 游戏
pinned: false
gameSlug: second-sight
---

## 一、关于游戏

《第二视界》（Second Sight），国内也有人叫它《重见光明》，是英国 Free Radical Design 开发的第三人称动作潜行游戏，他们也是《时空分裂者》的制作组。本作与2004 年先出了主机版，第二年推出了 PC 版。

你在一间隔离病房里醒来，浑身是伤，什么都不记得，唯一清楚的是，自己突然有了超能力。

随着你一路往外逃，记忆也一点点恢复。六个月前，你是研究员约翰·瓦蒂克，跟着一支特种小队去了西伯利亚。在那里到底发生了什么，就留给大家自己去玩了。

超能力是这游戏的重头戏：可以用念力隔空搬东西，可以给自己疗伤，可以让敌人对你视而不见，还可以灵魂出窍去附身别人。当然，直接掏枪硬闯也行。

这游戏 2012 年从各个商店下架，直到 2021 年才重新上架。现在 [GOG](https://www.gog.com/en/game/second_sight) 和 [Steam](https://store.steampowered.com/app/11550/) 都能买到，支持英语、法语、德语、意大利语和西班牙语，没有官方中文。



---



## 二、项目背景

老规矩，动手之前先去找现代化补丁。

这次找到了两个：ThirteenAG 的 [FusionFix](https://fusionfix.io/games/secondsight/)，解决分辨率、宽屏和窗口模式的问题；还有 Tobsick 的 [ReMade](https://www.nexusmods.com/secondsight/mods/2) 高清材质包，把游戏里的贴图基本都换成了高清的。所以汉化就是配合这两个模组来做的。

中文显示的毛病还是老游戏那一套：文本按单字节处理，根本不认识汉字。程序里倒是留着日文字库的名字，可是翻遍了游戏的资源包，字库文件一个都没有，只能自己做一套中文字库进去。

译文也有挺难搞的地方，比如有两个人闲得无聊，玩猜词游戏，谜底是 E 开头的东西。一个人从电梯（Elevator）猜到出口（Exit），又猜到灭火器（Extinguisher），中文里这几个词哪有什么共同点，因为猪脑过载了，最后只好中英文一起写上。猜到“能量场，Energy field”的时候，对方还要回一句：那该算“EF”，不止一个“E”。



---



## 三、汉化内容

- 文本：菜单、字幕、任务目标、人物资料、邮件和病历，一共 6406 条，已经全部翻译，并对照英文通读校对过。
- 新增字幕：原版里有些对话和主角的自言自语是没有字幕的，这次也都尽量补上了。
- 图片：标牌、海报、路牌、证件、文件袋、电脑屏幕和“游戏结束”画面，一共 326 张，都是擦掉英文、补好底图以后按原来的风格重画的。
- 字体：游戏里的中文用的是思源黑体，字体和字幕都按 4K 重新调过，大屏幕上也能看清楚。

没有处理的部分：

- 语音保持英文。
- 游戏标题的标志保留英文原图。封面上的中文标志是专门给发布图画的，游戏里看不到。
- 真实的品牌、公司标志、车牌号和各种编号。
- 原图上就已经看不清的小字和手写内容。

人名和术语的翻译可以参考[名词表](https://github.com/jyh9521/Second-Sight-CN/blob/main/locales/zh-CN/glossary.json)，一共 156 条。



---



## 四、顺便修了一些东西

- 4K 窗口发虚：游戏会按比屏幕小一圈的尺寸渲染，再拉伸到整个窗口，现在按原生分辨率显示。
- 文字太小：过场字幕、关卡名、暂停菜单、操作提示和拾取提示原来是按固定像素画的，分辨率越高就越小，现在会跟着画面一起放大。
- 雪地里看不清字幕：白色字幕遇上白色雪地，基本等于没有，现在加粗了黑色描边。

另外还做了一个小小的作弊菜单，进游戏后按 F1 打开，可以勾选无限生命、无限超能力和隐身。默认全部关闭，退出游戏后也会自动清空，不想用的话不去管它就行。



---



## 五、安装和卸载

### 适用版本

目前只支持 GOG 的英文版，Steam 版和其他版本都没有测试过。

17 个关卡均已在 4K 分辨率下测试，没有遇到崩溃。如果遇到问题，欢迎反馈。

### 安装汉化

下载 `Second-Sight-CN-1.0.0.zip`，这是汉化主包，必装，里面已经带上了 FusionFix，不用另外下载。

1. 从 GOG 安装游戏，启动一次英文版，确认能进主菜单，然后退出。
2. 把压缩包里的全部内容解压到游戏目录，也就是 `secondsight.EXE` 所在的文件夹，不会覆盖游戏原有的文件。
3. 启动游戏。

如果以前自己装过 FusionFix，请先把它的文件删掉，没有的跳过就行：

- 游戏目录里的 `dsound.dll`、`dinput8.dll`、`Xidi.32.dll`、`Xidi.ini`、`FusionFixHub.exe`
- `scripts` 文件夹里的 `SecondSight.FusionFix.asi` 和 `SecondSight.FusionFix.cfg`

其中 `dinput8.dll` 和游戏自带的文件同名，删掉以后要在 GOG Galaxy 里对游戏执行一次“验证/修复”，把原来的找回来，然后再装汉化。

### 安装高清材质（可选）

不装 ReMade 也没关系，原版贴图同样有汉化。如果装了 ReMade，请务必把高清扩展也装上，不然高清贴图上的文字还是英文。

1. 先装好上面的汉化主包。
2. 把游戏目录里的 `dinput8.dll` 复制一份，放到别的地方保存。ReMade 会覆盖这个文件，卸载时要用它恢复。
3. 下载 [ReMade](https://www.nexusmods.com/secondsight/mods/2)，测试用的是 1.2.1 版，解压到游戏目录。
4. 下载 `Second-Sight-CN-1.0.0-ReMade-HD.zip`，同样解压到游戏目录。
5. 删掉 `Remaster_Textures` 文件夹里的这 4 张图，不然训练场的墙上会出现眼睛和牙齿：
    - `tex_5D6828F8.dds`
    - `tex_63940A62.dds`
    - `tex_9B687DF1.dds`
    - `tex_E65CDA77.dds`

ReMade 的贴图非常大，第一次进游戏会加载很久，看起来像卡死了一样，请耐心等一会儿。如果提示缺少 `d3dx9_43.dll`，请安装微软的“DirectX 最终用户运行时”。

### 卸载汉化

先退出游戏，存档不用动。

装了高清扩展的话，先卸载它：

1. 双击 `Second-Sight-CN` 文件夹里的 `uninstall-hd.cmd`，它只会删除高清扩展的图片。
2. 如果 ReMade 也不要了，再删掉 `Remaster_Textures` 文件夹和 `dinput8.dll`，然后把之前保存的 `dinput8.dll` 放回去。没有保存的话，在 GOG Galaxy 里执行“验证/修复”。

然后删掉游戏目录里的这些，没有的跳过就行：

- `dsound.dll`、`dsound.ini`、`dsound.log`
- `Second-Sight-CN` 文件夹
- `scripts` 文件夹里的 `localization` 文件夹，以及所有 `SecondSight.` 开头的文件

全部删完，游戏就恢复成原来的英文版。



---



## 六、已知问题

### 1. 部分图标在 4K 下还是很小

左上角的生命和左下角的弹药数字是原版按固定像素画的图形，没有改。

### 2. 念力特效偶尔会变成白色方块

测试的时候出现过两次，两次都装着 ReMade，后来反复试了 9 次都没有再出现，原因还不清楚。

### 问题反馈

遇到漏翻、错字、文字显示不全、图片有残留之类的问题，可以到 [GitHub Issues](https://github.com/jyh9521/Second-Sight-CN/issues) 或者[哔哩哔哩](https://space.bilibili.com/10119)告诉我。

最好带上截图，写清楚汉化版本、分辨率、有没有装 ReMade，以及是在哪一关。



---



## 七、截图

以下截图都装了 ReMade 高清材质。

标题画面

主菜单

过场字幕

【待换：下面这张里的前台标牌是旧图】

主角独白

队友对话

超能力说明

任务目标

人物资料

电脑通知

【待换：下面这张里的指示牌是旧图】

指示牌对比



---



## 八、下载地址

- `Second-Sight-CN-1.0.0.zip`：汉化主包，必装
- `Second-Sight-CN-1.0.0-ReMade-HD.zip`：高清扩展，装了 ReMade 的人再下
- `FusionFix-13.11.2026.1802-7bce79f-source.zip`：FusionFix 的源代码，按它的许可证要求提供，玩游戏用不到

[GitHub](https://github.com/jyh9521/Second-Sight-CN/releases)

[Google Drive](https://drive.google.com/drive/folders/1pqLjdhFXN6S8RVKtkd7Fsz2XBpvSN7-9?usp=sharing)

[百度网盘](https://pan.baidu.com/s/16ZYf69xvNGnCqmH2NY157Q?pwd=blfy) 提取码：blfy

[夸克网盘](https://pan.quark.cn/s/42ff9d26d70b) 提取码：4yV9

本汉化补丁免费发布，不包含游戏本体，请先购买[正版游戏](https://www.gog.com/en/game/second_sight)。

源码、译文和技术文档都在 [GitHub 仓库](https://github.com/jyh9521/Second-Sight-CN)里。



---



## 鸣谢

- Free Radical Design：做出了《第二视界》。
- [ThirteenAG](https://github.com/ThirteenAG/WidescreenFixesPack)：FusionFix 和 Ultimate ASI Loader 的作者，让这个老游戏在现代系统上正常显示。
- [Tobsick（Tobit2o）](https://www.nexusmods.com/secondsight/mods/2)：ReMade 高清材质包的作者。
- [思源黑体](https://github.com/adobe-fonts/source-han-sans)、[思源宋体](https://github.com/notofonts/noto-cjk)、朱雀仿宋、龙藏体、马善政楷书、站酷快乐体：游戏和图片里的中文。

## 版权与开源声明

本项目为非官方简体中文汉化补丁，与 Free Radical Design、THQ Nordic 等权利方无任何隶属关系，也不是 FusionFix 和 ReMade 的官方组件。工具代码采用 MIT 许可证，译文采用 CC BY-SA 4.0，字体遵循 SIL Open Font License 1.1，其他模组遵循各自的许可证。游戏本体及相关素材的版权归各自权利人所有。

请勿将本补丁用于倒卖、付费整合包等任何商业用途。随包附带的 FusionFix 采用 GPLv3 许可证，Ultimate ASI Loader 采用 MIT 许可证，它们和字体都不受这条限制，以各自的许可证为准。

祝各位玩得开心。
