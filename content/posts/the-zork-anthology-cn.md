---
title: 《佐克选集》简体中文汉化补丁
date: 2026-12-25
description: |-
  > The Zork Anthology Simplified Chinese Patch
  > 《佐克选集》简体中文汉化补丁
resourceFolder: chinesetranslationpatch/the-zork-anthology-cn
cover: /uploads/cms/a644cea1153a4d85bd67a10ceb0ff81ef62b4a86477be797b01998efaa5de95d/%E5%B0%81%E9%9D%A2%E5%9B%BE.png
tags:
  - 汉化
  - 游戏
pinned: false
gameSlug: the-zork-anthology
---

## 一、关于游戏

《佐克》（Zork）是著名的文字冒险系列之一，它1977 年诞生在麻省理工学院的大型机上，后来由 Infocom 拆成三部搬上了家用电脑，八十年代末又出了两部新作。

元祖系列没有画面，或者说几乎没有画面。屏幕上写着你在哪里、眼前有什么，然后你打字告诉它你想干什么，比如打开邮箱、爬树、拿剑砍巨魔。

GOG 上在售的[《The Zork Anthology》](https://www.gog.com/en/game/the_zork_anthology)就是当年的 DOS 原版套了个 DOSBox，只有英文。别的游戏看不懂英文还能硬着头皮往下走，这个是真的走不动，因为不光要看英文，还得自己用英文打字……

所以这次不只是把文字翻译了，**指令也可以直接用中文输入**。

本次汉化包括这五部：

| 原名 | 译名 | 年份 |
| --- | --- | --- |
| Zork I: The Great Underground Empire | 佐克：地下大帝国 | 1980 |
| Zork II: The Wizard of Frobozz | 佐克II：弗罗博兹的巫师 | 1981 |
| Zork III: The Dungeon Master | 佐克III：地下城主 | 1982 |
| Beyond Zork: The Coconut of Quendor | 超越佐克：昆多的椰子 | 1987 |
| Zork Zero: The Revenge of Megaboz | 佐克零：梅加博兹的复仇 | 1988 |

选集里还附带了一部科幻题材的《Planetfall》，它不属于佐克系列，这次没有进行汉化。



---



## 二、项目背景

原版的 DOS 程序只能显示英文字母，也没法输入中文。前三部的词典更夸张，每个单词只认前 6 个字母，想把汉字塞进去基本没戏。

所以最后干脆没有改原版程序，而是自己写了一个 Windows 程序来代替它。它读取你电脑上的原版游戏数据，显示的时候换成中文，输入的时候再把中文指令换成英文交给游戏。

好处是游戏数据一个字节都没动，谜题、计分、战斗这些全都和原版一样。顺带着 DOSBox 也不需要了，打开就是一个普通的 Windows 窗口，可以随便拉大小、调字号。

真正麻烦的是中文指令。同一件事每个人的说法都不一样，目前“拿剑”、“把剑拿起来”、“捡起剑”之类的都得能听懂，所以这部分前前后后补了很多说法。不过肯定还有漏的，遇到游戏听不懂的情况欢迎告诉我。



---



## 三、汉化内容

- 游戏文本：五部一共 15283 条，全部翻译完毕，已经对照原文校对。
- 中文指令：移动、查看、拿放、战斗、和人物说话等都可以用中文，英文指令照样能用。
- 图片文字：《佐克零》是带图形的，图片里的英文也换成了中文。
- 说明书：五部的说明书全部翻译并重新排版，封面、地图和插图是重新画的。
- 攻略：每本说明书最后都附了完全攻略和地图。
- 名词统一：五部共用一份[名词表](https://github.com/jyh9521/The-Zork-Anthology-CN/blob/main/locales/zh-CN/glossary.json)，人名、地名和物品名前后一致。

没有翻译的部分：标题里的商标 ZORK、公司名 Infocom，以及说明书里的法律条款、保修和客户支持。



---



## 四、怎么玩

每一句基本上就是“动作 + 物品”，打完按回车。

| 想做的事 | 例子 |
| --- | --- |
| 移动 | 北、东南、上楼、进屋、往北走 |
| 查看 | 看、查看提灯、看地毯下面、读传单、物品 |
| 拿和放 | 拿剑、拿绳子和刀、拿全部、把蛋放进陈列柜 |
| 使用 | 打开窗户、开灯、用扳手拧螺栓、把绳子绑在栏杆上 |
| 几件事一起说 | 打开窗户然后进屋 |
| 其他 | 等待、再来一次、得分、诊断、撤销、保存、读档 |

说法太绕的话可能会听不懂，换个简单点的说法就行，实在不行就直接打英文。

快捷键：

| 前三部 | 《佐克零》《超越佐克》 | 功能 |
| --- | --- | --- |
| F1 | Ctrl + H | 玩法说明 |
| F2 | Ctrl + E | 切换中文或英文原文 |
| F5 / F9 | Ctrl + S / Ctrl + L | 保存 / 读取 |
| Ctrl + Z | Ctrl + Z | 撤销一步 |
| Ctrl + 加号 / 减号 | Ctrl + 加号 / 减号 | 调整字号 |
| ↑ / ↓ | ↑ / ↓ | 翻看输入过的指令 |

后两部的 F1 到 F10 是游戏自己的功能键，所以快捷键不一样。

《超越佐克》里给角色起名只能用英文字母，这个没办法。



---



## 五、安装和卸载

### 适用版本

- 仅支持 GOG 版《The Zork Anthology》，其他版本没有经过测试。
- 需要 64 位 Windows 10 或 Windows 11。
- **不需要另外安装任何运行库或者其他软件**，下载下来就是一个 exe，双击就能用。

### 安装步骤

五部共用一个安装器。毕竟是这么老的游戏，这次尝试做成了 DOS 风格。

![安装器](/uploads/cms/54b169ad5c9ee1c26361322457787a4a8b61b79113d577b930429f174ba4c57c/d79a7e62cfc7d4d739ac2574213b6e5e7c3cea97d59c8ae65cd2e0b6198ca1c7/%E5%AE%89%E8%A3%85%E5%99%A8.png "安装器")

安装器

1. 退出游戏，运行 `ZorkCN-Setup.exe`，如果弹出管理员权限，请允许。
2. 安装器会自己寻找已安装的游戏，点“安装全部”就行，也可以选中其中一部单独安装。
3. 如果没找到，可以点“选择位置”手动选择游戏目录，选装着几部佐克的上级文件夹也可以。
4. 装完以后照常从 GOG GALAXY 或者快捷方式启动游戏。

想恢复英文的话，再运行一次安装器，选中游戏点“卸载”即可，存档会保留。

### 几个可能遇到的问题

- 安装器没有签名，可能会被 Windows 或者杀毒软件拦截。如果有疑虑，可以去 GitHub 审阅源码以后自己构建。
- 提示“游戏文件与支持的 GOG 版本不一致”，说明文件不是 GOG 原版，在 GOG GALAXY 里验证并修复以后再重新尝试安装。
- 在 GOG GALAXY 里验证并修复游戏以后会变回英文，重新运行一次安装器就好。
- 不要删除游戏目录里的 `zh-CN-backup` 文件夹，卸载汉化的时候要靠它还原原版。
- 以前的 DOS 存档不能在中文版里读取。中文版的存档在“保存的游戏\Zork CN”文件夹里。



---



## 六、问题反馈

游戏几个地方看起来像 bug，其实原版就是这样：

- 战斗结果是随机的，同样的指令每次结果可能不同，请勤存档。
- 第一部里的盗贼会偷东西，宝物突然不见了多半是他干的。
- 《佐克零》的弄臣会随机跑出来，打断同一行里还没执行的指令。

### 问题反馈

遇到漏翻、错字、指令听不懂、卡死之类的问题，可以到 [GitHub Issues](https://github.com/jyh9521/The-Zork-Anthology-CN/issues) 或者[哔哩哔哩](https://space.bilibili.com/10119)告诉我。

最好带上截图，写清楚是哪一部、在哪个房间、输入了什么指令。



---



## 七、游戏截图

![佐克：地下大帝国](/uploads/cms/da0d1c6027c406e7bcc6a5e1850022ad2ed7bc337b2cd9c53f8f5702c3763e02/d79a7e62cfc7d4d739ac2574213b6e5e7c3cea97d59c8ae65cd2e0b6198ca1c7/%E4%BD%90%E5%85%8B%EF%BC%9A%E5%9C%B0%E4%B8%8B%E5%A4%A7%E5%B8%9D%E5%9B%BD.png "佐克：地下大帝国")

![佐克II：弗罗博滋的巫师](/uploads/cms/203f193919c769c6d610cbb253c8b739ba10fb78865cc1737e1d5ea43400bbb6/d79a7e62cfc7d4d739ac2574213b6e5e7c3cea97d59c8ae65cd2e0b6198ca1c7/%E4%BD%90%E5%85%8BII%EF%BC%9A%E5%BC%97%E7%BD%97%E5%8D%9A%E6%BB%8B%E7%9A%84%E5%B7%AB%E5%B8%88.png "佐克II：弗罗博滋的巫师")

![佐克III：地下城主](/uploads/cms/57cf58a0f1771e76c1275b73a860a318819b9a2534c28ae05c0267bb77ed0882/d79a7e62cfc7d4d739ac2574213b6e5e7c3cea97d59c8ae65cd2e0b6198ca1c7/%E4%BD%90%E5%85%8BIII%EF%BC%9A%E5%9C%B0%E4%B8%8B%E5%9F%8E%E4%B8%BB.png "佐克III：地下城主")

![超越佐克：昆多的椰子](/uploads/cms/d65b240aafc00ffc9333c7f426d225f29a0a1adbcfcdb79ff455faf5ab072a85/d79a7e62cfc7d4d739ac2574213b6e5e7c3cea97d59c8ae65cd2e0b6198ca1c7/%E8%B6%85%E8%B6%8A%E4%BD%90%E5%85%8B%EF%BC%9A%E6%98%86%E5%A4%9A%E7%9A%84%E6%A4%B0%E5%AD%90.png "超越佐克：昆多的椰子")

![佐克零：梅加博兹的复仇](/uploads/cms/3a2eb3442b3ce3a9def08e3398e116aa007bad21bd7caadccb36dd0a24d0edcd/d79a7e62cfc7d4d739ac2574213b6e5e7c3cea97d59c8ae65cd2e0b6198ca1c7/%E4%BD%90%E5%85%8B%E9%9B%B6%EF%BC%9A%E6%A2%85%E5%8A%A0%E5%8D%9A%E5%85%B9%E7%9A%84%E5%A4%8D%E4%BB%87.png "佐克零：梅加博兹的复仇")



---



## 八、下载地址

[GitHub](https://github.com/jyh9521/The-Zork-Anthology-CN/releases)

[Google Drive](https://drive.google.com/drive/folders/1dFKBVsrN-vMI5_5noK2QMrztmfeSAy6s?usp=sharing)

[百度网盘](https://pan.baidu.com/s/1mXK65GqMiPZCLJ1BtLqqtw?pwd=blfy) 提取码：blfy

[夸克网盘](https://pan.quark.cn/s/dc3156646fcc) 提取码：H1by

本补丁完全免费，不包含游戏本体，仅供已购买[正版游戏](https://www.gog.com/en/game/the_zork_anthology)的玩家使用。



---



## 九、说明书和攻略

装好汉化以后，说明书就在各自的游戏目录里，文件名是 `manual-zh-CN.pdf`，也可以从游戏的“帮助”菜单打开。

建议先把说明书看一遍再玩，尤其是《佐克零》，有些谜题要用到原版包装里附带的日历、蓝图和羊皮纸片，GOG 版没有收录，我把解谜需要的内容写进了说明书里。

攻略在每本的最后，前面隔了一整页剧透警告，不想被剧透的话，请看到那一页就停下，卡住的时候再翻。

[佐克：地下大帝国](/uploads/cms/ec03544b203704fbf15cca967a9c13932fc78e93a7ce10c0e443f3b5b314066b/d79a7e62cfc7d4d739ac2574213b6e5e7c3cea97d59c8ae65cd2e0b6198ca1c7/manual.pdf "pdf-embed")

[佐克II：弗罗博兹的巫师](/uploads/cms/0df8e984456eb18321605a78b157a4ea055e9ad00da919268814c166dd727a43/d79a7e62cfc7d4d739ac2574213b6e5e7c3cea97d59c8ae65cd2e0b6198ca1c7/manual.pdf "pdf-embed")

[佐克III：地下城主](/uploads/cms/369a01062675c7d7dc9178b16aef71376de482a4eadb678f77044f66b74b2d1e/d79a7e62cfc7d4d739ac2574213b6e5e7c3cea97d59c8ae65cd2e0b6198ca1c7/manual.pdf "pdf-embed")

[超越佐克：昆多的椰子](/uploads/cms/cc624e9ac288ac50d72d7da4de942d96fef70c9d1e2d777021e1379c897f98ab/d79a7e62cfc7d4d739ac2574213b6e5e7c3cea97d59c8ae65cd2e0b6198ca1c7/manual.pdf "pdf-embed")

[佐克零：梅加博兹的复仇](/uploads/cms/f489b28027a8fb23eb5b876766db59eef85015c832602f17ec70f3bc42b30c66/d79a7e62cfc7d4d739ac2574213b6e5e7c3cea97d59c8ae65cd2e0b6198ca1c7/manual.pdf "pdf-embed")



---



## 鸣谢

- Infocom：创作了《佐克》系列。
- [Zork I](https://github.com/historicalsource/zork1)、[Zork II](https://github.com/historicalsource/zork2)、[Zork III](https://github.com/historicalsource/zork3) 的源代码：微软在 2025 年以 MIT 许可公开了前三部的源代码，这个项目才能把前三部的英文原文和译文一起放在仓库里。

## 版权与开源声明

本项目为非官方简体中文汉化补丁，与游戏的权利方和 GOG 无任何隶属关系，不包含游戏本体。程序和工具代码采用 MIT 许可证，译文采用 CC BY-SA 4.0，详见 [LICENSING.md](https://github.com/jyh9521/The-Zork-Anthology-CN/blob/main/LICENSING.md)。游戏本体及相关素材的版权归各自权利人所有。请勿将本补丁用于倒卖、付费整合包等任何商业用途。

祝各位玩得开心。
