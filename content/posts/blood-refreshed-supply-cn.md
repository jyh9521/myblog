---
title: 《血祭：鲜血焕新》简体中文汉化补丁
date: 2026-12-29
description: |-
  > Blood: Refreshed Supply Simplified Chinese Patch
  > 《血祭：鲜血焕新》简体中文汉化补丁
resourceFolder: chinesetranslationpatch/blood-refreshed-supply-cn
cover: /uploads/cms/6b3bfada751da46c656f1d38441bd077be97d536e1f7532dce0270c8181a1859/ee4e1288ed8e66bf899dd8bb4b579720253fb9860b99563b7101fa3d701468f5/%E5%B0%81%E9%9D%A2%E5%9B%BE.png
tags:
  - 汉化
  - 游戏
  - Old School
pinned: false
gameSlug: blood-refreshed-supply
---

## 一、关于游戏

《血祭》（Blood）是 Monolith Productions 在 1997 年推出的第一人称射击游戏，没错，又是做《无人永生》和《电子世界争霸战 2.0》的那家。

主角凯莱布原本是邪教组织“卡巴尔”的一员，结果被自己侍奉的神切尔诺伯格背叛，丢了性命。多年以后他从坟墓里爬了出来，拎起一把干草叉，开始了他的复仇之旅。

游戏里到处都是恐怖片和恐怖小说的梗，主角一边杀一边讲冷笑话，血浆也是不要钱一样地往外泼。

