---
title: Denial 如何运作
weight: 110
prev: logo
---

Denial、Droidloom 以及整套技术栈都由一个人设计和主导：我，Doctor Logix。
这一页说明项目如何运作，以及为什么这样运作。

## 一个方向

Denial 和 Droidloom 的每个决定都经过我：做什么、怎么做、长什么样、哪些不做。
这是有意为之。只有当一个人把握全局时，桌面才会像一个完整的产品，
而这种一致性正是大家喜欢它的重要原因。

所以核心部分不设共同维护者，这是设计使然；Denial 和 Droidloom 也都不接受拉取请求。
[Denial](https://github.com/denialwm/denial/blob/HEAD/CONTRIBUTING.md) 和
[Droidloom](https://github.com/denialwm/droidloom/blob/HEAD/CONTRIBUTING.md)
的贡献说明解释了原因，以及可以怎样帮忙。

## 项目开放的地方

硬件是我需要别人帮忙的地方。Linux Perpetua 和 Phonewave 接受设备移植的拉取请求，
由拥有这台手机或平板的人提交，已经有二十多人提交过。他们的提交保留他们自己的名字。
Linux Perpetua 的[贡献指南](https://github.com/denialwm/linux-perpetua/blob/HEAD/.github/CONTRIBUTING.md)
说明了具体做法。

## 请求是想法

每个 issue、每个请求都会被阅读。有些按原样实现，有些换一种方式实现，
有些因为不符合 Denial 的方向而被婉拒。被婉拒的想法，放在别的项目里也可能是好想法。

有些请求出于原则会被婉拒：

- 属于另一个桌面的协议和集成，例如 KDE 或 GNOME 自己的。
  Denial 遵循不绑定特定桌面的标准（wayland-protocols、freedesktop 规范和门户），
  只在尚无标准的地方添加自己的扩展。
- 已有标准工具做得很好的功能。

## 没有承诺

Denial 是自由软件，不附带任何承诺：没有支持合同，没有截止日期，路线图上也没有日期。
我做它是因为我热爱它，这也是它保持好品质的原因。有些日子我会休息，回复可以等一等。

通过 GitHub Sponsors 或 Ko-fi 赞助是一份感谢，用于测试硬件、镜像和开发时间。
它买不到功能、优先级或承诺。
