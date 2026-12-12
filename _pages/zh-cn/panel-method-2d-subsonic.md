---
layout: personal
page_id: panel-method-2d-subsonic
lang: zh-cn
title: 二维亚声速面元法
description: 控制方程、坐标变换、源面元影响与线性系统组装。
permalink: /research/panel-method/2d-subsonic/
nav: false
parent_url: /research/panel-method/
parent_title: 面元法材料整理
math: true
reading: true
lang-exclusive:
  - zh-cn
english_index: /research/panel-method/
---

为了简单起见我们这里只考虑不产生升力的情形，也就是不会加上kutta条件，在每个面板上只放置源而不考虑涡。同时强制要求图形是封闭的。

首先简化问题，只考虑远方来流为$$\vec{V}_\infty=(1,0)^T$$ ，即攻角$$\alpha=0$$ 时候，对于二维表面$$\partial\Omega$$ ,我们的势函数$$\Phi$$ 满足的方程形式应该为

$$
\begin{cases}\beta^2\partial_x^2\Phi+\partial_y^2\Phi = 0\quad\mathbb{R}^2\backslash\Omega\\\vec{\eta}\cdot\nabla\Phi=0\quad\partial\Omega\end{cases}\qquad\beta=\sqrt{1-M_\infty^2}
$$

当$$\alpha\ne0$$ 时候可以先旋转得到$$\alpha=0$$ 的情形
考虑变量代换（也是图形伸缩）$$\Psi(x,y) = \Phi(x,y/\beta)$$ 则 $$\Omega_\beta = \{x,y\Bigl|(x,y/\beta)\in\Omega\}$$ 可见：

$$
\partial_x^2\Psi+\partial_y^2\Psi=0\quad\mathbb{R}^2\backslash\Omega_\beta
$$

 根据对$$\Psi$$做面元法的逻辑，我们将会要考虑$$\Psi$$有如下形式：

$$
\Psi(g) = \int_{\partial\Omega_\beta}\sigma(g')\kappa(g,g')\,ds(g')\qquad\kappa(g,g')=\frac{-1}{2\pi}\log|g-g'|
$$

 于是自然的，回到远来的坐标系下，我们要考虑$$\Phi$$ 的形式为

$$
\Phi(g)=\int_{\partial\Omega}\sigma(g')\kappa_\beta(g,g')\,ds(g')\qquad\kappa_\beta(g,g')=\frac{-1}{2\pi}\log\sqrt{(x-x')^2+\beta^2(y-y')^2}
$$

同时注意到其梯度也有性质（当$$g'$$固定时候):

$$
\begin{cases}\partial_x\kappa_\beta(g,g') = \partial_x\kappa(g_\beta,g_\beta')\\ \partial_y\kappa_\beta(g,g') = \beta\partial_y\kappa(g_\beta,g_\beta')\end{cases} \qquad g_\beta=\text{diag}\{1,\beta\}g,\quad g_\beta'=\text{diag}\{1,\beta\}g'
$$

所以说面元法的逻辑总体来讲和之前一样: 将$$\partial\Omega$$ 离散化为诸多面元$$\partial\Omega=\cup_{i=1}^N P_i$$ 则假设$$\sigma$$在各个面元上为常值$$\sigma_j$$ 则可以近似认为

$$
\Phi(g) = \sum_{j=1}^N\sigma_j\int_{P_j}\kappa_\beta(g,g')\,ds(g')
$$

我们考虑利用先前不可压缩时候，计算下面两个式子的计算方法：

$$
\int_P\kappa(g,g')\,ds(g'),\qquad\int_P\nabla\kappa(g,g')\,ds(g')
$$

来计算一个面元P上遍布$$\beta-$$源对于一个点g处势函数与速度场的影响/贡献大小。

$$
\int_P\kappa_\beta(g,g')\,ds(g') = \int_P\kappa(g_\beta,g_\beta')\,ds(g')=\int_{P_\beta}\kappa(g_\beta,g_\beta')\,ds(g_\beta')\cdot\frac{ds(g')}{ds(g_\beta')}=\int_{P_\beta}\kappa(g_\beta,g_\beta')\,ds(g_\beta')\cdot\frac{|P|}{|P_\beta|}
$$

$$
\begin{aligned}\int_P\nabla\kappa_\beta(g,g')\,ds(g') &= \int_P\text{diag}\{1,\beta\}\nabla\kappa(g_\beta,g_\beta')\,ds(g')=\text{diag}\{1,\beta\}\int_{P_\beta}\nabla\kappa(g_\beta,g_\beta')\,ds(g_\beta')\cdot\frac{ds(g')}{ds(g_\beta')}\\&=\text{diag}\{1,\beta\}\int_{P_\beta}\nabla\kappa(g_\beta,g_\beta')\,ds(g_\beta')\cdot\frac{|P|}{|P_\beta|}\end{aligned}
$$

当上面两个式子的计算不成问题之后，我们拼出矩阵和向量

$$
M^\beta:M_{ij}^\beta = \vec{\eta_i}\cdot\int_{P_j}\nabla\kappa_\beta(g_i,g')\,ds(g')\qquad \vec{b}:b_i=\vec{V}_\infty\cdot\vec{\eta}_i
$$

 其中$$g_i$$ 是$$P_i$$ 的控制点。求解各个面元上的$$\beta-$$源强度$$\sigma_i$$

$$
M^\beta\vec{\sigma}=\vec{b}
$$

于是每个面元控制点$$g_i$$处速度即为

$$
\nabla\Phi(g_i)=\vec{V}_\infty+\sum_j\sigma_j\int_{P_j}\nabla\kappa_\beta(g_i,g')\,ds(g')
$$

计算压力系数

$$
C_p(g_i) = 1-\frac{|\nabla\Phi(g_i)\cdot\tau_i|^2}{|\vec{V_\infty}|^2}
$$
