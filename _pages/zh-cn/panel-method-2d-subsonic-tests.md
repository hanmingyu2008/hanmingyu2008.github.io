---
layout: personal
page_id: panel-method-2d-subsonic-tests
lang: zh-cn
title: 圆柱／椭圆柱亚声速面元法解析解
description: 用于二维亚声速面元法代码对照测试的解析样例。
permalink: /research/panel-method/2d-subsonic/test-cases/
nav: false
parent_url: /research/panel-method/
parent_title: 面元法材料整理
math: true
reading: true
lang-exclusive:
  - zh-cn
english_index: /research/panel-method/
---

本文档给出一个可用于验证二维亚声速面元法代码的解析测试样例。该样例对应的控制方程为  

$$
\beta^2 \frac{\partial^2 \Phi}{\partial x^2}+\frac{\partial^2 \Phi}{\partial y^2}=0,\qquad 0<\beta\le 1,
$$

远方来流速度为 

$$
\nabla \Phi_\infty=(1,0),
$$

物面边界条件为无穿透条件:

$$
\nabla \Phi\cdot \vec{\eta}=0.
$$

这里$$\Phi$$ 是总速度势。换成扰动势$$\phi=\Phi-x,$$则速度关系为

$$
\Phi_x=1+\phi_x,\qquad \Phi_y=\phi_y.
$$

因此物面无穿透条件应写成

$$
(1+\phi_x,\phi_y)\cdot \vec{\eta}=0.
$$

---

## 1. 问题设定：椭圆柱绕流

考虑物体边界为椭圆

$$
\partial\Omega:\qquad\frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\qquad a>0,b>0.
$$

远方来流为$$(u_\infty,v_\infty)=(1,0).$$

总速度势 $$\Phi$$ 满足

$$
\begin{cases}\beta^2\Phi_{xx}+\Phi_{yy}=0\qquad\Omega^c\\\nabla\Phi\cdot\vec{\eta}=0\qquad\partial\Omega\\\nabla\Phi\to(1,0)^T\qquad r\to\infty\end{cases}
$$

椭圆可以参数化为

$$
x=a\cos\theta,\qquad y=b\sin\theta,\qquad 0\le \theta<2\pi.
$$

未归一化外法向量可取为

$$
\tilde\eta=\left(\frac{\cos\theta}{a},\frac{\sin\theta}{b}\right).
$$

如果需要单位外法向量，则

$$
\vec{\eta}=\frac{\left(\dfrac{\cos\theta}{a},\dfrac{\sin\theta}{b}\right)}{\sqrt{\dfrac{\cos^2\theta}{a^2}+\dfrac{\sin^2\theta}{b^2}}}.
$$

---

## 2. 引入复变函数方法

引入复变量$$\zeta=x+i\beta y.$$  若 $$F(\zeta)$$ 是解析函数，并令

$$
\Phi(x,y)=\operatorname{Re} F(\zeta),
$$

则$$\Phi$$自动满足

$$
\beta^2\Phi_{xx}+\Phi_{yy}=0.
$$

记

$$
W(\zeta)=\frac{dF}{d\zeta}.
$$

则速度可以表示为

$$
u=\Phi_x=\operatorname{Re}W,v=\Phi_y=-\beta\operatorname{Im}W.
$$

---

## 3. 椭圆柱的复速度公式

定义

$$
A=\frac{a+\beta b}{2},\qquad B=\frac{a-\beta b}{2}.
$$

使用映射

$$
\zeta=A w+\frac{B}{w}.
$$

当$$|w|=1$$ 且$$w=e^{i\theta}$$ 时，有

$$
\zeta=Aw+\frac{B}{w}=a\cos\theta+i\beta b\sin\theta,
$$

对应物理平面中的椭圆边界

$$
x=a\cos\theta,\qquad y=b\sin\theta.
$$

实际上，这个变换$$\zeta=f(w)$$给出的是椭圆外部与$$U=\{|w|>1\}$$即单位圆外部的共形映射。具体证明方法稍微繁琐,而且需要用到关键性质$$|A|>|B|$$:

1. $$f'(w)=A-Bw^{-2}$$在$$|w|>1$$上确实不为0,所以映射局部共形

2. f是单射:

$$
f(w_1)=f(w_2)\Rightarrow |w_1w_2|=|\frac{B}{A}|
$$

3. 边界对应:

$$
|w|=1\Rightarrow\zeta=f(w)\in\partial\Omega
$$

$$
|w|\to\infty\Rightarrow|\zeta|\to\infty
$$

5. f(U)连通，且若有$$\zeta_0\in\partial f(U):|\zeta_0|>1$$: 假设

