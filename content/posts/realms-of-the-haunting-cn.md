---
title: 【公测】《幽魂之境》简体中文汉化补丁
date: 2026-12-19
description: |-
  > Realms of the Haunting  Simplified Chinese Patch
  > 《幽魂之境》简体中文汉化补丁
resourceFolder: chinesetranslationpatch/realms-of-the-haunting-cn
cover: /uploads/cms/d94eff93c329dc7223b65e7ee3f7ed470f25caeb869ef01231ad70bd6dbc1c18/815a5ecc5588349164ac938686d5147ecf00d14d0fe178631ea718af152f9763/%E5%B0%81%E9%9D%A2%E5%9B%BE.jpg
tags:
  - 汉化
  - 游戏
pinned: false
gameSlug: realms-of-the-haunting
---

## 一、关于游戏

《幽魂之境》（Realms of the Haunting）是英国 Gremlin Interactive 开发、1996 年底推出的 DOS 游戏。

Steam 上目前在售的[《Realms of the Haunting》](https://store.steampowered.com/app/292390/)就是当年的原版套了个 DOSBox，只支持英文，偏偏这游戏的文字量又很大，日志、书信、剪报一大堆，解谜线索很多也写在里面，看不懂英文的话，就只能对着攻略硬走，体验不佳，所以就想着做个汉化。

目前放出来的是<span data-text-color="#dc2626" data-text-size="">公测版</span>，这游戏难度太高了，我还没打完，也不一定能打完（

不少流程我还没有完整测试过，感兴趣的话可以尝试玩一下，帮忙一起测试一下……不过整体应该是没什么大问题的。

谁要是能正常通关的话请告诉我，到时候我把"公测"两个字去掉……



---



## 二、汉化内容

- 文本：界面、物品说明、对话、过场字幕，一共 3500 多条，全部翻译完毕，已经对照原文校对。
- 文档和地图：日志、书信、手稿、剪报、地图等 49 张图，已全部重绘。
- 墙上的字：剪报墙、招牌、墓碑、门上的经文等 28 处。
- 物品特写：黑桃 A、两本书和一张麦田怪圈剪报，拿起来会转的那种，中文也会跟着转。
- 过场视频：26 段，包括 20 个章节标题、开场引言、扑克牌、门牌和片尾名单，声音没动。
- 过场字幕：原来的字号在 640x480 下太小了，放大了一倍。
- 幕后花絮：游戏里藏了一段 6 分钟的制作花絮，原版连英文字幕都没有，用 Whisper 听写翻译了一份加进去。

有一些潦草到我也认不出来的涂鸦，以及演员和制作人员的名字，这些没有进行改动。

人名和地名的翻译可以参考[名词表](https://github.com/jyh9521/Realms-of-the-Haunting-CN/blob/main/docs/GLOSSARY.md)，一共 222 条。



---



## 三、顺便改了操作

原版的操作放到今天实在是太奇怪了，根本玩不下去。

方向键走路，`A` 是跳，`Z` 是蹲，平移在 `<` 和 `>` 上，按住鼠标右键往前推是往前走……

所以我干脆把按键也改了，应该…大概…符合大多数人的习惯…吧？

| 按键 | 功能 |
| W / S | 前进 / 后退 |
| A / D | 左右平移 |
| Q / E | 左右转身 |
| 空格 | 跳 |
| C | 蹲 |
| 按住 Shift | 跑 |
| 按住鼠标右键 | 转视角，上下也能看 |
| Ctrl | 攻击 |
| Tab | 物品栏，原来的 I 也能用，就是有点远 |
| F2 | 字幕开关 |
| F6 | 切换分辨率，推荐 640x480，卡就往小调 |
| F9 / F10 | 快速存档 / 快速读档 |
| [ / ] | 调暗 / 调亮 |
| H | 游戏内的按键说明 |
| Alt + Enter | 切换全屏和窗口 |

鼠标移动视角方面，我试过改成现代 FPS 的那种不用按键、鼠标一动就转的方式，但是最后还是改回了按住右键操作，毕竟这游戏开门、捡东西全靠那个能自由移动的鼠标指针，指针固定住的话体验会非常差。

原版游戏在抬头低头以后，视角会自己弹回去，非常非常难受，我把这个限制也去掉了。代价就是上下楼梯的时候，镜头不会再自动跟着抬头低头，不过我测试下来是无伤大雅的。

注意：按 F9 进行快速存档之前，请先把 Ctrl 松开。Ctrl + F9 是 DOSBox 自己的强制退出按钮。

### 关于 DOSBox

Steam 版自带的是 DOSBox 0.74，一启动就会独占全屏，切成窗口又特别小，也没有无边框全屏，体验一般。

所以安装器默认会把它换成 DOSBox Staging 0.83.1，默认游戏就是无边框全屏，反正这游戏也没有成就，可以随便折腾。不想替换的话，在安装器的「选项」里关掉即可，汉化照样能用，只是我没有在 0.74 下实际进游戏测过。



---



## 四、安装和卸载

目前仅测试了 Steam 版，GOG 版或者其他版本没有经过测试。

安装前建议先在 Steam 里验证一次游戏文件完整性，确保游戏目录是干净的。

这次我尝试用 Miuix 风格做了一个安装器（

![安装器](/uploads/cms/04b737c60d188a40978aeb6a950a7cdf1826c3c1c78a81807df760b7ba68d8d1/815a5ecc5588349164ac938686d5147ecf00d14d0fe178631ea718af152f9763/%E5%AE%89%E8%A3%85%E5%99%A8.png "安装器")

1. 退出游戏，运行 《`幽魂之境》简体中文汉化补丁公测版.exe`。
2. 安装器会自己寻找已安装的游戏目录，如果没找到或者找错了，可以点「更改」手动选择目录。
3. 点「安装汉化」，如果弹出管理员权限，请允许。
4. 装完会自动弹出一份按键说明，<span data-text-color="#dc2626" data-text-size="">请务必仔细观看</span>，随后可以自行从 Steam 启动游戏。

想恢复英文的话，再运行一次安装器，点「卸载汉化」即可。

安装器支持 Windows 7 到 Windows 11，不需要另外装任何运行库。

但是，Win7 和 32 位系统没法使用 DOSBox Staging，所以会继续用游戏自带的 0.74。

几个可能遇到的问题：

- 安装器没有签名，可能会被Windows 或者杀毒软件拦截。如果有疑虑，可以去 GitHub 审阅源码以后自己构建。
- 提示 `ROTH.EXE` 不受支持，说明文件不是原版，去 Steam 验证完整性以后再重新尝试安装。
- 不要删除游戏目录里 `zh-CN-backup` 开头的文件夹，卸载汉化的时候要靠它们还原原版。不过真删了也不要紧，Steam 重新下载就是了，游戏又不大（



---



## 五、测试情况与已知问题

### 1. 没有完整通关过

游戏难度很高，我也还在抽时间测试，整体应该是没什么大问题的。

所以请勤存档，而且不要只用 F9 快速存档，快速存档只有一个位置。

### 2. 少数过场字幕可能和说话对不太上

游戏原版就有不少视频字幕偏晚，有的晚好几秒。我用语音识别把所有带字幕的视频逐句对了一遍，偏晚的那些都已经校正了。

不过还剩二十几句，可能会比说话早或晚一两秒。这些句子语音识别也判断不准，我就没敢乱动，不影响看懂剧情。另外有些台词太短或者声音太小，识别不出来，也没法检查。

如果你看到哪段字幕明显对不上，告诉我是哪段视频、哪句话，。

### 3. 译文可能有不通顺的地方

目前我只在游戏外对照英文文本校对过，并没有实际在游戏里跟着从头看到尾，有些文本放到游戏内的场景里可能不对味儿。

### 4. 设置菜单的最后一行贴着边框

字是完整的，就是贴得有点近，不影响使用，懒得修了。

### 问题反馈

遇到漏翻、错字、文字显示不全、卡死之类的问题，可以到 [GitHub Issues](https://github.com/jyh9521/Realms-of-the-Haunting-CN/issues) 或者[哔哩哔哩](https://space.bilibili.com/10119)告诉我。

最好带上截图，写清楚是在哪一章、哪个位置，卡死的话再说一下卡死之前在干什么。



---



## 六、截图

![开场引言](/uploads/cms/540304d91afcf61528827217eea18bc992499a7c4854398bee854b38166d03d6/815a5ecc5588349164ac938686d5147ecf00d14d0fe178631ea718af152f9763/20261222100222_1.jpg "开场引言")

![主菜单](/uploads/cms/29245fd6f18b10ad2ffa6a9de7c8524dae42fc6176962e87f7563c23601cf649/815a5ecc5588349164ac938686d5147ecf00d14d0fe178631ea718af152f9763/20261222100232_1.jpg "主菜单")

![第一章标题](/uploads/cms/b169eeb19e30def6051e70cc0fd6951bda5a1c12bf416235210198360c2fc61d/815a5ecc5588349164ac938686d5147ecf00d14d0fe178631ea718af152f9763/20261222100255_1.jpg "第一章标题")

![场景互动](/uploads/cms/e669f243c81f6e793fb6cc62f46bc3f383b4f462b9f18e50181b6faec1b35f3b/815a5ecc5588349164ac938686d5147ecf00d14d0fe178631ea718af152f9763/20261222100303_1.jpg "场景互动")

![物品栏](/uploads/cms/1ffbc2630bde0d597886d55fcb755553bf780860af7a8c3fe6b59a4908e26be0/815a5ecc5588349164ac938686d5147ecf00d14d0fe178631ea718af152f9763/20261222100309_1.jpg "物品栏")

![文档](/uploads/cms/87f6e558b8f809ee8aaa9589c88ac558b17bd37ee50a4d0b38a8a3cb357f8bfd/815a5ecc5588349164ac938686d5147ecf00d14d0fe178631ea718af152f9763/20261222100356_1.jpg "文档")

![动画字幕](/uploads/cms/26138fa4dd62e1ac21ba07fe123406d3247e563f0a5b19b7cb572d79b57521ba/815a5ecc5588349164ac938686d5147ecf00d14d0fe178631ea718af152f9763/20261222110203_1.jpg "动画字幕")



---



## 七、下载地址

[GitHub](https://github.com/jyh9521/Realms-of-the-Haunting-CN/releases)

[Google Drive](https://drive.google.com/drive/folders/16MuFTrKAGc8bBkkEC_mybshLVBoPKsfQ?usp=sharing)

[百度网盘](https://pan.baidu.com/s/1oMpb6PrRBzPNBWwOu8U1tA?pwd=blfy) 提取码：blfy

[夸克网盘](https://pan.quark.cn/s/656e696e37c7) 提取码：idy4



---



## 八、手册和攻略

用户手册我也翻译了，另外整合了几份英文攻略，做了一份中文版攻略。

手册是按原版翻译的，里面写的还是原版按键，操作请看上面的表格。

攻略用的是改过以后的按键，但是攻略有大量剧透，建议卡住的时候再翻翻。

[用户手册](/uploads/cms/2e1a40b576913e1facbed8997b511442913a2cdeb44151d944e2df31442a8547/815a5ecc5588349164ac938686d5147ecf00d14d0fe178631ea718af152f9763/Manual_zh-CN.pdf "pdf-embed")

[中文攻略](/uploads/cms/30c98accbf6c1471b658e0ec2a05ba78fa250cc4e278fabb82f3d4977ea44e0b/815a5ecc5588349164ac938686d5147ecf00d14d0fe178631ea718af152f9763/%E3%80%8A%E5%B9%BD%E9%AD%82%E4%B9%8B%E5%A2%83%E3%80%8B%E4%B8%AD%E6%96%87%E6%94%BB%E7%95%A5.pdf "pdf-embed")



---



## 鸣谢

感谢以下项目：

- [GameHanFont](https://github.com/kiler398/GameHanFont)：游戏内的中文点阵字库。
- [龙藏体](https://github.com/google/fonts/tree/main/ofl/longcang)、[马善政楷书](https://github.com/google/fonts/tree/main/ofl/mashanzheng)、[思源宋体](https://github.com/google/fonts/tree/main/ofl/notoserifsc)、[思源黑体](https://github.com/google/fonts/tree/main/ofl/notosanssc)：图片和视频里的中文。
- [DOSBox Staging](https://github.com/dosbox-staging/dosbox-staging)：让这游戏在现代系统上舒服了不少。

## 版权与开源声明

本项目为非官方简体中文汉化补丁，不包含游戏本体。工具代码采用 MIT 许可证，译文采用 CC BY-SA 4.0，字体和 DOSBox Staging 遵循各自的许可证，详见 [LICENSING.md](https://github.com/jyh9521/Realms-of-the-Haunting-CN/blob/main/LICENSING.md)。游戏本体及相关素材的版权归各自权利人所有。

祝各位玩得开心。