Steam 上在售的[《Blood: Refreshed Supply》](https://store.steampowered.com/app/3884520/)是 Nightdive Studios 在 2025 年 12 月推出的重制版，除了主战役，还带了三部附加战役：

| 原名 | 译名 | 说明 |
| --- | --- | --- |
| Cryptic Passage | 隐秘通道 | 1997 年的资料片 |
| Death Wish | 死亡之愿 | 原本是玩家制作的知名模组，于2026 年 3 月的免费更新中加入 |
| Marrow | 骨髓 | 重制版新增的战役 |

游戏支持英、法、意、德、西五种语言，没有官方中文。



---



## 二、项目背景

这次运气不错，重制版换成了 Nightdive 自家的 KEX 引擎，宽屏、高分辨率这些都不用操心，也不用先去找现代化补丁了。

文本是现成的，补丁包放进 `mods` 文件夹就能加载，不用改游戏程序，字体把汉字补进去就能显示。

麻烦的还是图片字。

原版的贴图都是九十年代的尺寸，一块招牌往往只有几十个像素宽，有的英文字母只有五六个像素高。英文缩到这么小还能认，汉字缩到这么小就是一团黑。所以小字只能一个点一个点地摆，实在放不下的就换个短点的说法，比如花圈上的“In Loving Memory”，最后只写了“永怀”两个字。

更坑的是，有些东西看着是贴图，其实游戏里显示的是立体模型，只改贴图的话，进了游戏还是英文，所以模型也得一起改。

每次汉化游戏改图都要了老命了……



---



## 三、汉化内容

- 文本：菜单、设置、提示、剧情、角色台词、成就名称和说明，一共 2520 条。
- 过场字幕：70 条，配音保留英文。
- 图片：招牌、海报、墓碑、路牌、标题画面、帮助图、状态栏，一共 133 张，都是擦掉英文、补好底图以后按原来的风格重画的。
- 立体模型：车站的到站牌、花圈、弹药箱、墓碑等，一共 19 个。
- 主菜单标志：重绘成了《血祭：鲜血焕新》。
- 字体：游戏里用到的 9 种字体都补上了汉字。

公司标志和原本就看不清的小字保留了原样。

凯莱布的台词很多是双关和冷笑话，单看文本很容易翻错。比如有一句，单从文本来看，翻译成了“看来我时来运转了”，实际玩的时候才发现，人家说的就是字面意思，是火车真的到站了……

人名和术语的翻译可以参考[名词表](https://github.com/jyh9521/Blood-Refreshed-Supply-CN/blob/main/docs/GLOSSARY.md)。



---



## 四、安装和卸载

### 适用版本

目前只在 Steam 版 3.1.3813 上测试过，GOG 版、Epic 版和其他版本没有测试。

### 安装步骤

这次没有做安装器，直接覆盖就行：

1. 退出游戏，在 Steam 库里右键游戏 → 管理 → 浏览本地文件，打开游戏目录。
2. 解压 `Blood_CN_1.0.1.zip`，把里面的 `mods`、`movie`、`addons` 三个文件夹复制到游戏目录（与 `BloodRefreshedSupply.exe` 同级），提示文件重复时选择“替换”。
3. 从 Steam 启动游戏，看到中文菜单就说明装好了。

游戏语言请保持英语，补丁替换的是英语那一套文本，切到别的语言就看不到中文了。装好以后，设置里的英语会显示成“简体中文”，这是正常的。

### 卸载汉化

1. 退出游戏，删除下面四个文件：
    - `mods\BloodCN.kpf`
    - `addons\Cryptic Passage\BloodCN.kpf`
    - `addons\Death Wish\BloodCN.kpf`
    - `addons\MARROW\BloodCN.kpf`
2. 在 Steam 库里右键游戏 → 属性 → 已安装文件 → 验证游戏文件的完整性，英文字幕会自动下载回来。

### 过场字幕变回英文了怎么办

Steam 更新游戏或者验证完整性以后，过场字幕可能会变回英文，重新覆盖一次就好。



---



## 五、已知问题

### 1. 墙上有些英文没有翻译

比如嘉年华里的 ROTTEN CANDY、SEEING IS BELIEVING 和 FORTUNES。

这些不是一整张图，而是关卡里用单个字母一个一个拼出来的，60 多张地图里都有。想改就得动关卡文件，可能会影响旧存档和联机，所以就保留了英文。

![如图所示](/uploads/cms/5ecef1b10f7d550c04d9b34a2a0c7ceb80a67a6bb3618e503d64f9e1c630c61c/ee4e1288ed8e66bf899dd8bb4b579720253fb9860b99563b7101fa3d701468f5/%E5%AD%97%E6%AF%8D%E6%8B%BC%E8%AF%8D.jpg "如图所示")

### 2. 附加战役列表里的名字是英文

游戏直接显示的是文件夹的名字，没有可以翻译的文本，对照上面的表格看就行。

### 3. 多人游戏没有测试

菜单和提示都翻译了，但是没有实际联机玩过，遇到问题请告诉我。

### 问题反馈

遇到漏翻、错字、文字显示不全之类的问题，可以到 [GitHub Issues](https://github.com/jyh9521/Blood-Refreshed-Supply-CN/issues) 或者[哔哩哔哩](https://space.bilibili.com/10119)告诉我。

最好带上截图，写清楚是哪部战役、哪一关，以及游戏版本。



---



## 六、截图

![启动画面](/uploads/cms/3227b11ec3d245cbd46e0196b10ca51fc591f0eb73e67475c4f1298bc140142a/ee4e1288ed8e66bf899dd8bb4b579720253fb9860b99563b7101fa3d701468f5/%E5%90%AF%E5%8A%A8%E7%94%BB%E9%9D%A2.png "启动画面")

![主菜单](/uploads/cms/a01a568e7b00914c05a8694274f83838b7caed760ce35165170da74a4800070c/ee4e1288ed8e66bf899dd8bb4b579720253fb9860b99563b7101fa3d701468f5/%E4%B8%BB%E8%8F%9C%E5%8D%95.png "主菜单")

![设置界面](/uploads/cms/e9cb3e5f6052a4b1f3fd56e7b3c0433f6ee9e588b32838efa943bff1680ea042/ee4e1288ed8e66bf899dd8bb4b579720253fb9860b99563b7101fa3d701468f5/%E8%AE%BE%E7%BD%AE%E7%95%8C%E9%9D%A2.png "设置界面")

![开场动画字幕](/uploads/cms/a38dd37923a1f70246969860d1d27e847e8f595bb30c9e826db2f2e7d641d081/ee4e1288ed8e66bf899dd8bb4b579720253fb9860b99563b7101fa3d701468f5/%E5%BC%80%E5%9C%BA%E5%8A%A8%E7%94%BB%E5%AD%97%E5%B9%95.png "开场动画字幕")

![车站售票处](/uploads/cms/b0b0246185137efc9f2d871001492d0dca0b69ff67bba472c56903302dac5a07/ee4e1288ed8e66bf899dd8bb4b579720253fb9860b99563b7101fa3d701468f5/%E8%BD%A6%E7%AB%99%E5%94%AE%E7%A5%A8%E5%A4%84.png "车站售票处")

![海报](/uploads/cms/fe065f4d6fd52c2433d2b5566890c368ace8b8c196469216fe1be48231364ef4/ee4e1288ed8e66bf899dd8bb4b579720253fb9860b99563b7101fa3d701468f5/%E6%B5%B7%E6%8A%A5.png "海报")

![员工必须洗手](/uploads/cms/39cff552b1adf8962e441f9d110b4a85cf60f6d8822f0d557f2fdd8b7031f5bd/ee4e1288ed8e66bf899dd8bb4b579720253fb9860b99563b7101fa3d701468f5/%E5%91%98%E5%B7%A5%E5%BF%85%E9%A1%BB%E6%B4%97%E6%89%8B.png "员工必须洗手")

![《死亡之愿》片头字幕](/uploads/cms/9cd94fdf510197f026fa05a3126b9211780614bdb2dd95e068b85c1d294fff60/ee4e1288ed8e66bf899dd8bb4b579720253fb9860b99563b7101fa3d701468f5/%E6%AD%BB%E4%BA%A1%E4%B9%8B%E6%84%BF%E7%89%87%E5%A4%B4%E5%AD%97%E5%B9%95.png "《死亡之愿》片头字幕")

![《骨髓》标题画面](/uploads/cms/84b0464021842aee30ee6301557d54f99f972c34ef0c5251d9b6c16ffdee006c/ee4e1288ed8e66bf899dd8bb4b579720253fb9860b99563b7101fa3d701468f5/%E9%AA%A8%E9%AB%93%E6%A0%87%E9%A2%98%E7%94%BB%E9%9D%A2.png "《骨髓》标题画面")



---



## 七、下载地址

[GitHub](https://github.com/jyh9521/Blood-Refreshed-Supply-CN/releases)

[Google Drive](https://drive.google.com/drive/folders/1al6f6FiWK8UGCkb9UbEABQPZ_d6tYKmv?usp=sharing)

[百度网盘](https://pan.baidu.com/s/1IXDQPrLd3ZDDPNzqfuqWBg?pwd=blfy) 提取码: blfy

[夸克网盘](https://pan.quark.cn/s/a83629125e65) 提取码：nAKM

本汉化补丁免费发布，不包含游戏本体，请先购买[正版游戏](https://store.steampowered.com/app/3884520/)。



---



## 鸣谢

- Monolith Productions 和 Nightdive Studios：一个做出了这款游戏，一个让它在现代系统上重新活了过来。
- [思源黑体](https://github.com/google/fonts/tree/main/ofl/notosanssc)、[思源宋体](https://github.com/google/fonts/tree/main/ofl/notoserifsc)、[站酷庆科黄油体](https://github.com/google/fonts/tree/main/ofl/zcoolqingkehuangyou)、[站酷小薇体](https://github.com/google/fonts/tree/main/ofl/zcoolxiaowei)、[站酷快乐体](https://github.com/google/fonts/tree/main/ofl/zcoolkuaile)、[马善政毛笔楷书](https://github.com/google/fonts/tree/main/ofl/mashanzheng)、[龙藏体](https://github.com/google/fonts/tree/main/ofl/longcang)、[霞鹜漫黑](https://github.com/lxgw/LxgwMarkerGothic)、[霞鹜文楷 GB](https://github.com/lxgw/LxgwWenkaiGB)、[缝合像素字体](https://github.com/TakWolf/fusion-pixel-font)：游戏和图片里的中文。

## 版权与开源声明

本项目为非官方简体中文汉化补丁，与游戏的开发商和发行商无任何隶属关系。工具代码采用 MIT 许可证，译文采用 CC BY-SA 4.0，字体遵循 SIL Open Font License 1.1。游戏本体及相关素材的版权归各自权利人所有。

请勿将本补丁用于倒卖、付费整合包等任何商业用途。

祝各位玩得开心。
