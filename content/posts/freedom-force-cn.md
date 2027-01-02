---
title: 《自由力量》简体中文汉化补丁
date: 2026-12-23
description: |-
  > Freedom Force Simplified Chinese Patch
  > 《自由力量》简体中文汉化补丁
resourceFolder: chinesetranslationpatch/freedom-force-cn
cover: /uploads/cms/e35b74e5f67e112f43428362f6f462f36ed61811e272bc112b86c8ca3481f8b5/7b1064cb043b31c057ae5ff3ec44a68cd062753c57385cb108ab8ec8a2546348/%E8%87%AA%E7%94%B1%E5%8A%9B%E9%87%8F-%E6%B1%89%E5%8C%96%E5%8F%91%E5%B8%83%E5%9B%BE-16%E6%AF%949.jpg
tags:
  - 汉化
  - 游戏
pinned: false
updatedAt: 2027-01-02
updateNote: |-
  更新v0.1.22：
  - 支持 GOG 版游戏
gameSlug: freedom-force
---

## 一、关于游戏

《自由力量》（Freedom Force）是 Irrational Games 开发、2002 年推出的即时战术角色扮演游戏，没错，就是后来做《生化奇兵》的那个 Irrational。

故事发生在上世纪六十年代的爱国者城。一艘外星飞船在地球上空被击落，船上十来个装着“X 能量”的罐子掉进了城里，沾到的人都有了超能力，有人成了英雄，有人成了反派。玩家要做的，就是带着民兵侠、迪亚布罗、机甲人这帮人组成“自由力量”，满城收拾烂摊子。

整个游戏就是照着当年的美式超级英雄漫画做的：每个英雄都有自己的起源动画，关卡有漫画封面，打起来满屏幕都是拟声词，旁白的腔调也夸张得要命。

