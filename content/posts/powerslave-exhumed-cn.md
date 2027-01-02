---
title: 《力之奴仆：重见天日》简体中文汉化补丁
date: 2026-12-31
description: |-
  > PowerSlave Exhumed Simplified Chinese Patch
  > 《力之奴仆：重见天日》简体中文汉化补丁
resourceFolder: chinesetranslationpatch/powerslave-exhumed-cn
cover: /uploads/cms/4a935dac48655a23701889ab1ef79ba6949140720c6585115de5dfa2690024c9/9908f852971edd35c5698fcd7ed8d2bbfe04f8dcb06cb6d7f065ad872c623634/%E5%8A%9B%E4%B9%8B%E5%A5%B4%E4%BB%86-%E6%B1%89%E5%8C%96%E5%8F%91%E5%B8%83%E5%9B%BE-1080p.jpg
tags:
  - 汉化
  - 游戏
  - Old School
pinned: false
gameSlug: powerslave-exhumed
---

## 一、关于游戏

《力之奴仆》（PowerSlave），又名《法老重生》，是 Lobotomy Software 开发的古埃及题材第一人称射击游戏，1996 年发售，当年登陆过土星、PS1 和 PC。

2022 年，Nightdive Studios 以两个主机版为基础推出了复刻版，也就是这次汉化的[《PowerSlave Exhumed》](https://store.steampowered.com/app/1678430/)。

故事发生在埃及的卡纳克。一股不明势力占领了这座城市，各国派去的军队无一生还。你是奉命潜入的特工，结果直升机还没到地方就被击落了……

随后，拉美西斯王的灵魂会在陵墓里现身，告诉你这些外星种族名叫基尔玛特，正在从他的木乃伊中汲取力量。你要找回散落在山谷各处的六件神器，阻止它们。

这游戏的关卡不是打完就不用再管了。你会在世界地图上往返各个地点，拿到新的神器，就能获得新的能力，例如：

- 伊库姆泰特凉鞋：跳得更高。
- 索贝克面具：可以在水下呼吸。
- 伊西斯披巾：下落时缓缓飘落。

有了这些能力，再回到以前的地图，就能走通原来过不去的路。放在 1996 年的射击游戏里，这种设计相当少见。

游戏一共有两个结局，和你能不能集齐发射机的八个部件有关，探索的时候记得留意。



---



## 二、汉化内容

- 文本：菜单、设置、操作提示、物品说明、地名，还有游戏内的成就名称和说明，一共 356 条，全部翻译。
- 过场动画：开场和两个结局，保留英文原声，加上了中文字幕。
- 拉美西斯的语音：一共 14 段，同样是英文原声加中文字幕。两部分加起来有 145 条字幕。
- 字体：大小两套字体都重新做了，下面单独说。
- LOGO：标题画面换成了中文 LOGO，下面单独说。

神器和武器的说明尤其有用，它会告诉你这件东西有什么效果、该怎么用。看不懂英文，很容易拿到了能力却不知道怎么触发。

拉美西斯的话也不只是讲剧情，他还会告诉你下一步该去哪里、要找什么。所以迷路的时候，可以回陵墓听听他怎么说。

人名和地名的翻译可以参考[名词表](https://github.com/jyh9521/PowerSlave-Exhumed-CN/blob/main/docs/GLOSSARY.md)。



---



## 三、安装和卸载

目前只支持 Steam 版，GOG 版没有测试过。文件对不上的话，安装器会直接提示并停下，不会乱改。

安装前建议先在 Steam 里验证一次游戏文件完整性，确保游戏目录是干净的。

安装器只有一个 exe，不用装别的东西，64 位的 Windows 10 或 Windows 11 都可以直接运行。

![安装器](/uploads/cms/74ab701ada53427c9807c409f98a0cc5895d526721726117e86f8e3cdebd9f92/9908f852971edd35c5698fcd7ed8d2bbfe04f8dcb06cb6d7f065ad872c623634/%E5%AE%89%E8%A3%85%E5%99%A8.png "安装器")

### 安装

1. 到 [GitHub](https://github.com/jyh9521/PowerSlave-Exhumed-CN/releases) 下载安装器。退出游戏，运行 `PowerSlave-Exhumed-CN-v1.0.0.exe`。
2. 安装器会自动找到游戏目录。没找到的话，点“更改”自己选一下。
3. 点“安装汉化”，等进度条走完。
4. 从 Steam 启动游戏。

安装的时候会在你的电脑上给三段动画加字幕，快的话几十秒，处理器慢一些的要等几分钟，不是卡住了。

游戏语言请保持 English，补丁替换的是英语那一套资源，切到别的语言，显示的还是那种语言的原文。

安装器没有数字签名，Windows 可能会弹出提示，点“更多信息”，再点“仍要运行”就行。

文本和拉美西斯的字幕是以模组的形式加载的，不修改游戏主程序。过场动画需要替换三个视频文件，安装时会自动把原版备份到 `movies/original`。

### 卸载

再运行一次安装器，点“恢复原版”，会删掉模组，换回原版动画。万一没恢复干净，在 Steam 里验证一下完整性就回来了。

游戏更新或者验证完整性以后，汉化可能会被还原一部分，重新运行安装器点“修复”即可。



---



## 四、已知问题

### 1. 少数字幕可能听错，或者和说话对不太上

语音和动画没有找到官方的台词文本，字幕是听写之后翻译的，个别句子可能有出入。出现的时间也还没有逐句听着核对过，有的可能会早一点或者晚一点。

### 2. 还有少量文字是英文

制作人员名单、主菜单顶部的 “Powerslave”、启动时的 “Loading...”、存档位上的 “Time:”，还有语言选项里的 “English”，这些写在程序里，没有动。

Steam 的成就列表由 Steam 提供，补丁也改不了，游戏内的成就是中文的。

### 3. 进陵墓时出错怎么办

拉美西斯的字幕改动了陵墓两张地图的脚本。我测试的时候是正常的，万一你进入陵墓时出错，删掉游戏目录里的 `mods/PowerslaveCN-Ramses.kpf` 就能恢复，其他汉化不受影响。

### 问题反馈

遇到漏翻、错字或者显示问题，可以到 [GitHub Issues](https://github.com/jyh9521/PowerSlave-Exhumed-CN/issues) 或者[哔哩哔哩](https://space.bilibili.com/10119)告诉我。

最好带上截图，写清楚是在哪个场景。字幕有错的话，能告诉我你听到的是什么就更好了。



---



## 六、截图

![标题画面](/uploads/cms/366367bf99ccf9fd00baafe1e9330355f6c9cfefd3be300fdae0d5e5237a9467/9908f852971edd35c5698fcd7ed8d2bbfe04f8dcb06cb6d7f065ad872c623634/%E6%A0%87%E9%A2%98%E7%94%BB%E9%9D%A2.jpg "标题画面")

![主菜单](/uploads/cms/4a348c63442d14ebd22dbf4090f07e51230674476ce078922c68b2a9e561875e/9908f852971edd35c5698fcd7ed8d2bbfe04f8dcb06cb6d7f065ad872c623634/%E4%B8%BB%E8%8F%9C%E5%8D%95.jpg "主菜单")

![开场动画](/uploads/cms/e5a569648611eb2f3efae81ea3a348d964cce7e2268d638aa643e3a93b1bfa3e/9908f852971edd35c5698fcd7ed8d2bbfe04f8dcb06cb6d7f065ad872c623634/%E5%BC%80%E5%9C%BA%E5%8A%A8%E7%94%BB.jpg "开场动画")

![拉美西斯](/uploads/cms/37a103b7e52463369343113463f739907acddf7e8b2d2532cd1694ec86e65b03/9908f852971edd35c5698fcd7ed8d2bbfe04f8dcb06cb6d7f065ad872c623634/%E6%8B%89%E7%BE%8E%E8%A5%BF%E6%96%AF.jpg "拉美西斯")

![物品栏](/uploads/cms/0e07d7abbc4c91dae7c83adfa4d2f5604a85e84fdb184c89a21222f89164441b/9908f852971edd35c5698fcd7ed8d2bbfe04f8dcb06cb6d7f065ad872c623634/%E7%89%A9%E5%93%81%E6%A0%8F.jpg "物品栏")

![世界地图](/uploads/cms/8ad7f5188c810c7587c1f6dba2825a086224737e82c4b0f67988afab68572983/9908f852971edd35c5698fcd7ed8d2bbfe04f8dcb06cb6d7f065ad872c623634/%E4%B8%96%E7%95%8C%E5%9C%B0%E5%9B%BE.jpg "世界地图")



---



## 七、下载地址

[GitHub](https://github.com/jyh9521/PowerSlave-Exhumed-CN/releases)

[Google Drive](https://drive.google.com/drive/folders/1mJVfgAXsQHTqA7aDGo0tyZHkbobKzmWl?usp=sharing)

[百度网盘](https://pan.baidu.com/s/1q_pz7Tc0GqMrlZSSkdVFHQ?pwd=blfy) 提取码：blfy

[夸克网盘](https://pan.quark.cn/s/a7f36247a2c9) 提取码：LFCt



---



## 鸣谢

感谢以下项目：

- [思源宋体](https://github.com/google/fonts/tree/main/ofl/notoserifsc)：小号字和字幕。
- [站酷庆科黄油体](https://github.com/google/fonts/tree/main/ofl/zcoolqingkehuangyou)：大号字。
- [libtheora 和 libogg](https://www.theora.org/)：给过场动画加字幕。
- [zlib](https://zlib.net/)：读写图片。

## 版权与开源声明

本项目为非官方简体中文汉化补丁，不包含游戏本体，请先购买[正版游戏](https://store.steampowered.com/app/1678430/)。工具代码采用 MIT 许可证，译文和中文 LOGO 采用 CC BY-SA 4.0，字体遵循各自的许可证。中文 LOGO 的设计仿照原版，原版 LOGO、游戏本体及相关素材的版权归各自权利人所有。

祝各位玩得开心。
