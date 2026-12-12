---
layout: personal
page_id: translation-applied-mathematics
lang: zh-cn
title: 应用数学不是第一次面对机器
description: Denys Dutykh 原作，韩明宇译。刊载于同文馆 Tongwen，讨论人工智能时代应用数学的发展与验证、确认标准。
permalink: /interests/languages/english/translations/applied-mathematics-has-met-the-machine-before/
nav: false
parent_url: /interests/languages/english/translations/
parent_title: 英语译作目录
math: true
reading: true
lang-exclusive:
  - zh-cn
english_index: /interests/languages/english/translations/
---

原文：[Applied mathematics has met the machine before](https://proofsandprompts.com/2026/09/28/applied-mathematics-has-met-the-machine-before/)  
作者：[丹尼斯·杜特赫（Denys Dutykh）](https://www.denys-dutykh.com/)（哈利法科技大学数学系副教授）  
来源：Proofs and Prompts，2026 年 9 月 28 日  
译者：韩明宇  
刊载：北京大学学生翻译协会公众号“同文馆 Tongwen”（[公众号原刊](https://mp.weixin.qq.com/s/PmSqi_mEM5hWU69GNUr4kw)）

## 译者导言

人工智能模型的数学能力在不断进步：早些时候有时还分不清“3.9 和 3.11 哪个更大”，如今已能解答数学竞赛试题，并开始参与解决一些有研究价值的数学问题。这些进展近来引发了关于数学研究、数学教育以及数学专业学生未来的大量探讨，互联网上也涌现出许多富有见地和思想深度的分析。

作为计算数学专业的学生，我在阅读相关讨论时注意到，许多文章主要从基础数学或纯数学研究的角度出发。那么，计算数学、统计学等与应用紧密相连的领域，又将受到怎样的影响？对于日常工作围绕模型、方程和代码展开的研究者而言，人工智能意味着什么？这些也是我希望进一步了解的问题。

丹尼斯·杜特赫（Denys Dutykh）教授的这篇文章提供了一位应用数学研究者的观察。作者回顾了应用数学与计算工具共同演进的历史，并讨论人工智能对应用数学家三项看家本领——科学编程、应用领域研究与数学证明——的影响。他的态度总体乐观，同时强调在使用这些工具时仍须坚守一贯的“验证与确认”（verification and validation）标准。经杜特赫教授授权，我将本文译为中文，希望为关心应用数学的同学和读者提供一份参考，也为相关讨论补充一个视角。

本文英文短版于 2026 年 9 月 28 日发表于博客平台 *Proofs and Prompts*（9 月 5 日收稿）：  
https://proofsandprompts.com/2026/09/28/applied-mathematics-has-met-the-machine-before/

作者个人主页上另有一篇内容更详尽的完整版长文：  
https://www.denys-dutykh.com/blog/applied-mathematics-has-met-the-machine-before

## 作者前言

***声明。*** 本文的构思、结构与观点均属我本人，依据我自己的笔记写成。我使用了 AI 助手（Claude）润色英文表达、对照文献核查历史年代与引文出处，并请它推荐了若干辅助性的历史案例，随后由我逐一核实。遵循本博客的准则，特此声明。[^blog]

关于 AI 与数学的声音，绝大多数来自纯数学界，在本博客上也是如此；而游走于模型、方程与代码之间的应用数学家却一直保持沉默，我想从应用数学这个相邻的一侧谈谈看法。我研究流体力学、水波、数值方法，近来也涉足黑洞研究；下文仅代表我个人观点，我所说的“AI”指大语言模型及建立在其上的工具。我的观点很简单：应用数学欢迎这些工具；只要我们秉持一贯的验证与确认标准去拥抱它们，我预期这门学科将获得重大推动——因为这样的历程，我们以前就经历过。

## 应用数学不是第一次面对机器

数学最初是一门服务于实际需求的学问：希罗多德（Herodotus）[^herodotus]告诉我们，几何学诞生于埃及测量员在尼罗河每次泛滥后重新丈量田地之时〔1〕。柯朗（Courant）、弗里德里希斯（Friedrichs）和莱维（Lewy）在使用有限差分法证明存在性定理时发现了他们著名的条件[^cfl]，而柯朗在三角形网格上的分片线性函数后来发展成了有限元方法〔2〕。纯粹的研究动机催生了应用工具，而应用需求也催生了定理。电子计算机因军事需求而问世：ENIAC 是为编制炮兵射表而建造的，并于 1950 年完成了首次计算机数值天气预报〔3〕；1955 年，费米（Fermi）、帕斯塔（Pasta）、乌拉姆（Ulam）和玛丽·钦古（Mary Tsingou）在洛斯阿拉莫斯（Los Alamos）[^losalamos]开展了史上首次数值实验[^1955]——下文我还会回到这次实验——纯数学的一个全新分支正是从那次计算机运行中诞生的。

直到 20 世纪 50 年代，“computer”（计算员）仍然是一个职位名称。计算工作由人工接力完成，从业者大多是女性；1962 年执行绕轨飞行任务前，约翰·格伦（John Glenn）要求凯瑟琳·约翰逊（Katherine Johnson）手工重新核算新 IBM 计算机算出的轨道〔4〕[^johnkatherine]。数字计算机摧毁了这些岗位，但正是同一批人走上了它所创造的更高层次的岗位：ENIAC 的首批程序员便是从人类计算员中招募的，而多萝西·沃恩（Dorothy Vaughan）在机器运抵兰利（Langley）之前，就已教会她的团队使用 FORTRAN 语言[^dorothy]。当时没有人撰文宣称应用数学已经终结；这门学科向上跃升了一个层次，从执行算术运算转向设计算法并证明其收敛性。我相信 AI 也将如此：摧毁一些岗位，同时创造层次更高、更具创造性的岗位。**每当机器在某件我们原本手工完成的事情上超越我们，应用数学都将其吸纳进来，并随之成长壮大。** 那场危机，事实上是一次晋升。

## 为什么应用方向的心态有所不同

我饶有兴致地读了陶哲轩（Terence Tao）的文章《AI 时代的数学》[^aimath]以及雨果·迪米尼尔-科潘（Hugo Duminil-Copin）[^hugo]在本博客上的文章，我很理解他们的感受。借用迪米尼尔-科潘那个优美的比喻，纯数学有自己的灯塔：那些伟大的猜想，为整个研究领域和学者的职业生涯指引方向、赋予身份认同。当他写道眼下这种使用 AI 的方式“如核爆般摧毁了数学图景”时，我深表同情；而 Tasmin Chu 为异议者立场作出的辩护，同样值得尊重。

就在我撰写本文期间，事态的发展残酷地印证了迪米尼尔-科潘的文章。他所举的核心例子是渗流理论中的 $$\theta(p_c)=0$$ 猜想，即在临界概率下不存在无限簇[^cu]；迪米尼尔-科潘当时写道，这个猜想也终将失守，只是时间问题。仅仅三天后，一份由 Claude 生成、附有 Lean 形式化验证的文档便声称，通过证明加迪·科兹马（Gady Kozma）与沙哈夫·尼灿（Shahaf Nitzan）提出的一个不等式猜想，已推出上述渗流结论；吉尔·卡莱（Gil Kalai）在报道此事时评价道：“如果得到验证，这将是一项非凡的突破。”〔5〕我由衷地为迪米尼尔-科潘和他的同行们感到难过：他刚刚请求再多给一点时间，短短三天后，他们所在领域的图景便再度遭受重创。在我所见的回应中，唯有阿隆索·卡斯蒂略-拉米雷斯（Alonso Castillo-Ramirez）在迪米尼尔-科潘文章评论区留下的那句话能带来些许慰藉：无论美妙的数学由谁创造，我们依然可以从数学之美中获得莫大的喜悦。

但应用数学从来不是由宏大的猜想驱动的。驱动它的是时代的挑战，从曼哈顿计划（Manhattan Project）[^manhattan]到气候问题；**我们的身份认同系于服务，而非某个猜想。** 这使我们具有了一种双重身份：在学科内部，我们像纯数学家一样工作，证明数值格式的收敛性；而在学科外部，找上门来的实际问题决定了我们的研究议程。如果 AI 解决了一个我们关心的问题，它并没有夺走哪座灯塔，而是让我们离岸边更近了。大多数应用数学家甚至并不顶着这个头衔：他们被称为工程师、精算师、气象学家或数据科学家。因此，这门学科的版图远比它所在的院系要大，我们也早已习惯与团队、与另一行业的从业者乃至与机器分享功劳。至于定理的功劳归属于谁——王若度（Ruodu Wang）将其分析为一场囚徒困境——对我们来说并没有那么重要。

尼利玛·尼甘（Nilima Nigam）反驳说，计算器自动化的是手工去做本无价值的工作，而 AI 自动化的却是我们工作中最珍视的部分。兰利的人类计算员恐怕不会同意她们当年的工作毫无价值；那曾是一份正经的专业职业，而且后来依然实现了跃升。但我完全赞同她的另一点看法：这场转型必须审慎、自觉地加以引导，这是我们的责任；阿莱克西·马尔尚（Alexis Marchand）和瓦迪姆·勒博维奇（Vadim Lebovici）提出的这类系统的能源消耗问题同样如此——既然应用数学家本就研究气候问题，我们也应当帮助测算并降低这一能耗。

## 更好的棋手，更好的数学家

国际象棋和围棋已经向我们展示了，当机器从人类手中夺走他们最珍视的东西——寻找最佳着法——之后会发生什么。“深蓝”（Deep Blue）在 1997 年击败了国际象棋世界冠军，国际象棋引擎自 21 世纪初起便已令人类望尘莫及，AlphaGo 则在 2016 年击败了李世石（Lee Sedol）〔6〕；**但人类并没有停止下棋。** 全球最大的国际象棋网站今年突破了 2.5 亿注册账户，每一位严肃对待比赛的棋手都会借助引擎备战，马格努斯·卡尔森（Magnus Carlsen）也将自己变成“棋风截然不同的棋手”归功于 AlphaZero〔7〕。一项针对职业围棋棋手 580 万手对局的研究发现，2016 年之后，人类棋手的决策质量借由前人从未尝试过的新颖着法而显著提升〔8〕。机器并没有让棋手僵化，反而使他们的水平与创造力有了可衡量的提升；而正因为对弈者是人类，他们的棋局依然是所有人观看的对象。

应用数学在 1955 年也有过自己的“AlphaGo 时刻”。费米、帕斯塔、乌拉姆和钦古原本预期，计算机会显示他们那条非线性弹簧链的能量逐渐均分到所有简正模上；然而机器呈现的结果却是，能量几乎全部回到了初始激发的那个简正模。此前没有人预料到这一现象，当时也没有人能够理解它。认真对待机器这一意外发现的人类研究者——扎布斯基（Zabusky）和克鲁斯卡尔（Kruskal）——同样在一次计算机运行中发现了孤子（soliton）；而理解消化了孤子现象的人类研究者——加德纳（Gardner）、格林（Greene）、克鲁斯卡尔和米乌拉（Miura）——则用纸和笔发现了逆散射变换〔9〕。一个由机器制造、经人类消化的意外，成就了 20 世纪数学最美丽的篇章之一；**它没有熄灭一座灯塔，而是点亮了一座新的灯塔。** 正因如此，我十分确信，借助 AI，人类数学家将成为更好的数学家。一台以意想不到的路径证明猜想的机器——正如王冠扬（Guanyang Wang）所记述的费格猜想（Feige’s conjecture）的证明那样——会教给研究这份证明的人一步他们从未想过的妙手；而迪米尼尔-科潘所期盼的那位年轻数学家，那位将向我们揭示所有人究竟错过了什么的人，依然会到来——只不过他已研习过机器给出的证明，正如卡尔森研习过 AlphaZero 的棋局一样。

一个不妨称之为“AI 数学”的全新领域也将应运而生，其研究对象不是定理本身，而是产生定理的机器；学术会议将探讨不同模型的优劣、提示词策略、智能体的类型及其交互方式——如果这一切没有在几年内出现，我反倒会感到惊讶。国际象棋程序自 1974 年起便拥有了自己的世界锦标赛〔10〕，关于 AI 与定理证明的首批会议和研讨会也已存在〔11〕，而王冠扬在本博客上发表的那项仅差一句话的两条提示词对照实验，正是这一新领域最早的论文之一。真正的问题在于：数学家究竟会主动塑造这个领域，还是把它拱手让给别人？

## 一身兼三职

一位应用数学家必须同时掌握三门手艺：数学、应用领域知识与科学编程，而 AI 正在改变这三者。

首先是代码。我读博时的一些同学曾花六个月调试程序；如今 AI 消除了其中大部分阻力，过去三个月的工作量，现在往往三个小时便能完成。我们并不会盲目信任这些工具：当代码产出得越来越快时，核查“我们是否正确地求解了方程”以及“我们是否求解了正确的方程”[^vv]，其重要性只会增加，不会减少。我们也会选用最适合问题本身的语言来编程，而不必迁就自己原本掌握的语言，因为学习新语言的成本几乎已经消失；智能体负责生成并测试代码，而人类——借用张少武（Shaowu Zhang）的话说——负责决定把望远镜指向哪里。

其次是应用领域。因朋友引介，我的研究从流体力学转向黑洞的准正规模；这样的跨界放在过去或许需要五年，但这一次我的论文发表没有任何空窗期，因为指尖随时有一位通晓这一新领域的“专家”可供请教。AI 将提升应用数学家的“智力流动性”（即增强应用数学家跨领域开展研究的能力），**应用领域之间的边界将变得不再那么重要。**

第三是数学本身。在应用数学中，我们做的证明还远远不够：我们常常先给出数值证据，而把定理留到以后。**如果 AI 能帮助我们增加本领域中真正得到证明的命题数量，那将是最积极不过的变化。** 马丁·海雷尔（Martin Hairer）提出的准则——AI 生成的论证比同事给出的论证更需要严格审视，且绝不能直接粘贴进论文——对我们同样原封不动地适用，形式化验证也将扮演越来越重要的角色。长期以来，我们一直处在数值证据充沛而严格证明稀缺的局面中；让证明稍微丰裕一些对我们大有裨益，这也会使应用数学离纯数学更近，而不是更远。

## 同一种数学

上述差异解释了双方心态的不同；最后，请允许我谈谈把我们团结在一起的东西。我们热爱的是同一种数学，并以互补的方式服务人类：纯数学拓展人类理解所能企及的边界，应用数学将这种理解付诸实践；面对下一代，我们也肩负着同样的责任。我赞同阿尔瓦罗·洛萨诺-罗夫莱多（Álvaro Lozano-Robledo）的呼吁，**我们必须投资于人类数学家**：对数学的热爱是在人与人之间“传染”的，由一位以身作则证明这种人生切实可行的老师传递给学生；当你钦佩的人相信你也做得到时，那一刻没有任何工具能够取代。陶哲轩区分了证明的生成、验证与“消化”（digestion）——所谓消化，就是把一段正确论证转化为人类自身理解的慢功夫；**无论机器生成什么、验证器核验什么，消化的工作仍将属于我们。** 在这方面，纯数学界走在了前面：他们对近期若干 AI 发现成果所做的“消化”工作，树立了我们应当遵循的标杆，我们不应另搞一套更低的标准。我们也应当共同建立使用这些工具的工作规范——涵盖验证、披露、署名归属与可复现性；《莱顿宣言》（Leiden Declaration）[^leiden]与海雷尔的建议是很好的起点，而应用数学界则可以贡献数十年来积累的验证与确认经验。

在一点上，我尤其希望与纯数学界的同仁携手合作。一些 AI 公司用商业公关的语言宣布在著名猜想上取得了所谓的进展，由此催生出一种新型“数学”：仿佛一项结果只要发到社交网络上，就即刻宣告成立。Tian Lan 记录了这类公告可能造成多大的误导。我们应当共同谴责这种做法。一个反例在被真正“消化”之前，就可以先核验其真伪——雅可比猜想（Jacobian Conjecture）的反例正是如此[^digest]。但证明是截然不同的对象，**在获得数学共同体独立的验证与确认之前，我们不应承认任何证明。** 平心而论，本周公布的渗流证明声明更接近我们的要求：没有新闻通稿，只有一个包含 Lean 形式化代码的公开仓库，并明确声明尚无独立学者审阅过这项工作。用我所在领域的术语来说，机器已经完成了“验证”：相对于给定的定义，论证无误。但“确认”仍有待完成，而这是人类的工作：这些形式化定义是否确切表达了“在临界概率下不存在无限簇”，而没有退化为更弱的命题？[^def]在专家读完并核实这一点之前，这项结果仍只是一项证明主张——固然令人印象深刻，但还不是定理。[^status]学术期刊及其虽不完美但不可或缺的同行评审，仍应是研究成果正式进入数学殿堂的渠道；一篇网帖绝不能取而代之。在应用数学中，这门纪律早有一个沿用已久的名字：验证与确认。

总而言之：应用数学欢迎并拥抱新技术，我们预期这门学科将迎来快速发展，科学发现将大大加速，研究质量也将随之提升。这些看法或许显得过于乐观，我也坦承：我是一个乐观主义者。如果你是看法不同的应用数学家，下方的评论区留给你。[^comment]

---

## 参考文献

1. 希罗多德（Herodotus），《历史》（*The Histories*），第二卷，第 109 节（[Perseus Digital Library](https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0126%3Abook%3D2%3Achapter%3D109)）。
2. R. Courant, K. Friedrichs and H. Lewy, *Mathematische Annalen* 100 (1928), 32–74, [doi:10.1007/BF01448839](https://doi.org/10.1007/BF01448839)；R. Courant, *Bulletin of the American Mathematical Society* 49 (1943), 1–23, [doi:10.1090/S0002-9904-1943-07818-4](https://doi.org/10.1090/S0002-9904-1943-07818-4)。
3. T. Haigh, M. Priestley and C. Rope, *ENIAC in Action*, MIT Press, 2016；J. G. Charney, R. Fjørtoft and J. von Neumann, *Tellus* 2 (1950), 237–254, [doi:10.3402/tellusa.v2i4.8607](https://doi.org/10.3402/tellusa.v2i4.8607)。
4. NASA，[凯瑟琳·约翰逊传略](https://www.nasa.gov/centers-and-facilities/langley/katherine-johnson-biography/)与[多萝西·沃恩传略](https://www.nasa.gov/centers-and-facilities/langley/dorothy-j-vaughan/)；Columbia University Computing History，[The ENIAC programmers](https://www.columbia.edu/cu/computinghistory/eniac.html)。
5. G. Kalai, [“Amazing: there is no percolation at the critical probability in all dimensions”](https://gilkalai.wordpress.com/2026/09/03/amazing-there-is-no-percolation-at-the-critical-probability-in-all-dimensions-solved-by-ai-via-a-conjecture-of-gady-kozma-and-shahaf-nitzan/), *Combinatorics and more*, 2026 年 9 月 3 日；G. Kozma and S. Nitzan, [arXiv:2401.12397](https://arxiv.org/abs/2401.12397) (2024)，预印本；Anthropic 公开仓库中的相关形式化文档说明见 `anthropics/formal-math`（[commit `795efb86`](https://github.com/anthropics/formal-math/blob/795efb86f191735c5481675763537cfb4ff37e55/percolation/README.md)）。
6. IBM, [Deep Blue](https://www.ibm.com/history/deep-blue)；D. Silver et al., *Nature* 529 (2016), 484–489, [doi:10.1038/nature16961](https://doi.org/10.1038/nature16961)。
7. Chess.com, [“Chess.com reaches 250 million members”](https://www.chess.com/news/view/chesscom-reaches-250-million-members), 2026 年 2 月 27 日；P. Doggers, [“Carlsen wins 2019 Norway Chess with round to spare”](https://www.chess.com/news/view/carlsen-wins-2019-altibox-norway-chess), *Chess.com*, 2019 年 6 月 14 日。
8. M. Shin, J. Kim, B. van Opheusden and T. L. Griffiths, *Proceedings of the National Academy of Sciences* 120 (2023), e2214840120, [doi:10.1073/pnas.2214840120](https://doi.org/10.1073/pnas.2214840120)。
9. E. Fermi, J. Pasta and S. Ulam, Los Alamos report LA-1940 (1955)；T. Dauxois, *Physics Today* 61 (2008), 55–57, [doi:10.1063/1.2835154](https://doi.org/10.1063/1.2835154)；N. J. Zabusky and M. D. Kruskal, *Physical Review Letters* 15 (1965), 240–243, [doi:10.1103/PhysRevLett.15.240](https://doi.org/10.1103/PhysRevLett.15.240)；C. S. Gardner, J. M. Greene, M. D. Kruskal and R. M. Miura, *Physical Review Letters* 19 (1967), 1095–1097, [doi:10.1103/PhysRevLett.19.1095](https://doi.org/10.1103/PhysRevLett.19.1095)。
10. Chessprogramming Wiki, [WCCC 1974](https://www.chessprogramming.org/WCCC_1974)。
11. [Conference on Artificial Intelligence and Theorem Proving (AITP)](https://aitp-conference.org/)，自 2016 年起每年举办；[The 6th Workshop on Mathematical Reasoning and AI](https://mathai-2026.github.io/)，NeurIPS 2026。

### 文中提及的讨论文章

英文原文在正文中以超链接形式引及多篇讨论，为便于查阅，按出场顺序整理如下：

- 陶哲轩（Terence Tao），*Mathematics in the age of AI*，[arXiv:2608.16753](https://arxiv.org/abs/2608.16753)，2026 年 8 月。
- 雨果·迪米尼尔-科潘（Hugo Duminil-Copin），“[Care for a little more AI?](https://proofsandprompts.com/2026/08/30/care-for-a-little-more-ai/)”，*Proofs and Prompts*，2026 年 8 月 30 日。
- Tasmin Chu，“[The AI dissenter viewpoint](https://proofsandprompts.com/2026/08/09/the-ai-dissenter-viewpoint/)”，*Proofs and Prompts*，2026 年 8 月 9 日。
- 阿隆索·卡斯蒂略-拉米雷斯（Alonso Castillo-Ramirez），“[The end of an era in mathematical research](https://proofsandprompts.com/2026/08/12/the-end-of-an-era-in-mathematical-research/)”，*Proofs and Prompts*，2026 年 8 月 12 日（正文所引关于数学之美的话，出自他在[迪米尼尔-科潘文章下的评论](https://proofsandprompts.com/2026/08/30/care-for-a-little-more-ai/comment-page-1/#comments)）。
- 王若度（Ruodu Wang），“[The AI-assisted mathematician’s dilemma](https://proofsandprompts.com/2026/08/28/the-ai-assisted-mathematicians-dilemma/)”，*Proofs and Prompts*，2026 年 8 月 28 日。
- 尼利玛·尼甘（Nilima Nigam），“[On analogies, parallels and thought experiments](https://proofsandprompts.com/2026/09/01/on-analogies-parallels-and-thought-experiments/)”，*Proofs and Prompts*，2026 年 9 月 1 日。
- 阿莱克西·马尔尚（Alexis Marchand），“[Mathematicians, machines, and the Earth](https://proofsandprompts.com/2026/08/14/mathematicians-machines-and-the-earth/)”，*Proofs and Prompts*，2026 年 8 月 14 日。
- 瓦迪姆·勒博维奇（Vadim Lebovici），“[How dare you?](https://proofsandprompts.com/2026/08/17/how-dare-you/)”，*Proofs and Prompts*，2026 年 8 月 17 日。
- 王冠扬（Guanyang Wang），“[Prompting Toward a Conjecture](https://proofsandprompts.com/2026/08/12/prompting-toward-a-conjecture/)”，*Proofs and Prompts*，2026 年 8 月 12 日。
- 张少武（Shaowu Zhang），“[Where to Point the Telescope](https://proofsandprompts.com/2026/08/21/where-to-point-the-telescope/)”，*Proofs and Prompts*，2026 年 8 月 21 日。
- 马丁·海雷尔（Martin Hairer），“[Writing mathematics in the age of AI](https://proofsandprompts.com/2026/08/07/writing-mathematics-in-the-age-of-ai/)”，*Proofs and Prompts*，2026 年 8 月 7 日。
- 阿尔瓦罗·洛萨诺-罗夫莱多（Álvaro Lozano-Robledo），“[Invest in Human Mathematicians!](https://proofsandprompts.com/2026/08/31/invest-in-human-mathematicians/)”，*Proofs and Prompts*，2026 年 8 月 31 日。
- 陶哲轩（Terence Tao），[关于证明的生成、验证与“消化”的讨论](https://mathstodon.xyz/@tao/116477351524980995)，Mathstodon，2026 年；以及他对 AI 辅助证明成果的两篇“消化”实例：“[A digestion of the proof of Sendov’s conjecture](https://terrytao.wordpress.com/2026/08/12/a-digestion-of-the-proof-of-sendovs-conjecture/)”（关于森多夫猜想证明的消化，*What’s new*，2026 年 8 月 12 日）与“[A digestion of the Jacobian conjecture counterexample](https://terrytao.wordpress.com/2026/07/21/a-digestion-of-the-jacobian-conjecture-counterexample/)”（关于雅可比猜想反例的消化，*What’s new*，2026 年 7 月 21 日）。
- Tian Lan，“[On protecting mathematics from LLM companies’ monopoly](https://proofsandprompts.com/2026/08/18/on-protecting-mathematics-from-llm-companies-monopoly/)”，*Proofs and Prompts*，2026 年 8 月 18 日。

[^blog]: 作者所说的“本博客”指数学界围绕人工智能与数学展开讨论的群组博客 *Proofs and Prompts*。文中提及的多数学者文章均发表于该平台，具体篇目与链接统一整理于文末“文中提及的讨论文章”。

[^herodotus]: **希罗多德**是公元前 5 世纪的古希腊历史学家。他在著作《历史》中记述道，尼罗河泛滥冲走部分田地后，埃及国王会派人重新丈量土地并按比例减免地租，希腊人认为几何学便由此传入。

[^cfl]: **CFL 条件**由柯朗、弗里德里希斯和莱维三人姓氏首字母（Courant–Friedrichs–Lewy）组成。三人在 1928 年利用有限差分法证明偏微分方程解的存在性定理时提出这一条件；在数值计算中，它给出了显式格式求解双曲型偏微分方程时时间步长与空间步长须满足的稳定性约束。

[^losalamos]: **洛斯阿拉莫斯**位于美国新墨西哥州，第二次世界大战期间曾作为“曼哈顿计划”的核心基地研制原子弹，如今仍是洛斯阿拉莫斯国家实验室（Los Alamos National Laboratory）所在地。

[^1955]: 此处 1955 年为洛斯阿拉莫斯研究报告 LA-1940 的发表年份；该数值实验实际于 1953 年夏开展，费米已于 1954 年 11 月逝世。报告署名为费米、帕斯塔与乌拉姆三人，同时在首页致谢中注明玛丽·钦古参与完成了工作——实验程序正是由她编写。如今学界常将该问题称为 FPUT（Fermi–Pasta–Ulam–Tsingou）问题。

[^johnkatherine]: **约翰·格伦**是首位进入地球轨道的美国宇航员；**凯瑟琳·约翰逊**是美国国家航空航天局（NASA）的著名数学家，早年担任“人类计算员”。1962 年“友谊 7 号”任务发射前，格伦对新启用的 IBM 7090 电子计算机心存疑虑，点名请约翰逊用台式机械计算器按相同方程与数据耗时一天半人工复算，确认结果与机器一致后才安心升空。

[^dorothy]: **多萝西·沃恩**曾任兰利研究中心（NASA Langley Research Center，位于美国弗吉尼亚州汉普顿市，前身为美国国家航空咨询委员会 NACA 兰利纪念航空实验室）“西区计算组”主管，也是凯瑟琳·约翰逊早年的上司。在 IBM 大型电子计算机运抵兰利之前，她预见到电子计算机将取代人工计算，主动自学 FORTRAN 语言并培训团队成员，带领“人类计算员”成功转型为程序员。

[^aimath]: 陶哲轩《AI 时代的数学》（*Mathematics in the age of AI*）据其在 2026 年国际数学家大会（ICM）上的演讲整理而成，预印本见 https://arxiv.org/abs/2608.16753 。

[^hugo]: **雨果·迪米尼尔-科潘**是法国数学家，日内瓦大学与法国高等科学研究所（IHES）教授，2022 年菲尔兹奖得主，主要研究统计物理中的相变与渗流理论。英文原文在后文以名字简称其为 Hugo，中译文按学术译例简称姓氏“迪米尼尔-科潘”，以免与法国作家维克多·雨果混淆。

[^cu]: 正文为通俗简述。严谨地说，该猜想针对二维及以上整数格 $$\mathbb{Z}^d$$（$$d \ge 2$$）上的最近邻伯努利键渗流（Bernoulli bond percolation）：每条边独立地以概率 $$p$$ 开放，$$\theta(p)$$ 表示原点所在连通开簇含无穷多个顶点的概率，$$p_c$$ 为临界概率。$$\theta(p_c)=0$$ 断言在临界概率 $$p=p_c$$ 处，几乎必然不存在无限开簇。此前该结论仅在 $$d=2$$ 及高维情形（$$d \ge 11$$）下获证，三维至十维（尤其是最具物理意义的三维情形 $$d=3$$）长期悬而未决。

[^manhattan]: **曼哈顿计划**是第二次世界大战期间由美国主导、英国与加拿大参与的原子弹研制工程，1942 年正式启动，1945 年 7 月 16 日在美国新墨西哥州“三位一体”（Trinity）核试验中实现人类历史上首次核爆炸。

[^vv]: “是否正确地求解了方程”（solving the equations right）与“是否求解了正确的方程”（solving the right equations），分别是计算科学与工程中对**验证**（verification，检验数值算法与代码实现是否忠实求解了给定数学模型）与**确认**（validation，检验所选数学模型是否准确刻画了实际物理或应用问题）的经典概括（常归于计算流体力学家帕特里克·罗奇［Patrick J. Roache］），与全文主线首尾呼应。

[^leiden]: **《关于人工智能与数学的莱顿宣言》**（*Leiden Declaration on Artificial Intelligence and Mathematics*）于 2026 年 6 月 2 日发布，围绕人工智能给数学研究带来的挑战，就研究者责任、成果验证、贡献归属、透明度及数学人才培养等提出倡议，全文见 https://leidendeclaration.ai/ 。

[^digest]: **雅可比猜想**是代数几何与交换代数中自 1939 年以来长期悬而未决的难题：对于复数域（或任意特征为零的域）上的多项式映射 $$F:\mathbb{C}^n \to \mathbb{C}^n$$，若其雅可比行列式 $$\det DF$$ 为非零常数，该映射是否一定存在多项式逆映射？2026 年 7 月，当时任职于 Anthropic 的数学家莱文特·阿尔珀格（Levent Alpöge）借助模型 Claude Fable 5 构造出一个显式的三维七次多项式反例，从而否定了三维及所有更高维（$$n \ge 3$$）情形下的雅可比猜想（二维情形 $$n=2$$ 仍未解决）。核验这一反例本身十分直接：只需通过简短的代数运算确认 $$\det DF = -2$$，并代入若干不同点（如 $$(0,0,-1/4)$$ 与 $$(\pm 1, \mp 3/2, 13/2)$$）验证它们映到同一像点 $$(-1/4,0,0)$$、破坏单射性即可。但这种高次项系数精巧抵消的构造初看宛如“奇迹”；陶哲轩随后撰文给出事后的几何与代数解释（即所谓“消化”，参见 https://terrytao.wordpress.com/2026/07/21/a-digestion-of-the-jacobian-conjecture-counterexample/ ）。作者借此说明：反例在被人类彻底理解（“消化”）之前即可快速核验成立，而证明的审查要复杂得多，更需审慎。

[^def]: Lean 等形式化证明助手在内核层面核查的是：在给定的形式化定义与公理之下，证明项能否严格推出所陈述的形式化命题。至于形式化代码中的定义、条件与结论是否忠实、完整地表达了原本的数学问题（有无遗漏前提或弱化结论），仍须由领域专家人工比对确认。

[^status]: **编者注**：本文英文原稿收稿于 2026 年 9 月 5 日，9 月 28 日刊出；此处关于“尚无独立人士审阅”的表述反映作者 9 月初完稿时的状态。此后，数学家阿蒂尔·布朗-勒诺迪（Arthur Blanc-Renaudie）于 2026 年 10 月 7 日在预印本平台提交论文 *Notes on Kozma and Nitzan’s proof of $$\theta(p_c)=0$$*（https://arxiv.org/abs/2610.10502 ），基于 AI 的证明思路重构并简化了科兹马—尼灿猜想的证明。

[^comment]: 此处原指 *Proofs and Prompts* 博客评论区——当然，也十分欢迎读者在「同文馆 Tongwen」评论区留言交流！

---

## 译者简介

韩明宇：北大译协会员，数学科学学院计算数学系学生
