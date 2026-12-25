---
title: 《电子世界争霸战 2.0》简体中文汉化补丁
date: 2026-12-23
description: |-
  > TRON 2.0 Simplified Chinese Patch
  > 《电子世界争霸战 2.0》简体中文汉化补丁
  > 基于 Killer App Mod 1.1b
resourceFolder: chinesetranslationpatch/tron-2.0-cn
cover: /uploads/cms/6761690a6784d2bec74d1cedbdfab0a6eb09868a7589579faecf0ebdeaf2f7b0/%E5%B0%81%E9%9D%A2%E5%9B%BE.webp
tags:
  - 汉化
  - 游戏
pinned: false
gameSlug: tron-2-0
---

## 一、关于游戏

《电子世界争霸战 2.0》（TRON 2.0）是 Monolith Productions 开发、2003 年推出的第一人称射击游戏，和《无人永生》出自同一家工作室。

游戏接的是 1982 年电影《电子世界争霸战》的故事：主角杰特·布拉德利是艾伦·布拉德利的儿子，他被数字化以后送进了电脑世界，在里面扔光盘、骑光轮，顺便收拾一堆被腐化的程序。

武器、技能和升级全都套着一层计算机的皮：技能叫“子程序”，要装进有限的内存里；升级是升版本号，从 v0.0.0 一路往上涨；开门要先搞到权限。

