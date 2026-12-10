---
title: dsh-bpm：为制谱而生的分析器
published: 2026-12-10T13:00:35.248Z
abbrlink: '48534'
category:
  - 项目
draft: false
pinned: false
---





# 开头

仓库地址：https://github.com/Catwb/dsh-bpm

npm地址：https://www.npmjs.com/package/dsh-bpm

# 介绍

https://catwb.github.io/dsh-bpm/

↑我认为上面已经能展示很多东西了。

一般数据看给出的报告里面的第一部分`制谱核心参数`即可。给出的推荐BPM，推荐偏移算是制谱的核心要素了。对于一般变速曲也可以正常识别。

:::box{color="blue" title="示例"}
对 `bpm=bpm+1`来说，开头100，结尾300，这个插件已经能测到开头107，结尾300，感觉已经是这个插件的极限了hhh。
:::

给出的推荐偏移是按照波形图第一个峰所在的时间给的，当然不一定是在制谱过程中能**听到**的或者说想采的第一个音，所以给出了波形图可以看大致范围。

这个插件是轻量化的，纯nodejs环境运行，有人推荐我用python，不用的原因是那样需要做很多前置环境，`dsh-timing`就是这样的一个插件，创建环境后总计占用200MB空间，但我并没有否定这个插件，相反他的做的比我更好更详细，如果需要更详细的报告可以用这个插件。