Steam 上目前在售的[《Freedom Force》](https://store.steampowered.com/app/8880/)就是当年的原版，没有中文。



---



## 二、项目背景

老规矩，动手之前先去找现代化补丁。

这次找到的是 Steam 社区的一个讨论帖，里面有鼠标修复和宽屏修复。不过鼠标修复要替换游戏主程序，Steam 一验证文件就会被还原，所以最后写了个插件，在内存里把鼠标、宽屏和中文显示一起处理了，游戏原来的文件都不用改。

中文显示的毛病还是老引擎那一套：文本按单字节处理，字体一共就 224 个字，换行只会在空格处换，而中文根本没有空格。

不过最折腾人的依旧是图片字，改图太麻烦了。

跟之前做的《XIII》一样，这也是一部“能玩的漫画”，字到处都是：拟声词、漫画封面、影片里的片名和旁注，还有关卡里的招牌、广告、报纸和涂鸦。只翻文本的话，进游戏还是满眼英文，漫画味直接少一半，所以这次把 391 张图全都重做了。

译文也有挺难搞的，比如街头有个骗子摆牌局，让导师先交一个 clam。clam 的意思是蛤蜊，也是美国俚语里的一块钱。导师是外星人，听不懂俚语，于是一本正经地回答：我身上没带软体动物。这要是直译过来，估计谁也看不懂，最后改成了骗子要“一块大洋”，导师回答“恐怕我身上装不下一片大洋”，我……尽力了……

还有个叫既视感的反派，说话句句押韵，所以译文也得跟着他押。潘神那一期的封面标题是拿 Pan 和 Pandemonium 玩的谐音，中文就写成了《闹他个“潘”天覆地！！！》等等……



---



## 三、汉化内容

- 文本：界面、英雄起源、剧情、对话和战斗字幕，一共 7357 条，已经全部翻译，并对照英文通读校对过。
- 过场影片字幕：12 段影片，280 条。原版的影片没有字幕，这次是新加的。
- 图片：395 张，包括界面标题、拟声词、漫画封面、影片里的片名和旁注、关卡里的招牌和广告、制作人员表。
- 标题徽标：重新画了一张高清的中文版。
- 字体：对白用漫画手写体，招牌、报纸、喷漆、便条和拟声词按原来的字形各选各的，全部是可以商用的开源字体。

没有处理的部分：

- 语音保持英文。
- 制作人员的名字和公司名保留原文。
- 缩小以后根本看不清的小字，保留原图。

人名、地名和能力名的翻译可以参考[名词表](https://github.com/jyh9521/Freedom-Force-CN/blob/main/locales/zh-CN/GLOSSARY.md)，一共 846 条。



---



## 四、顺便修了一些东西

- 鼠标乱飘、镜头自己乱转：已经整合了 [Steam 社区](https://steamcommunity.com/app/8880/discussions/0/358416640398103145/) 的修复，不需要再另外下载。指针速度也改成了和 Windows 桌面一致。
- 宽屏拉伸：宽屏下左右能看到更多画面，人物和文字不会再被拉宽。
- 镜头拉得不够远：原版的镜头离地面太近，现在可以拉得更远。

想自己调的话，用记事本打开游戏目录里的 `ffcn.ini`，改完重启游戏生效：

| 设置 | 作用 | 默认值 |
| --- | --- | --- |
| `Widescreen` | 宽屏修正，改成 0 关闭 | 1 |
| `Show` | 过场影片字幕，改成 0 关闭 | 1 |
| `Speed` | 指针速度，数字越小越慢，改成 0 恢复原版 | 100 |
| `MaxZoom` | 镜头最远距离，原版是 200，最大 2000，改成 0 恢复原版 | 500 |



---



## 五、安装和卸载

### 适用版本

支持 Steam 版和 GOG 版，光盘版没有经过测试。

### 安装步骤

1. 从 Steam 启动一次英文版，确认能进主菜单，然后退出。
2. 运行汉化补丁安装器，如果弹出管理员权限，请允许。
3. 确认游戏目录，点「安装」，装过旧版的点「更新」。
4. 照常从 Steam 启动游戏。

安装器这次也做成了漫画风\~

![安装器](/uploads/cms/a923d8d14104c090608e5840e3c38acbca3fab2691a5cef5d05a764ab1f757ef/7b1064cb043b31c057ae5ff3ec44a68cd062753c57385cb108ab8ec8a2546348/%E5%AE%89%E8%A3%85%E5%99%A8.png "安装器")

安装器只有一个 exe，不需要另外装任何运行库，也不需要联网。它会自己寻找游戏目录，如果没找到或者找错了，可以点「更改」手动选择。

我只在 Windows 11 上测试过，更早的系统没有试过。

### 卸载汉化

再运行一次安装器，点「卸载」即可。

### 几个可能遇到的问题

- 安装器没有签名，可能会被 Windows 或者杀毒软件拦截，游戏目录里的 `dinput.dll` 和 `d3d8.dll` 也有可能被误报。如果有疑虑，可以去 GitHub 审阅源码以后自己构建。
- 提示 `fforce.exe` 不是已知的版本：先验证一次游戏文件的完整性（GOG 版可以重新安装游戏），再重新安装汉化。
- 用 Steam 验证过文件以后汉化不完整：再运行一次安装器，点「修复」就行。
- 装完以后还是英文：请把游戏目录里的 `ffcn.log` 发给我。
- 验证或修复过游戏文件以后汉化不完整：再运行一次安装器，点「修复」就行。



---



## 六、已知问题

### 1. 镜头拉到最远时可能会露馅

可能会看到地图边缘外面的空白，介意的话把 `MaxZoom` 改小一点。

### 2. 输入框能不能打中文，还不清楚

角色名、小队名这些地方还没有测试过，建议先用英文。

### 问题反馈

遇到漏翻、错字、文字显示不全、图片有残留之类的问题，可以到 [GitHub Issues](https://github.com/jyh9521/Freedom-Force-CN/issues) 或者[哔哩哔哩](https://space.bilibili.com/10119)告诉我。

最好带上截图，写清楚汉化版本、分辨率，以及是在哪一关或者哪个菜单。



---



## 七、截图

![主菜单](/uploads/cms/b463f5facfb2b88942e4bbd92462851992fefff6c0ee00bafc8aa22782cb4781/7b1064cb043b31c057ae5ff3ec44a68cd062753c57385cb108ab8ec8a2546348/01-%E4%B8%BB%E8%8F%9C%E5%8D%95.jpg "主菜单")

![漫画封面](/uploads/cms/909ecb6737e40ff230dd14a981080f4d3cc8ebe7d4d6547e6c48324eb649b6e4/7b1064cb043b31c057ae5ff3ec44a68cd062753c57385cb108ab8ec8a2546348/02-%E6%BC%AB%E7%94%BB%E5%B0%81%E9%9D%A2.jpg "漫画封面")

![起源动画](/uploads/cms/a6dd39aa2b839d855f543cdaccb4496851b9e82e12e1dff11728e357a778265d/7b1064cb043b31c057ae5ff3ec44a68cd062753c57385cb108ab8ec8a2546348/03-%E8%B5%B7%E6%BA%90%E5%8A%A8%E7%94%BB.jpg "起源动画")

![影片字幕](/uploads/cms/87659c6c3c14cc249caf1c8f111103b09c0831991a2854f4bbc5773ff7993918/7b1064cb043b31c057ae5ff3ec44a68cd062753c57385cb108ab8ec8a2546348/04-%E5%BD%B1%E7%89%87%E5%AD%97%E5%B9%95.jpg "影片字幕")

![拟声词](/uploads/cms/c3a88de44b18959dfbe338184e0bd620b55a78c72d88e2895e017d53b91c14e4/7b1064cb043b31c057ae5ff3ec44a68cd062753c57385cb108ab8ec8a2546348/05-%E6%8B%9F%E5%A3%B0%E8%AF%8D.jpg "拟声词")

![报纸](/uploads/cms/35a6d79dea6c5ce8ac37edcbde4fba2267cb8b8d7309a930660da53fade5e67f/7b1064cb043b31c057ae5ff3ec44a68cd062753c57385cb108ab8ec8a2546348/06-%E6%8A%A5%E7%BA%B8.jpg "报纸")

![片尾](/uploads/cms/3f90a2e73015c42def6760c62c8315d71b2008dfcb1c3fe6dae6b896597811fc/7b1064cb043b31c057ae5ff3ec44a68cd062753c57385cb108ab8ec8a2546348/07-%E7%89%87%E5%B0%BE.jpg "片尾")

![对话](/uploads/cms/93c510f20906393d9e959b65487c6f3cb5f2804d175914f4f1470ee0a344fcff/7b1064cb043b31c057ae5ff3ec44a68cd062753c57385cb108ab8ec8a2546348/08-%E5%AF%B9%E8%AF%9D.jpg "对话")

![关卡招牌](/uploads/cms/85d8dab1f70180537fe4114e5e78b4add57d41b7096c5b091529a31e0fd3a380/7b1064cb043b31c057ae5ff3ec44a68cd062753c57385cb108ab8ec8a2546348/09-%E5%85%B3%E5%8D%A1%E6%8B%9B%E7%89%8C.jpg "关卡招牌")

![战斗](/uploads/cms/60b282ab80b10b94161948cad8953490da44e0d30ddf0b62c080aa4057739572/7b1064cb043b31c057ae5ff3ec44a68cd062753c57385cb108ab8ec8a2546348/10-%E6%88%98%E6%96%97.jpg "战斗")

![创建角色](/uploads/cms/84ab4b029389cbeeb0f016848ac294c30f0339eb8fce24ab31c1fe05e7ecc57d/7b1064cb043b31c057ae5ff3ec44a68cd062753c57385cb108ab8ec8a2546348/11-%E5%88%9B%E5%BB%BA%E8%A7%92%E8%89%B2.jpg "创建角色")



---



## 八、下载地址

[GitHub](https://github.com/jyh9521/Freedom-Force-CN/releases/)

[Google Drive](https://drive.google.com/drive/folders/1WfnGEXQnXh80SyWMwx2CCOf6cEeg01RT?usp=sharing)

[百度网盘](https://pan.baidu.com/s/1aweTZFfnhLSSN-W-j36gjg?pwd=blfy) 提取码：blfy

[夸克网盘](https://pan.quark.cn/s/329700e73362) 提取码：vYZA

本汉化补丁免费发布，不包含游戏本体，请先购买[正版游戏](https://store.steampowered.com/app/8880/)。

源码、译文和技术文档都在 [GitHub 仓库](https://github.com/jyh9521/Freedom-Force-CN)里。



---



## 鸣谢

- Irrational Games：做出了《自由力量》。
- [Steam 社区讨论帖](https://steamcommunity.com/app/8880/discussions/0/358416640398103145/)的作者和回复者：整理了鼠标和宽屏问题的解决办法。
- [d3d8to9](https://github.com/crosire/d3d8to9)：让这个老游戏在现代系统上正常显示。
- [SUWSF](https://github.com/PhantomGamers/SUWSF)：宽屏修正参考了它找到的位置。
- 站酷快乐体、站酷庆科黄油体、站酷小薇体、[Comic Relief](https://github.com/loudifier/Comic-Relief)、[缝合像素字体](https://github.com/TakWolf/fusion-pixel-font)、[得意黑](https://github.com/atelier-anchor/smiley-sans)、思源黑体、思源宋体、马善政楷书、志莽行书、龙藏体：游戏、图片和安装器里的中文。

## 版权与开源声明

本项目为非官方简体中文汉化补丁，与 Irrational Games 等权利方无任何隶属关系。工具代码采用 MIT 许可证，译文采用 CC BY-SA 4.0，字体和其他组件遵循各自的许可证，详见[第三方说明](https://github.com/jyh9521/Freedom-Force-CN/blob/main/THIRD_PARTY.md)。游戏本体及相关素材的版权归各自权利人所有。

请勿将本补丁用于倒卖、付费整合包等任何商业用途。

祝各位玩得开心。
