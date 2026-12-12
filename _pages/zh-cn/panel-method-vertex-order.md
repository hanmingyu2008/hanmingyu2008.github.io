---
layout: personal
page_id: panel-method-vertex-order
lang: zh-cn
title: 为何二维面元法要求顶点“逆时针”排列
description: 控制点处的内外侧极限、外法向选取与顶点排列顺序。
permalink: /research/panel-method/2d-subsonic/vertex-order/
nav: false
parent_url: /research/panel-method/
parent_title: 面元法材料整理
math: true
reading: true
lang-exclusive:
  - zh-cn
english_index: /research/panel-method/
---

[二维亚声速面元法]({{ '/research/panel-method/2d-subsonic/' | relative_url }}) 这个是使用二维不可压缩面元法的影响因子函数，快速写出亚音速面元法的方法。

但是对于其中刚度矩阵$$M^\beta$$ 的拼接，上面对角元的计算: 

$$
M_{ii}^\beta=\vec{\eta}_i\cdot\int_{P_i}\nabla\kappa_\beta(g_i,g')\,ds(g')=\vec{\eta}_i\cdot\int_{P_i^\beta}\text{diag}\{1,\beta\}\nabla\kappa(g_\beta^i,g_\beta')\,ds(g_\beta')\cdot\frac{|P_i|}{|P_i^\beta|}
$$

其中$$g_i$$ 是面元$$P_i$$ 的中心点/控制点。因此$$g_\beta^i$$ 为形变后面元$$P_i^\beta$$ 的中心点/控制点。

所以关键问题还是回到了不可压缩面元法中也遇到过的问题: 对于面元P的控制点m，如何计算:

$$
\int_P\nabla\kappa(m,g')\,ds(g')
$$

事实上，取$$m=m^+$$（即从外部逼近控制点）和取$$m=m^-$$（即从内部逼近控制点）的结果是不一样的。而因为我们考虑的是外部问题，所以自然是取$$m=m^+$$ 。为此，判断哪一边是外向十分重要。

而为了方便判断哪一边是外向，我们只好要求顶点以逆时针排列了。类似的，对于三维面元法，我们也会要求每一个面元的顶点（从外部看）以逆时针顺序排列。