Steam 上目前在售的[《TRON 2.0》](https://store.steampowered.com/app/327740/)就是当年的原版，支持五种语言，没有中文。



---



## 二、项目背景

开始汉化之前肯定还是路径依赖，先去找现代化补丁。

这游戏的选择很明确，就是社区做的 [Killer App Mod](https://tron.hirnschwund.net/)，宽屏支持、多人游戏和一大堆修复都在里面。所以这次的汉化做成了它的一个插件，单独一个资源包，不去改它本身的文件。

引擎还是老朋友 LithTech，毛病也还是那些老毛病：文本按单字节处理，根本不认识汉字，换行也只会在空格的地方换。

做《无人永生》的时候走的是 GDI 那条路，结果文字一多就掉帧，这次没有再走。中文字形直接做成引擎自己的贴图字体，再让引擎在内存里学会认 GB2312，换行也按中文的规则重写了：不会把词语拆成两半，行首不会冒出逗号句号，最后一行也不会孤零零剩下一两个字。

剩下的时间基本都花在了图片字和各种莫名其妙的老 bug 上……



---



## 三、汉化内容

- 文本：界面、字幕、任务目标、帮助文件、游戏内邮件、制作人员名单，一共 5122 条，全部处理完毕，其中 851 条是人名、代号这类不需要翻译的，保留了原文。
- 图片：片头字幕、实验室里的屏幕和标牌、海报、暂停画面、读取画面、提示图标，一共 65 张，全部抠掉英文、补回底图以后按原来的风格重画。
- 启动器：按钮、选项、说明和报错说明。
- 帮助手册：游戏自带的两本手册也全部翻译了，包括目录、索引和 11 张插图，在启动器里点“帮助”就能看。

存档名也可以直接用中文输入法打，不过玩家档案名还是只能用英文和数字，这是游戏本身的限制。

游戏语音、模组管理器、独立服务器程序，以及引擎启动失败时的报错也还是英文，这些不在插件能管到的范围里。

人名和术语的翻译可以参考[名词表](https://github.com/jyh9521/TRON-2.0-CN/blob/main/locales/zh-CN/GLOSSARY.md)。



---



## 四、顺便修了一些东西

汉化过程中撞上了不少原版和补丁自己的问题，能修的就顺手一起修了：

- 界面太小：生命、能量、武器这些界面是按固定像素画的，分辨率越高就越小，在 4K 下基本要拿放大镜看。现在会跟着画面等比例放大，贴图也重做了高清的。
- 升级界面点不准：宽屏下圆盘按高度缩放，点击范围却按宽度缩放，鼠标得挪到图标外面才有反应，已修复。
- 分辨率被重置：宽屏下打开游戏里的“显示”选项再退出，分辨率会变成 640×480，已修复。
- F12 截图：原版要求管理员权限，Steam 的截图和游戏内界面都用不了，安装器会把这个要求去掉。另外还有个普通按键会让 Steam 误截图，也一起改了。
- 载入关卡时出错：关卡结束时引擎会把还在用的音乐文件提前回收，运气不好就崩溃。
- 退出游戏时崩溃：同样是引擎的老毛病。
- 主菜单人物黑脸：在性能选项里关掉“动态光源”以后，主菜单里扔光盘的人物会整张脸变黑，现在开着关着都正常。
- 字幕和消息：字幕改成了居中，宽屏下连续出现的消息也不会再跑到画面外面。
- 单人关卡里的小错误：没显示出来的消息、漏发的构建点数、没有声音的开关、写错的标牌等等，一共 37 处，游戏难度没有改动。

因为 Killer App 不允许修改以后二次分发，所以并没有对 Killer App 进行改动，只是单纯从汉化能修复到的角度尽量去修复了。

### 关于帧率

帧率默认限制在 99 帧。

原因在于超过 99 帧可能会导致遭遇敌人的时候猛烈掉帧。

引擎其实自带帧率限制，但是它把时间算错了，游戏运行大概 100 秒以后就形同虚设，所以我换成了自己写的，这次是真的能限制住……大概……

想改成别的数值的话，在启动器的“选项”里找到命令行，填上 `+MaxFPS 144` 的参数即可。



---



## 五、安装和卸载

### 适用版本

目前仅支持 Steam 版加 Killer App Mod 1.1b，GOG 版和光盘版没有经过测试。

需要的两个补丁都可以在 [Killer App Mod 的下载页](https://tron.hirnschwund.net/patches/)找到：

- 非官方补丁 1.042：`tron-update_v1x042ceng.exe`
- Killer App Mod 1.1b：`ka_mod_v1x1b_sfx.exe`

### 安装步骤

顺序很重要，请务必按顺序来：

1. 从 Steam 安装游戏，启动一次原版，然后退出。
2. 关闭 Steam 客户端。
3. 安装非官方补丁 1.042。
4. 安装 Killer App Mod 1.1b，语言选英语。
5. 运行汉化安装器，确认游戏目录以后点「安装」。
6. 照常从 Steam 启动，在启动器里点「开始游戏」。

1.042 必须装在 Killer App Mod 前面，装好 Killer App Mod 以后就不要再装它了。

本人<span data-text-color="#dc2626" data-text-size="">仅对</span>汉化补丁负责，非官方补丁或者 Killer App 安装时出现的任何问题，<span data-text-color="#dc2626" data-text-size="">请不要问我</span>，我绝对不会回答。

安装器这次做成了和游戏差不多的霓虹风格\~

![安装器](/uploads/cms/1a89ef0dc815d8c83a34d683bbcc76efd93719d27b0300030222e40bcabf6395/475687aeb793278a22484c0350011d128f849581b6c6da3c4b03665a2c18a524/%E5%AE%89%E8%A3%85%E5%99%A8.png "安装器")

安装器只有一个 exe，不需要另外装任何运行库。它会自己寻找游戏目录，如果没找到或者找错了，可以点「浏览」手动选择。

它还会分别检测 1.042 和 Killer App Mod 有没有装好，少装了或者顺序装反了，都会直接告诉你该补哪一步，不会让你稀里糊涂地装下去。

### 卸载汉化

再运行一次安装器，点「卸载」即可，启动器、手册和被改过的设置都会还原。

### 几个可能遇到的问题

- 安装 Killer App Mod 的时候窗口<span data-text-color="#dc2626" data-text-size="">卡住</span>不动：如果你开着 Wallpaper Engine，请把它退出，安装就会自己继续，不要急着结束安装程序。
- 安装器没有签名，可能会被 Windows 或者杀毒软件拦截。如果有疑虑，可以去 GitHub 审阅源码以后自己构建。
- 用 Steam 验证过文件完整性以后，启动器和手册会变回英文，再运行一次安装器，点「修复」就行。



---



## 六、已知问题

### 1. 载入关卡时可能卡死

我在测试的时候遇到过从“程序整合”进入“光轮竞技场”时卡死的情况。后来找到了两处引擎的毛病并且修掉了，反复载入了几百次都没有再出错，但是当时那种卡死我没能重现出来，所以不能打包票会不会卡死。

### 2. 从模组管理器直接开始游戏，可能不是中文

请始终从启动器进入游戏。

### 3. 部分关卡的贴图错位、模型闪烁

原版就这样，要改关卡模型才能修，没有动。

### 问题反馈

遇到漏翻、错字、文字显示不全、卡死之类的问题，可以到 [GitHub Issues](https://github.com/jyh9521/TRON-2.0-CN/issues) 或者[哔哩哔哩](https://space.bilibili.com/10119)告诉我。

最好带上截图，写清楚汉化版本、分辨率和所在的关卡，卡死的话再说一下卡死之前在干什么。



---



## 七、截图

![启动器](/uploads/cms/31170cee65eb21df17c89db97a56d04deb8df0e4aede17efa1ac861cb8c5b8e9/%E5%90%AF%E5%8A%A8%E5%99%A8.png "启动器")

![帮助文档](/uploads/cms/d8bd28626b4e411e1520eaa73d42d25ee9e85bad956f1f973078bc8176341b12/%E5%B8%AE%E5%8A%A9%E6%96%87%E6%A1%A3.png "帮助文档")

![主菜单](/uploads/cms/29b3afb73edc2e0cc69cf43999f94ade8cf8aef08520b025ad9d1d7b3fb17407/475687aeb793278a22484c0350011d128f849581b6c6da3c4b03665a2c18a524/20261223100527_1.jpg "主菜单")

![过场动画字幕](/uploads/cms/0bd888840e5847aecf905af38a243959c6f0fc138ec149c3d1ba0c6cd897507c/475687aeb793278a22484c0350011d128f849581b6c6da3c4b03665a2c18a524/20261223100640_1.jpg "过场动画字幕")

![帮助文档](/uploads/cms/5f8c2f0a3c11986360237ff8931af39387c9f22b83bc3bbdef5a3d9e569fee46/475687aeb793278a22484c0350011d128f849581b6c6da3c4b03665a2c18a524/20261223100656_1.jpg "帮助文档")

![游戏内字幕1](/uploads/cms/92385abb5742f84179f7b0d085ddd73f539bd7a185c7d76c4d10a3c4dc7abdb3/475687aeb793278a22484c0350011d128f849581b6c6da3c4b03665a2c18a524/20261223100821_1.jpg "游戏内字幕1")

![游戏内字幕2](/uploads/cms/ad3fd017a0953097dee39c858dc5b2d4490163673857d1317ae8a4542a150c8b/475687aeb793278a22484c0350011d128f849581b6c6da3c4b03665a2c18a524/20261223100927_1.jpg "游戏内字幕2")

![升级界面](/uploads/cms/f6b7a015488f76dd8f107a409608aea5e86d43d6072b6170c010ac4f4debaca7/475687aeb793278a22484c0350011d128f849581b6c6da3c4b03665a2c18a524/20261223101014_1.jpg "升级界面")



---



## 八、下载地址

[GitHub](https://github.com/jyh9521/TRON-2.0-CN/releases)

[Google Drive](https://drive.google.com/drive/folders/1d51_PZ_eXV2890_TfUbRxj1Ik1g7rjD6?usp=sharing)

[百度网盘](https://pan.baidu.com/s/1X8B9O9LCci9JDtPZfq9THQ?pwd=blfy) 提取码：blfy

[夸克网盘](https://pan.quark.cn/s/52a6cfbbf921) 提取码：35sk

本汉化补丁免费发布，不包含游戏本体，请先购买[正版游戏](https://store.steampowered.com/app/327740/)。



---



## 鸣谢

感谢以下项目：

- [Killer App Mod](https://tron.hirnschwund.net/)：LDSO 制作的现代化补丁，没有它就没有这个汉化。
- [霞鹜漫黑](https://github.com/lxgw/LxgwMarkerGothic)：游戏内的中文字体。
- [站酷庆科黄油体](https://github.com/google/fonts/tree/main/ofl/zcoolqingkehuangyou)、[WD-XL 滑油字](https://github.com/google/fonts/tree/main/ofl/wdxllubrifontsc)、[龙藏体](https://github.com/google/fonts/tree/main/ofl/longcang)、[思源黑体](https://github.com/google/fonts/tree/main/ofl/notosanssc)、[思源宋体](https://github.com/google/fonts/tree/main/ofl/notoserifsc)：图片、启动器和安装器里的中文。

## 版权与开源声明

本项目为非官方简体中文汉化补丁，与 Disney、Monolith Productions 等权利方无任何隶属关系。工具代码采用 MIT 许可证，译文采用 CC BY-SA 4.0，字体遵循 SIL Open Font License 1.1，详见[第三方说明](https://github.com/jyh9521/TRON-2.0-CN/blob/main/THIRD_PARTY.md)。游戏本体及相关素材的版权归各自权利人所有。

请勿将本补丁用于倒卖、付费整合包等任何商业用途。

祝各位玩得开心。
