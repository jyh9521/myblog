---
title: 《恐龙猎人》简体中文汉化补丁
date: 2026-12-29
description: |-
  > Turok Simplified Chinese Patch
  > 《恐龙猎人》简体中文汉化补丁
resourceFolder: chinesetranslationpatch/turok-cn
cover: /uploads/cms/0208822b9e612589e8bb519349fed7c3a3415981ce0bf8590d0a66922a9e5f95/d81cbb5bb89f9a2684e3c4e7d7a1e0b6342cad9569a9a824e93fad1712fb16ef/%E5%B0%81%E9%9D%A2%E5%9B%BE.jpg
tags:
  - 汉化
  - 游戏
pinned: false
updateNote: |-
  更新v1.1.0：
  - 支持 GOG 版游戏
gameSlug: turok
---

## 一、关于游戏

《恐龙猎人》（Turok: Dinosaur Hunter）是 Iguana Entertainment 开发、Acclaim 发行的第一人称射击游戏，1997 年先出在 N64 上，同年移植到了 PC。

现在 Steam 上卖的[《Turok》](https://store.steampowered.com/app/405820/)是 Nightdive Studios 在 2015 年推出的重制版，支持高分辨率和宽屏，光影和水面效果也重新做过。

故事发生在一个时间没有意义的“失落之地”。反派征服者想用远古神器“时空权杖”打破各个时代之间的屏障，好统治整个宇宙。时空权杖在几千年前就被打碎了，主角图罗克要做的，就是把散落各地的八块时空权杖碎片找齐，阻止反派的计划，顺便收拾一路上的恐龙、士兵和外星步兵。

没错，这里的恐龙是会扛着炮的，霸王龙还带激光。

重制版支持英语、法语、德语、意大利语和西班牙语，没有官方中文。



---



## 二、项目背景

重制版本身就是现代化过的，所以这次不用再去找什么补丁当基底，直接在 Steam 版上做就行。

文本倒是不难，游戏的语言文件本来就是 UTF-8。麻烦的是另外两件事。

第一是字体。原版一套字体只有 256 个字形的位置，放不下中文。所以只能改主程序，给它加了一张新的字形表，再把读取字体、计算宽高和绘制文字的地方都改成查这张新表。

第二是成就。游戏自带 `mods` 文件夹，把汉化做成模组放进去是最省事的办法，但是程序只要从这里加载了东西就会留下一个标记，解锁成就的代码会去检查它。为了不影响成就，汉化没有走 `mods`，而是让主程序直接去读游戏目录下的 `TurokCN.kpf`。

实际测试过，装着汉化，Steam 成就可以正常解锁。



---



## 三、汉化内容

- 文本：菜单、设置、提示、教程、物品、敌人、关卡和成就，一共 458 条。
- 写在程序里的文字：“载入中”“选择关卡”、翻页提示等。
- 制作人员名单：职务已翻译，人名和公司名保留原文。
- 字体：菜单里的中文用站酷庆科黄油体，照着原版做成了白色浮雕的样式，原来的英文和数字没有动。
- 图片：“暂停”“选项”“游戏结束”的石刻字、氧气条、标题图、弹药箱和墙面标牌，全部按原来的风格重画。

没有处理的部分：

- 首领血条上的 BOSS，保留原图。
- 标题图里的 TUROK 字样和 Acclaim 的标志。
- 键盘和手柄的键名，比如 Left Shift，保留英文方便和键盘对照。
- Steam 自己的成就列表，这个由 Steam 提供，补丁管不到。游戏里自带的成就文字已经翻译。

人名和术语的翻译可以参考[名词表](https://github.com/jyh9521/Turok-CN/blob/main/docs/GLOSSARY.md)。



---



## 四、安装和卸载

### 适用版本

支持以下两个版本：

- Steam 版，buildid 21138995
- GOG 版，3.2.1299（汉化 1.1.0 起支持）

安装器会自己核对版本，对不上的话什么都不会改。

### 安装步骤

1. 退出游戏。
2. 运行安装器，确认显示“版本相符，可以安装”。
3. 选「安装汉化」。
4. 照常启动游戏。

游戏语言请保持 English，装好以后它在菜单里会显示为“简体中文”。补丁替换的是英文文本，选了别的语言，看到的就还是那个语言的原文。

安装器这次也做成了游戏标题画面的风格\~

![安装器](/uploads/cms/2ff8589540dde06b5c67e9d7ea03a465a11b92cd79df84c8079cc0b2c1d514d9/d81cbb5bb89f9a2684e3c4e7d7a1e0b6342cad9569a9a824e93fad1712fb16ef/%E5%AE%89%E8%A3%85%E5%99%A8.png "安装器")

安装器只有一个 exe，大约 5 MB，不需要另外装任何运行库。它会自己寻找 Steam 或 GOG 里的游戏，如果没找到，如果没找到，可以点「选择游戏目录」手动选。鼠标和键盘都能操作。

安装的时候会先备份原版主程序，再替换成汉化版。

### 卸载汉化

再运行一次安装器，选「还原原版」即可，存档不会改动。

### 几个可能遇到的问题

- 安装器没有数字签名，Windows 可能会弹出“已保护你的电脑”，点“更多信息”以后可以继续运行。如果有疑虑，可以去 GitHub 审阅源码以后自己构建。
- 提示没有权限的话，按安装器上的「以管理员身份重新打开」再试一次。
- 用 Steam 或 GOG GALAXY 验证过文件以后，游戏会变回英文，再运行一次安装器就行。
- 游戏更新以后也会变回英文。如果安装器提示版本不符，说明游戏版本变了，需要等汉化更新。



---



## 五、问题反馈

遇到漏翻、错字、文字显示不全、装不上之类的问题，可以到 [GitHub Issues](https://github.com/jyh9521/Turok-CN/issues) 或者[哔哩哔哩](https://space.bilibili.com/10119)告诉我。

最好带上截图，写清楚是在哪一关或者哪个菜单里。



---



## 六、截图

![标题画面](/uploads/cms/459a782c42f6bb646a04d5a78604e8e586ca621031f97e7b9625a6d0fd5d2627/d81cbb5bb89f9a2684e3c4e7d7a1e0b6342cad9569a9a824e93fad1712fb16ef/%E6%A0%87%E9%A2%98%E7%94%BB%E9%9D%A2.png "标题画面")

![暂停菜单](/uploads/cms/7780f93be8c42696f35457ac7f0ac00ee7ba04622e497edc99949c1468893293/d81cbb5bb89f9a2684e3c4e7d7a1e0b6342cad9569a9a824e93fad1712fb16ef/%E6%9A%82%E5%81%9C%E8%8F%9C%E5%8D%95.png "暂停菜单")

![选项](/uploads/cms/efc30174058b925713551cc6bc58babc6d6de1a0fac7e8757f1e7cac839f4c89/d81cbb5bb89f9a2684e3c4e7d7a1e0b6342cad9569a9a824e93fad1712fb16ef/%E9%80%89%E9%A1%B9.png "选项")

![训练教程](/uploads/cms/3a8fc0f9e0d841eb65a99539e15ab6e18db64b83dfc4d8a5a2348e04382ee31d/d81cbb5bb89f9a2684e3c4e7d7a1e0b6342cad9569a9a824e93fad1712fb16ef/%E8%AE%AD%E7%BB%83%E6%95%99%E7%A8%8B.png "训练教程")

![拾取钥匙](/uploads/cms/021b2e9f933f3946757e4f779cf7724be436ac108048e229282ce66ab1c2d1d8/d81cbb5bb89f9a2684e3c4e7d7a1e0b6342cad9569a9a824e93fad1712fb16ef/%E6%8B%BE%E5%8F%96%E9%92%A5%E5%8C%99.png "拾取钥匙")

![氧气条](/uploads/cms/ac294ff9a42ac946a49e90037a7e3b621476312725e7f2bc2bba7a958329f14b/d81cbb5bb89f9a2684e3c4e7d7a1e0b6342cad9569a9a824e93fad1712fb16ef/%E6%B0%A7%E6%B0%94%E6%9D%A1.png "氧气条")

![霸王龙](/uploads/cms/2ea672e5e39f615b180fe5c983d551e3ad798ae9724ab89ee1cf99e0e55f56f1/d81cbb5bb89f9a2684e3c4e7d7a1e0b6342cad9569a9a824e93fad1712fb16ef/%E9%9C%B8%E7%8E%8B%E9%BE%99.png "霸王龙")

![征服者](/uploads/cms/605c6a246fdff8c78afbcb47f1c13fab9831b475d18dda1fab485c6d95688c31/d81cbb5bb89f9a2684e3c4e7d7a1e0b6342cad9569a9a824e93fad1712fb16ef/%E5%BE%81%E6%9C%8D%E8%80%85.png "征服者")

![游戏结束](/uploads/cms/77084141c134e92d60677e061bef488883324b44b0633b0cf1f0e59f374483fb/d81cbb5bb89f9a2684e3c4e7d7a1e0b6342cad9569a9a824e93fad1712fb16ef/%E6%B8%B8%E6%88%8F%E7%BB%93%E6%9D%9F.png "游戏结束")



---



## 八、下载地址

[GitHub](https://github.com/jyh9521/Turok-CN/releases)

[Google Drive](https://drive.google.com/drive/folders/1bDe7VhJkXq3UgPJrx_2yOmfTY8QlWxJo?usp=sharing)

[百度网盘](https://pan.baidu.com/s/1y_4y9ZOHsWLJt_XLE4xJ8Q?pwd=blfy) 提取码：blfy

[夸克网盘](https://pan.quark.cn/s/a2b2ce443a29) 提取码：jmFB

本汉化补丁免费发布，不包含游戏本体，请先购买[正版游戏](https://store.steampowered.com/app/405820/)。

源码、译文和技术文档都在 [GitHub 仓库](https://github.com/jyh9521/Turok-CN)里。



---



## 鸣谢

- Iguana Entertainment 和 Nightdive Studios：前者做出了《恐龙猎人》，后者让它在今天的电脑上还能好好玩。
- [站酷庆科黄油体](https://github.com/google/fonts/tree/main/ofl/zcoolqingkehuangyou)、[思源黑体](https://github.com/google/fonts/tree/main/ofl/notosanssc)、[马善政楷体](https://github.com/google/fonts/tree/main/ofl/mashanzheng)：游戏和图片里的中文。
- [Font Awesome Free](https://fontawesome.com/)：安装器里的图标。

## 版权与开源声明

本项目为非官方简体中文汉化补丁，与 Nightdive Studios 等权利方无任何隶属关系。工具代码采用 MIT 许可证，译文采用 CC BY-SA 4.0，字体遵循 SIL Open Font License 1.1。游戏本体及相关素材的版权归各自权利人所有。

请勿将本补丁用于倒卖、付费整合包等任何商业用途。

祝各位玩得开心。