$$
\{w_n\}:\quad \zeta_n=f(w_n)\to\zeta_0
$$

   * $$|w_n|\to\infty$$则易见$$|\zeta_n|\to\infty$$矛盾

   * $$w_n$$有收敛子列不妨为自身$$w_n\to w_0$$则$$\zeta_0=f(w_0)$$

     * $$|w_0|=1$$则$$|\zeta_0|=1$$矛盾

     * $$|w_0|>1$$则存在$$\rho>0:B(w_0,\rho)\in U$$,由开映射定理$$\zeta_0$$属于开集$$f(B(w_0,\rho))\in f(U)$$即与“边界”矛盾

   这说明f(U)并没有除了$$\partial\Omega$$之外的边界，又由于显然的连通性，知道$$f(U)=\Omega^c$$。

5. 2与4证明了双射故反函数存在且由于1知道反函数全纯所以是共形映射。

再定义

$$
\kappa=\frac{1/a-\beta/b}{1/a+\beta/b}=\frac{b-a\beta}{b+a\beta}.
$$

解析复速度为

$$
W(\zeta)=\frac{w^2-1}{w^2+\kappa}.
$$

物理速度由

$$
u=\operatorname{Re}W,\qquad v=-\beta\operatorname{Im}W
$$

给出。

注意到椭圆外部区域并不简单连通，所以我们需要说明为什么这里的W有原函数F。只需要说明W绕着椭圆一圈的积分为0。

$$
\int_{\partial\Omega} W(\zeta)\,d\zeta=\int_{|w|=1}\frac{w^2-1}{w^2+\kappa}\frac{d\zeta}{dw}\,dw=\int_{|w|=1}\frac{w^2-1}{w^2+\kappa}(A-\frac{B}{w^2})\,dw=0
$$

这里最后一个等号是因为被积函数在$$w=0$$处的Laurrent展开显然没有$$z^{-1}$$项。因此存在在单位圆盘外的解析函数F使得

$$
\frac{d}{d\zeta}F(\zeta)=W(\zeta)
$$

这也就说明上面给出的结果满足控制方程

$$
\beta^2\Phi_{xx}+\Phi_{yy}=0
$$

---

## 4. 解析解满足远场条件

当$$|\zeta|\to\infty$$ 时，由

$$
\zeta=A w+\frac{B}{w},|w|>1
$$

可知

$$
w\sim \frac{\zeta}{A}.
$$

于是

$$
W(\zeta)=\frac{w^2-1}{w^2+\kappa}\to 1.
$$

因此

$$
u=\operatorname{Re}W\to 1,v=-\beta\operatorname{Im}W\to 0.
$$

即

$$
\nabla\Phi\to(1,0),\qquad r\to\infty.
$$

---

## 5. 椭圆边界上的显式速度公式

在椭圆边界上

$$
x=a\cos\theta,\qquad y=b\sin\theta,
$$

解析速度可以直接写成(我算了一遍，应该是没啥问题)

$$
u_s(\theta)=\frac{a\beta(b+a\beta)\sin^2\theta}{b^2\cos^2\theta+a^2\beta^2\sin^2\theta}\quad
$$

$$
\quad v_s(\theta)=-\frac{b\beta(b+a\beta)\sin\theta\cos\theta}{b^2\cos^2\theta+a^2\beta^2\sin^2\theta}
$$

这里下标 $$s$$ 表示 surface，即物面上的速度。

---

## 6. 物面无穿透条件验证

椭圆边界上的未归一化外法向量为

$$
\tilde n=\left(\frac{\cos\theta}{a},\frac{\sin\theta}{b}\right).
$$

显然有

$$
\nabla\Phi\cdot n=0.
$$

即该解析解严格满足物面无穿透边界条件。

---

## 7. 特例: 圆柱

令$$a=b=R.$$则物体边界为圆柱

这时边界上的显式速度公式可以计算得到为:

对点$$x=R\cos\theta,\qquad y=R\sin\theta.$$,表面速度为

$$
u_s(\theta)=\frac{\beta(1+\beta)\sin^2\theta}{\cos^2\theta+\beta^2\sin^2\theta},
$$

$$
v_s(\theta)=-\frac{\beta(1+\beta)\sin\theta\cos\theta}{\cos^2\theta+\beta^2\sin^2\theta}.
$$

切向量取为$$t=(-\sin\theta,\cos\theta),$$则表面切向速度为:

$$
V_t(\theta)=-\frac{\beta(1+\beta)\sin\theta}{\cos^2\theta+\beta^2\sin^2\theta}.
$$

更特殊的,当$$\beta=1$$时,公式退化为不可压圆柱绕流结果:

$$
u_s=2\sin^2\theta,v_s=-2\sin\theta\cos\theta,
$$

$$
V_t=-2\sin\theta,C_p = 1-4\sin^2\theta
$$
