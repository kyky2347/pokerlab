# Changelog / 更新记录

All notable changes are documented here. / 所有重要变更记录于此。

## Unreleased / 尚未发布

- Make Research / AI Lab runs explicit: opening the page no longer computes and saves an unwanted default Bayesian experiment. Add bilingual idle, running, offline and failed-request states across Bayesian, Monte Carlo and agent comparison tabs. Failed persisted requests never automatically retry; recovery points to experiment history before a manual rerun. Keep parameter locking, tab continuity, fixed seeds, backend calculations and export formats.
- Handle JSON clipboard denial and missing browser support with visible, accessible feedback and a download fallback. Confirm successful copies only after the clipboard promise resolves; prevent duplicate copy attempts and reset feedback with each result. Show the Monte Carlo seed before running and selected engine afterward; update bilingual documentation and research screenshots.
- 研究实验室改为明确点击后运行，打开页面不再自动计算并保存默认贝叶斯实验。为贝叶斯、蒙特卡洛和代理对比补齐双语未运行、运行中、离线及请求失败状态；持久化请求失败不自动重试，提示先查实验历史再手动重跑。保留参数锁定、页签状态、固定种子、后端计算和导出格式。
- JSON 复制支持权限拒绝和浏览器不支持的明确反馈，保留下载入口；剪贴板写入完成后才确认成功，防止重复复制，提示随结果重置。运行前展示蒙特卡洛种子，运行后展示实际引擎；更新双语文档和研究界面截图。

- Repair solver request feedback: distinguish running, offline submission and failed requests; allow explicit Kuhn snapshot refresh/retry, cancel reads on navigation and hide stale verdicts while refreshing or after failure. Show the actual verification iterations and clarify that this startup check does not certify river strategies. Complete bilingual status, metric and chart labels.
- Preserve zero convergence diagnostics by switching from logarithmic to linear scaling when needed, with an explicit axis caption, named series, distinct line patterns and continuous iteration coordinates. Plot backend checkpoints without substituting epsilon or smoothing. Add 30 bilingual lifecycle and actual SVG-coordinate regressions; solver algorithms and API results are unchanged.
- 修复求解状态反馈，区分运行中、离线等待提交和请求失败；支持手动刷新/重试 Kuhn 启动快照、离页取消读取，刷新中及失败后隐藏旧结论。展示真实验证轮数，明确自检不为河牌策略提供认证，补齐双语状态、指标与图表标签。
- 收敛诊断出现零值时自动从对数轴切换至线性轴，标注刻度、命名曲线，以不同线型和连续迭代坐标展示后端检查点，不替换为极小值或平滑数据。新增 30 项双语生命周期与真实 SVG 坐标回归；求解算法和 API 数值保持不变。

- Patch modern minimatch to 11.0.10 and cross-spawn to 7.1.1, resolving five findings in the December 7 development dependency audit and avoiding an intermediate cache advisory. Keep ESLint's legacy callable minimatch and unrelated pins; update the required nonrecursive matcher to 1.1.0. Full/production npm and Python production/development audits are clean without suppressions.
- Add bounded regressions for literal glob matching, compilation work, cache isolation and Windows command/argument handling, with a native Windows CI job for benign batch forwarding. Update older expansion tests for upstream's explicit over-budget rejection and preserve matching checks. Refresh bilingual security, deployment and README guidance; poker algorithms and API behavior are unchanged.
- 现代 minimatch 更新至 11.0.10、cross-spawn 至 7.1.1，修复 12 月 7 日开发依赖审计中的五项告警并避开中间版本缓存告警；保留 ESLint 旧版可调用接口及无关依赖锁定，必要的非递归匹配引擎同步至 1.1.0。完整/生产 npm 与 Python 生产/开发审计无已知告警，未屏蔽告警。
- 新增 glob 字面匹配、编译工作量、缓存隔离和 Windows 命令/参数有界回归，加入原生 Windows CI 验证无害批处理传参；按上游明确拒绝超预算展开的行为更新旧测试，保留匹配检查。更新双语安全、部署和 README 说明，扑克算法及 API 行为不变。

- Coalesce EV slider edits after a 150 ms pause and abort superseded browser requests. Keep metrics, decision and chart aligned with current inputs, retain loading space, and provide bilingual manual retry and offline/reconnect feedback. All EV values and curves still come from the API; formulas and numerical behavior are unchanged.
- Add bilingual integration coverage for burst edits, cancellation and late responses, fresh-cache isolation, failure/retry, reconnection, coupled bet/call/stack bounds, zero/100% equity, focus and unmount/Strict Mode behavior. Update the README and EV reproduction guide.
- EV 滑块连续编辑暂停 150 毫秒后合并请求，取消过时浏览器请求；指标、决策与图表始终对应当前输入，加载时保留布局空间，并提供双语手动重试及离线/重连提示。EV 与曲线仍全部由 API 提供，公式及数值行为保持不变。
- 新增双语集成回归，覆盖连续编辑、取消与延迟响应、缓存隔离、失败重试、重连、下注/跟注/筹码联动边界、零及 100% 胜率、窗口焦点、卸载与 Strict Mode；更新 README 和 EV 复现说明。

- Pin Next.js, its lint configuration/plugin and platform compilers to 16.4.5 for seven moderate security advisories. Raise checkout/final-image version guards, retain scoped dependency overrides, and refresh the bilingual security status and rebuild instructions.
- Reproduce the SVG rejection bypass with two inert fixtures on 16.4.1; verify patched rejection plus valid PNG/AVIF resizing in the checkout and final image. Add production HTTP app-icon/SVG checks, empty Edge manifests and internal-cookie-header checks. Poker calculations, seeds and database behavior are unchanged.
- Next.js、配套 ESLint 配置/插件及平台编译器锁定至 16.4.5，修复七项中危安全告警；提高源码/最终镜像版本门禁，保留定向依赖覆盖，同步双语安全状态与重建说明。
- 使用两个无害样本在 16.4.1 复现 SVG 拒绝绕过，验证补丁后的拒绝行为及正常 PNG/AVIF 缩放；新增生产 HTTP 图标/SVG、空 Edge 清单与内部 Cookie 头检查。扑克计算、种子及数据库行为保持不变。

- Add conservative pointwise 95% Hoeffding intervals, sample moments and versioned metadata to weighted-range Monte Carlo results without changing seeded draws or point estimates. Persist the new fields in experiment JSON; exact results and historical records remain unchanged.
- Distinguish exact enumeration from sampled range results in English and Chinese; show sample count, seed, engine, Hero-equity bounds and range-assumption limits. Add boundary, independent-moment, cross-engine, storage and bilingual page regressions.
- 加权范围蒙特卡洛新增保守的逐点 95% Hoeffding 区间、样本统计量及版本化方法元数据，保留种子抽样序列与点估计。新字段写入实验 JSON，精确结果和历史记录保持不变。
- 中英文界面区分精确与抽样结果，显示样本数、种子、引擎、英雄权益区间及范围假设限制；补充边界、独立统计量、双引擎、存储及双语页面回归。

- Coalesce Range Lab statistics after a 150 ms editing pause, cancel superseded/unmounted reads through the shared POST transport, and hide statistics while the current inputs are pending. Preserve backend calculations and separate hero/villain/blocker cache keys.
- Replace indefinite loading after failure with a traceable bilingual error and manual retry; show offline/reconnect state, retain edited ranges/board and keep equity experiment writes independent. Add transport and page regressions for delayed responses, burst edits, cache isolation, empty ranges and Strict Mode.
- 范围统计在连续编辑暂停 150 毫秒后合并请求，通过共用 POST 传输层取消过时及卸载后的读取，当前输入等待统计时隐藏旧结果。保留后端计算与英雄／对手／阻断牌的缓存隔离。
- 请求失败不再无限显示“计算中”，新增含请求编号的双语错误与手动重试、离线及恢复连接状态，保留已编辑范围和公共牌，胜率实验写入独立处理。补充迟到响应、连续编辑、缓存隔离、空范围和 Strict Mode 回归。

- Make the range matrix keyboard operable with one tab stop, arrow/Home/End navigation, native Enter/Space activation and bilingual instructions/accessible weights. Snap custom weights to the next quarter step and round displayed percentages while retaining 1% slider precision.
- Separate mouse painting from touch/pen taps so scrolling cannot edit ranges. Ignore non-primary/context-menu buttons, preserve rapid stroke updates and stop painting on release, cancellation, blur, hidden tabs or disabled state. Add focused component regressions and document the input contract; canonical poker calculations are unchanged.
- 范围矩阵支持单一 Tab 停靠点、方向键及 Home/End 导航、原生 Enter/空格激活，补齐双语提示与权重无障碍名称。自定义权重点击后进入下一 25% 档位，显示百分比统一取整，保留滑块 1% 精度。
- Keep instructions and the slider visible while the card grid scrolls horizontally; complete Chinese presets, statistics, results and teaching copy. / 横向滚动仅作用于牌格，提示与滑块保持可见；补齐预设、统计、结果与教学说明的中文文案。
- 区分鼠标涂选与触屏/触控笔轻触，避免滚动误改；忽略非主按钮和上下文菜单操作，保留快速涂选的全部修改，并在松开、取消、失焦、标签页隐藏或禁用时停止。新增组件回归及输入契约文档，扑克核心计算保持不变。

- Add a native Rust showdown entry point that parses the nine-card deal once, validates cross-player/board uniqueness and compares both complete rank vectors within one call. Preserve the best-of-21 evaluator, seeded outputs, old-extension compatibility and automatic Python fallback; add startup win/loss/tie checks, mathematical regressions and a reproducible output-checked benchmark.
- 新增 Rust 原生摊牌入口，一次解析九张牌并检查跨玩家/公共牌重复，在单次调用内比较完整牌力向量。保留全部 21 子集评估、种子结果、旧扩展兼容与 Python 自动回退；新增启动赢/输/平自检、数学回归及核对完整输出的可复现基准。

- Recheck GHSA-g3hv-75wg-m249 after upstream narrowed its affected range on November 4 to `>=7.0.0, <11.0.1`. Legacy minimatch 3.1.5 is no longer flagged; retain the modern 11.0.1 patch and compatibility tests. Update the bilingual security status without changing dependencies or suppressing advisories.
- 上游于 11 月 4 日将 GHSA-g3hv-75wg-m249 影响范围修正为 `>=7.0.0, <11.0.1`，复核后旧版 minimatch 3.1.5 不再被标记。保留现代 11.0.1 补丁与兼容测试，同步双语安全状态，不改动依赖或屏蔽告警。

- Reject boolean/string training answers before they can consume a one-time question, and apply a shared finite-number HTTP contract to EV and river-solver chip/bet inputs. Return bilingual validation summaries with field locations and request IDs. Preserve valid numeric bounds, zero-cost calls, scoring, complete EV curves, solver results and engine fallback; document the intentional compatibility tightening.
- 训练答案在消耗一次性题目前拒绝布尔值/字符串；EV 与河牌求解接口的筹码/下注参数共用有限数值 HTTP 契约。校验错误包含双语摘要、字段位置和请求编号。保留合法数值边界、零成本跟注、评分、完整 EV 曲线、求解结果与引擎回退，明确记录兼容性收紧。

- Upgrade the modern TypeScript minimatch dependency to 11.0.1 for GHSA-g3hv-75wg-m249, with bounded preprocessing and real-consumer compatibility tests. Preserve ESLint's legacy callable API; the full audit still reports one moderate development-only finding against 3.1.5, whose code lacks the cited preprocessing methods. Document that limitation without suppressing the advisory; production npm and Python audits remain clear.
- 针对 GHSA-g3hv-75wg-m249，将 TypeScript 的现代 minimatch 依赖升级至 11.0.1，新增有界预处理与实际调用方兼容测试。保留 ESLint 的旧版可调用接口；完整审计仍对不含公告所述预处理方法的 3.1.5 报告一条仅开发环境的中危告警。明确记录此限制，不屏蔽告警；生产 npm 与 Python 审计仍无已知告警。

- Reject ambiguous range weights consistently across statistics, equity and river solver APIs: finite JSON numbers in `[0, 1]` only, with hand-level HTTP 422 errors before evaluation, solver capacity or writes. Direct Python expansion also rejects nonnumeric weights, nontext hand classes, duplicate blockers and unparsed blocker tokens. Valid combination order, seeded results and solver output remain unchanged; this intentionally tightens compatibility for previously coerced inputs.
- 范围统计、胜率与河牌求解 API 统一拒绝含糊权重：仅接受 `[0, 1]` 内有限 JSON 数值，在评估、占用求解名额或写入前返回带具体手牌字段的 HTTP 422。Python 范围展开同时拒绝非数值权重、非文本类别、重复阻断牌及未解析的牌面字符串。合法组合顺序、种子结果与策略输出保持不变；旧版依赖自动类型转换的输入需按新契约修正。

- Fix EV Lab markers disappearing between sampled equities: use a continuous 0–100% axis and linear rendering of the API curve. Add actual SVG-coordinate regressions for fractional thresholds, 30.5% equity, both endpoints, overlapping markers and zero-cost calls. Provide bilingual marker legends, decision labels and failure states; explain EV sign by the zero line instead of nonexistent red/green regions.
- 修复 EV 实验室参考线在采样胜率之间消失的问题：改用 0–100% 连续坐标，直线绘制 API 曲线；以真实 SVG 坐标回归测试覆盖小数阈值、30.5% 胜率、两端点、重合标记和零成本跟注。补齐中英文图例、决策及失败提示，以零线解释 EV 正负，移除与图形不符的红绿区域说明。

- Validate seven-card uniqueness once in the Python reference evaluator, then rank every one of its 21 trusted five-card subsets with the unchanged ranking logic. Public five/seven-card validation, full kicker vectors, seeded results and automatic Rust fallback remain intact.
- Add exhaustive 2,598,960-hand parity, category-count, permutation, malformed-input, complete-output and benchmark-failure regressions. Publish a reproducible five-run benchmark and raw measurements: observed Python seven-card batch time falls 15.9%, exact-flop time 11.1%; standalone five-card timing is effectively unchanged. These are workload-specific measurements, not Rust or whole-app claims.
- Python 参考评估器仅在七张牌入口检查一次唯一性，再以原有牌力逻辑评估全部 21 个合法五张牌子集；保留五/七张牌公开入口校验、完整踢脚牌排序、固定种子结果及 Rust 自动回退。
- 新增全部 2,598,960 种五张牌对照、牌型计数、排列、非法输入、完整输出及基准故障回归。发布五次可复现实测和原始数据：Python 七张牌批量评估耗时下降 15.9%、翻牌精确胜率下降 11.1%，独立五张牌耗时基本持平；属于特定工作负载观察，不代表 Rust 或全系统提速。

- Keep Equity Lab seed input as text and share safe-integer parsing with Research. Reject empty, fractional, exponent and unsafe inputs before any calculation; preserve zero, leading zeroes and exact safe integers. Show linked English/Chinese inline validation.
- Capture each calculation's complete parameters and verify that edited seeds hide prior results and late responses cannot overwrite a corrected run. Add bilingual integration regressions and document browser/API precision, existing-record and in-flight-request boundaries.
- 胜率实验室种子改为保留文本，与研究页共享安全整数解析；空值、小数、指数及超范围输入在全部计算前拒绝，保留零、前导零与精确安全整数，新增关联输入框的中英文就地提示。
- 固定每次计算的完整参数，验证编辑种子后隐藏旧结果、延迟响应不覆盖修正后的新结果；新增双语集成回归，说明浏览器/API 精度、历史记录与已发出请求的边界。

- Reuse job-local river information-set lookups keyed only by actor, own cards and public history; preserve canonical keys, every traversal/update and all mutable strategy state. Add O(information sets) lookup references without sharing nodes across jobs.
- Add complete-state, continued-training, identity/isolation and benchmark-failure regressions. Publish a bilingual reproducible benchmark: 61 deals × 500 rounds reduce private-key formatting from 183,000 to 54; observed five-run medians fall 9.5% with Python evaluation and 12.6% with Rust. These are workload-specific timings, not whole-app or stronger-solving claims.
- 河牌信息集复用任务内查找表，身份仅含行动者、自身手牌和公开历史；保留规范键、全部遍历/更新及可变策略状态。增加 O(信息集数) 的查找引用，不跨任务共享节点。
- 新增完整状态、连续训练、节点身份/隔离和基准故障回归，发布双语可复现基准：61 个手牌对 × 500 轮将私牌键格式化从 183,000 次降至 54 次，五次中位耗时在 Python/Rust 评估路径分别下降 9.5%/12.6%。此为特定场景实测，不代表全系统或求解能力提升。

- Validate showdown outputs consistently before equity aggregation or caching: only built-in numeric 0/0.5/1 are accepted, never booleans, non-finite scores or arbitrary values defaulted to losses. River CFR now classifies invalid evaluator output as an internal failure, not a user input error.
- Add failure-injection regressions for exact/Monte Carlo equity, turn maps, weighted ranges, training and solver jobs, including SQLite/PostgreSQL recovery and rejection after valid draws. Preserve valid seeded results, weighting, traversal, mathematical tests and startup Rust-to-Python fallback.
- 胜率累加及缓存前统一校验摊牌输出，仅接受内置数字 0/0.5/1；拒绝布尔值、非有限值，不再把未知结果默认当作输。河牌 CFR 将非法评估器输出归为内部故障，而非用户输入错误。
- 新增精确/蒙特卡洛胜率、转牌地图、加权范围、训练及求解任务故障注入回归，覆盖 SQLite/PostgreSQL 恢复及合法抽样之后的异常拒绝；保持合法种子结果、权重、遍历、数学测试和启动时 Rust 自动回退不变。

- Reject malformed, empty, interrupted and scalar JSON success responses in the browser instead of converting them to `{}`. Keep HTTP error status, validate public error-message types, and show bounded safe request IDs for support. Preserve custom cancellation reasons, bilingual three-minute timeouts and lossless export text; add no automatic write retries.
- Add transport and bilingual trainer integration regressions: an unreadable scenario/answer stays recoverable, does not update session statistics, and only counts after a successful manual retry. This checks JSON transport shape, not every endpoint field or poker mathematics.
- 浏览器拒绝损坏、空白、中断或标量 JSON 成功响应，不再转换为 `{}` 继续处理；保留 HTTP 错误状态，检查公开错误消息类型，并显示长度受限的安全请求编号。保留自定义取消原因、双语三分钟超时提示及原文导出，不增加写请求自动重试。
- 新增传输层及双语训练页集成回归：题目/答案响应不可读时保持可恢复状态，不更新会话统计，手动重试成功后才计数。此处检查 JSON 传输形态，不替代各接口字段或扑克数学的验证。
- Let alert content shrink and wrap long identifiers within mobile layouts without truncating the request ID. / 提示内容可在移动端布局中收缩并折行长编号，完整保留请求编号。

- Return private, traceable bilingual JSON for unexpected API request failures; keep CORS on those responses and expose bounded safe request IDs. Preserve HTTP status/4xx detail/protocol headers, sanitize explicit 5xx details, publish the 500 OpenAPI schema, and log route templates plus exception types instead of raw exceptions, SQL binds or private path values.
- Add database-failure recovery, concurrent request-ID isolation, safe-header, privacy and HTTP compatibility regressions. No poker calculation, persistence schema, automatic retry or idempotency changes; document post-commit and streaming limits.
- API 未预期请求错误改为安全、可追踪的中英文 JSON；保留 CORS，公开长度受限的安全请求编号。保持 HTTP 状态、4xx detail 与协议响应头，隐藏显式 5xx 细节，发布 500 OpenAPI 模型；日志仅保留路由模板与异常类型，不记录异常正文、SQL 参数或具体资源路径。
- 新增数据库故障恢复、并发编号隔离、安全响应头、隐私与 HTTP 兼容性回归；不改变扑克计算、数据库结构、自动重试或幂等行为，明确提交后失败与流式响应边界。
- Pin development undici to 8.12.2 and Zod to 4.6.6 for four advisories; test actual consumer versions, bounded-array early rejection and case-insensitive SRI with network-disabled mocks. Update the prior braces disclosure: its advisory was withdrawn upstream on October 23, not patched or suppressed here.
- 开发依赖 undici 锁定至 8.12.2、Zod 至 4.6.6，修复四项告警；验证实际依赖副本、超限数组提前拒绝，以及禁网 mock 下大小写不敏感的 SRI 校验。更新此前 braces 披露：该告警于 10 月 23 日被上游撤回，并非本项目修复或屏蔽。

- Update Vitest and its actual mocker to 4.1.12 for manual-mock code injection and Windows redirect-traversal advisories; verify matching runtime versions and retain Vite's independent 8.2.4 floor. / Vitest 与实际 mocker 升至 4.1.12，处理手动 mock 代码注入与 Windows 重定向路径穿越告警；检查运行时版本一致，保留 Vite 独立的 8.2.4 补丁下限。

- Upgrade Next.js and its ESLint configuration from 16.3.8 to 16.4.1 for three framework advisories added to the public database on October 22. Raise checkout/final-image version guards and verify the deployed image, cache and Server Action exposure boundaries. Keep existing native-library patches and disclose the separate unpatched development-only `braces` finding.
- Reuse one real 20,000-iteration Kuhn self-test per API worker startup across the solver page and diagnostics. Preserve complete solver output, show failed checks unchanged, recompute on restart, and retain live database diagnostics. Add real-result parity, concurrent-read, dual-engine and lifecycle regressions; no poker math, river-job behavior or schema changes.
- Next.js 与配套 ESLint 配置从 16.3.8 升至 16.4.1，处理 10 月 22 日公共公告库新增的三项框架告警；提高本地与最终镜像的版本保护下限，并检查部署后的图片、缓存与 Server Action 暴露边界。保留已有原生库补丁，继续披露独立且暂无补丁的开发依赖 `braces` 告警。
- 求解器页面与诊断接口复用每个 API 工作进程启动时真实计算的 20,000 轮 Kuhn 自检；保留完整结果及失败状态，重启后重新计算，数据库诊断仍实时执行。新增真实结果一致性、并发读取、双引擎及生命周期回归，不改变扑克数学、河牌任务行为或数据库结构。

- Harden the trainer's English/Chinese loading, offline, retry and next-round flows. Keep the last confirmed feedback and weakness snapshot until a new question succeeds; freeze submissions, guard rapid clicks, and explicitly avoid automatic POST retries/reconnect replay. Show the actual question engine and distinguish page-visit totals from database-wide history, including uncertain/lost responses.
- Replace growing client-side answer histories with running totals; show unavailable averages as “—”. Fix scalar slider thumb counts and forward accessible names to real inputs. Add recovery, concurrency, locale and slider regressions without changing poker calculations, scoring or storage.
- 完善训练器中英文加载、离线、重试与切题流程；新题成功前保留上一轮已确认反馈及薄弱项快照，提交时锁定输入、防止快速重复点击，不自动重试 POST 或联网后补发。展示题目实际引擎，明确本次页面统计与数据库历史的区别，并说明响应丢失时的未知结果。
- 将不断增长的浏览器答题数组改为累计统计，未作答时的平均值显示“—”；修复单值滑块数量和实际输入控件的无障碍名称。新增恢复、并发交互、双语与滑块回归，不改变扑克计算、评分或存储。
- Keep the three poker-table card rows separate on narrow screens with a minimum table height, verified at 320 px and 390 px. / 为牌桌设置最小高度，避免窄屏上的三排牌面重叠，并在 320 px 与 390 px 宽度验收。
- Match slider styles to Base UI's actual `data-orientation` attributes, restoring the visible track and a 44 px interaction area. / 滑块样式改为匹配 Base UI 实际的 `data-orientation` 属性，恢复可见轨道与 44 px 操作区域。

- Patch the Vitest toolchain's Vite 8.2.2 to 8.2.4 for three editor-launch advisories added to the advisory database on October 20. Verify both Vitest/mocker resolution and a real TypeScript transform, preserving the Next.js production framework; retain the separate unpatched `braces` disclosure.
- 针对 10 月 20 日公告库新增的三项编辑器启动告警，将 Vitest 工具链 Vite 从 8.2.2 定向升级至 8.2.4；验证 Vitest/mocker 的实际依赖解析和真实 TypeScript 转换，保持 Next.js 生产框架不变，继续披露独立且暂无补丁的 `braces` 告警。
- Update the development HTTP client's certifi to 2026.10.19 for GHSA-6q48-6c7w-9gw2. Inspect the OpenSSL-loaded bundle to ensure the affected emSign root is absent, without disabling TLS verification or modifying system trust stores.
- 开发 HTTP 客户端的 certifi 升至 2026.10.19；检查 OpenSSL 实际加载的证书库中受影响 emSign 根证书已移除，不关闭 TLS 验证，不修改系统信任库。

- Prepare trainer feedback inside the scoring transaction, explicitly flushing the answer before reading aggregates. Roll back insert/feedback failures and errors before a commit is applied without consuming the question; build no response data from the database after commit, including for direct callers with expiring sessions.
- Break tied weakness rankings by category for stable output. Add SQLite/PostgreSQL fault-injection, concurrent-retry, transaction-order, session-option and API recovery regressions; document transport/commit-acknowledgement limits. Preserve scoring mathematics, adaptive weights, engine fallback and historical data, with no schema migration.
- 训练反馈纳入评分事务，明确写入当前答案后再查询汇总；提交前的写入、反馈或提交失败会回滚，不消耗题目。提交成功后不再为响应读取数据库，也兼容直接调用时提交后过期的会话。
- 薄弱项误差相同时按类别稳定排序；新增 SQLite/PostgreSQL 故障注入、并发重试、事务顺序、会话选项与 API 恢复回归，并说明网络传输及提交确认的边界。评分数学、自适应权重、引擎回退和历史数据保持不变，无需数据库迁移。

- Reject boolean, string and floating-point seeds/counts before computation or persistence; share strict seed/count guards across direct Python engines, range equity, training, research and CFR. Preserve valid integer results, defaults, engine fallback and historical records.
- Add SQLite/PostgreSQL no-side-effect and exact 64-bit round-trip tests, direct-call and solver-state regressions, and bilingual OpenAPI/compatibility documentation. No schema migration or higher workload limit.
- Preserve the exact signed 64-bit seed maximum in published OpenAPI JSON instead of a rounded floating-point bound.
- 种子/次数拒绝布尔值、字符串和浮点数，在计算或入库前完成校验；Python 引擎、范围胜率、训练、研究与 CFR 统一使用严格校验，保留合法整数结果、默认值、引擎回退及历史记录。
- 新增 SQLite/PostgreSQL 无副作用和精确 64 位往返、直接调用与求解状态回归，并同步双语 OpenAPI/兼容性说明；不迁移数据库或提高工作量限制。
- 修复公开 OpenAPI JSON 中种子上限的浮点舍入，保留精确有符号 64 位整数边界。

- Isolate browser verification with automatically selected loopback ports, a fresh SQLite ledger, a private frontend source/build snapshot and per-run reports. Reject reuse of occupied services and direct unscoped Playwright runs; preserve the existing one-command workflow and real engine behavior.
- Add harness regressions for environment overrides, cleanup, malformed sessions, port collisions, process failures and interruption. Keep reports while removing only the current run's temporary data; document setup, debugging and crash-cleanup limits in English and Chinese.
- 浏览器验收改用自动回环端口、全新 SQLite 台账、私有前端源码/构建快照及按次报告；拒绝复用已占用服务和无隔离会话的直接运行，保留原有一条命令及真实引擎行为。
- 新增环境覆盖、清理、非法会话、端口冲突、进程失败与中断回归；保留报告，仅移除本次运行的临时数据，并以中英文说明安装、调试与崩溃清理边界。

- Stabilize the equity browser journey by waiting for the async chart note and matching the result label exactly. Prevent a strict-locator collision when both texts mention "exact equity"; no product copy, calculations, retries or timeouts are changed.
- 修复胜率浏览器流程的偶发定位冲突：等待异步图表说明后精确匹配结果标签，避免两段文字同时包含“exact equity”时严格定位失败；不修改产品文案、计算、重试次数或超时。

- Allocate CFR information sets only on their first visit in both Kuhn and the finite river solver. Preserve all traversal, update order, state isolation, evaluator selection and solver limitations; avoid constructing throwaway nodes and arrays on revisits.
- Add frozen-traversal complete-state regressions, continued-training/concurrency/durable API tests, and a reproducible benchmark with separate allocation counts and uninstrumented timings. Publish bilingual methods and raw measurements; recheck dependency advisories without suppressing the still-unpatched development-toolchain finding.
- Kuhn 与有限河牌 CFR 的信息集仅在首次访问时创建，保留全部遍历、更新顺序、状态隔离、评估器选择与求解限制，避免后续访问重复构造并丢弃节点和数组。
- 新增冻结遍历完整状态对照、连续训练/并发/持久化 API 回归及可复现基准；分配计数与无计数干扰的计时分开执行。同步发布中英文方法与原始实测，重新审计依赖并保留尚无修复版的开发工具链告警。

- Reuse actual showdown results for repeated fixed-hand postflop runouts inside each Monte Carlo request. Bound caches to 990/44/1 entries on flop/turn/river; leave preflop uncached. Preserve every RNG draw, sample contribution, confidence interval, convergence point, export field and selected-engine behavior.
- Add a frozen uncached reference, complete-output/draw-sequence parity checks, loss/tie/reversed-runout/concurrency/export regressions, and an output-checked benchmark with fresh request caches and uninstrumented timing. Document reproducible measurements and limits in English and Chinese.
- 固定手牌蒙特卡洛在单次请求内复用重复补牌的真实摊牌结果；翻牌/转牌/河牌缓存最多 990/44/1 项，翻牌前不缓存。保留每次随机抽牌、样本贡献、置信区间、收敛点、导出字段及引擎选择行为。
- 新增冻结的原算法参考、完整结果/抽牌序列核对，以及输牌/平局/反序补牌/并发/导出回归；基准每次使用全新请求缓存，计时不含评估计数包装器。中英文同步记录实测方法、复现命令与适用边界。

- Replace Bayesian point-sample plotting with versioned, API-computed bin-average densities on the full [0, 1] support. Preserve conjugate updates, legacy PDF fields, and historical records; disclose finite bin resolution and floating-point limits in English/Chinese. Use survival differences for upper-tail mass and inverse survival for high-coverage credible bounds.
- Validate direct Bayesian inputs and require unambiguous JSON numeric types. Reject non-finite/unresolved results before storage, with no silent normalization. Add independent closed-form, tail/concentration, numerical fault, SQLite/PostgreSQL export, and UI geometry/locale regressions.
- 贝叶斯图改用覆盖完整 [0,1] 的版本化后端区间平均密度，保留共轭更新、旧 PDF 字段与历史记录；双语说明分箱精度与浮点限制。上尾概率使用生存函数差，极端可信区间上界使用逆生存函数。
- 校验贝叶斯领域输入并要求明确的 JSON 数值类型；非有限或无法可靠计算的结果在入库前拒绝，不强行归一化。新增闭式公式、尾部/窄峰、数值故障、SQLite/PostgreSQL 导出及前端几何/语言回归。

- Patch Next.js and eslint-config-next from 16.3.6 to 16.3.8 for six newly reported framework advisories. Document actual exposure and retain the unresolved braces development-toolchain warning; preserve poker mathematics, seeded results, and automatic engine fallback.
- Add 14 final-image standalone HTTP regressions: patched runtime resolution, nine product routes with security headers, shipped JS/CSS, 404s, remote-image rejection, and production MCP exclusion. CI runs them on isolated loopback in the network-disabled, read-only production image, with bounded startup/requests and automatic shutdown.
- Next.js 与 eslint-config-next 从 16.3.6 升至 16.3.8，修复六项新增框架告警；记录实际影响边界，保留尚未解决的 braces 开发工具链告警，不改动扑克数学、种子结果或自动引擎回退。
- 新增 14 项最终镜像 HTTP 回归：实际补丁版本、九个产品路由及安全响应头、JS/CSS 资源、404、远程图片拒绝和生产环境不提供开发 MCP。CI 在禁网、只读生产镜像内通过隔离回环网络运行，限制启动/请求等待并自动关闭测试服务。

- Patch the launcher's transitive `shell-quote` to 1.11.0 (GHSA-pqg4-j6r4-53mv) and Next.js's `sharp` to 0.35.5 with librsvg 2.63.2 (GHSA-wq5f-xc86-pv6w). Preserve frozen installs and leave poker mathematics, seeded behavior, and Rust/Python fallback unchanged.
- Add dependency runtime regression tests for rejected post-comment line terminators, normal argument quoting, parallel command startup, security version floors, and real SVG/PNG/WebP decoding/encoding. Check the actual final standalone Docker image in network-disabled, read-only CI runs; add `pnpm test:dependencies` to the quality gate.
- 启动器间接依赖 `shell-quote` 升级至 1.11.0，Next.js 的 `sharp` 升级至 0.35.5（含 librsvg 2.63.2），修复对应两项告警；保留冻结安装，不改动扑克数学、种子行为或 Rust/Python 回退。
- 新增依赖运行时回归：注释后换行符拒绝、正常参数转义、并行启动、安全版本下限及真实 SVG/PNG/WebP 编解码；CI 在禁网、只读的最终独立部署镜像内验证原生依赖，并将 `pnpm test:dependencies` 纳入质量门禁。
- Recheck npm/Python advisories on 2026-10-07; keep the unresolved `braces` development-toolchain finding visible, without audit suppression. / 2026-10-07 重新审计 npm/Python 依赖；继续公开未解决的 `braces` 开发工具链告警，不屏蔽审计结果。
- Cross-check GitHub advisory data after the Python audit missed Mako; update the Alembic dependency to Mako 1.4.2 for GHSA-5639-2j2p-m4mx. Add POSIX/emulated Windows traversal guards and packaged migration-template rendering tests without changing the database schema. / 对照 GitHub 公告补上 Python 审计未报告的 Mako 风险；Alembic 间接依赖升级至 Mako 1.4.2，新增 POSIX/模拟 Windows 遍历拒绝与随包迁移模板渲染回归，不改变数据库结构。

- Replace per-pair Python objects in range equity with compact index/weight arrays and precomputed card masks. Preserve every legal pair, weighted distribution, exact accumulation order, seeded draw stream, and Rust/Python fallback. Add full-range and benchmark regression tests.
- Publish a reproducible full-table-checked setup benchmark: the full 169-class preflop workload uses 199.31 → 31.69 MiB of peak traced Python allocations (84.1% less) and 809.86 → 158.66 ms median setup time on the measured machine. These are preparation-only measurements, not process RSS or whole-app performance.
- 范围胜率改用紧凑索引/权重数组与预计算牌面掩码，保留全部合法组合、加权分布、精确累加顺序、种子抽样序列与 Rust/Python 回退；新增全范围及基准回归测试。
- 发布核对完整表的可复现准备阶段基准：实测完整 169 类翻牌前范围的 Python 跟踪分配峰值从 199.31 降至 31.69 MiB（减少 84.1%），准备耗时中位数从 809.86 降至 158.66 毫秒；不代表进程 RSS 或整个应用性能。
- Patch `source-map-js` to 1.2.2 for GHSA-68fv-2mgg-jv7q; recheck and retain disclosure of the still-unpatched `braces` advisory. / 将 `source-map-js` 升级至 1.2.2 修复对应告警；重新核实并保留尚无上游补丁的 `braces` 风险披露。

- Accelerate Rust's existing best-of-21 evaluator with stack-resident rank counts/groups and straight bitmasks, validating unique cards once at the public boundary. Preserve complete rank vectors, seeded results, Python fallback, and all statistical methods.
- Exhaustively compare every physical five-card hand (2,598,960) with the original test-only ranker; check all rank subsets, 5,000 seeded seven-card hands, kicker edge cases, suit/order invariance, invalid extension input, and complete cross-engine Monte Carlo results. Add a reproducible, output-checked baseline-extension benchmark and publish measured timings.
- 优化 Rust 完整 21 子集评估路径，以栈内点数计数/分组和顺子位掩码减少重复分配，仅在公开入口校验唯一性；保留完整牌力向量、固定种子结果、Python 回退及全部统计方法。
- 穷举全部 2,598,960 种五张牌与原始测试专用评估器对照；验证全部点数子集、5,000 组七张牌、踢脚牌边界、花色/顺序不变量、扩展非法输入及双引擎完整蒙特卡洛结果。新增核对完整输出的基线扩展对照命令与实测记录。
- Disclose the currently unpatched `braces` development-toolchain advisory (GHSA-vfj7-8cjw-p6xm) without suppressing audit results. / 如实记录目前尚无修复版的 `braces` 开发工具链告警，不屏蔽审计结果。

- Patch Next.js / eslint-config-next to 16.3.6 and the toolchain's brace-expansion branches to 1.1.21 / 5.0.12 for the September 30 dependency advisories. The app does not currently use the affected `next/og` dynamic image API. / 针对 9 月 30 日依赖告警升级 Next.js 及 ESLint 配套至 16.3.6，工具链 brace-expansion 至 1.1.21 / 5.0.12；当前应用未使用受影响的 `next/og` 动态图片接口。
- Replace fixed-hand Monte Carlo normal-approximation intervals with conservative, pointwise 95% Hoeffding bounds; one-sample variance/standard error are null. Preserve seeded samples and point estimates, add versioned method metadata, and leave historical records unchanged.
- Explain fixed-sample coverage and optional-stopping limitations in both languages, keep charts within 0–100%, avoid truncated interval endpoints, and include uncertainty metadata in research CSV exports. Add deterministic distribution-coverage and cross-engine regression tests.
- 固定手牌蒙特卡洛区间改为保守的逐点 95% Hoeffding 界，单样本方差/标准误返回 null；保留种子样本与点估计，新增版本化方法元数据，旧记录不改写。
- 双语说明固定样本量覆盖率与提前停止限制，图表限定 0–100%，完整显示区间端点，研究 CSV 保留方法元数据；补充确定性分布覆盖率与跨引擎回归测试。

- Update the test-only transitive `undici` dependency to 8.10.2 for [GHSA-3wwx-pv8p-q78v](https://github.com/nodejs/undici/security/advisories/GHSA-3wwx-pv8p-q78v). / 将测试环境间接依赖 `undici` 升级至 8.10.2，修复该 WebSocket 拒绝服务漏洞。
- Add indexed cursor-paginated experiment summaries and on-demand original JSON exports without loading every saved result. Preserve 64-bit integer seeds in browser copy/download and keep legacy experiment endpoints compatible.
- Replace the hardcoded SQLite badge with the queried database backend; add bilingual pagination, empty/error/retry states, clipboard feedback, keyboard-accessible JSON, and request cancellation. Cover SQLite/PostgreSQL paging, concurrent inserts/deletion, lossless exports, and frontend recovery/race conditions.
- 新增基于索引的游标分页实验摘要和按需原始 JSON 导出，不再批量加载全部结果；浏览器复制/下载保留完整 64 位整数种子，旧实验接口保持兼容。
- 数据库标识改为实际查询后端，新增双语分页、空状态、错误/重试、剪贴板反馈、可键盘访问的 JSON 和请求取消；补充 SQLite/PostgreSQL 分页、新增/删除记录、无损导出及前端恢复/竞态回归测试。

- Bind container web/API ports to loopback by default. Add validated custom local ports that synchronize the frontend build URL, CORS defaults, browser opening, and health/documentation links without rewriting existing credentials.
- Validate Compose configuration before shutdown/restart; cover invalid ports, legacy URL overrides, secret preservation, proxy overrides, and the real rendered Compose model. Document build-time API URL changes and the lack of built-in authentication in English and Chinese.
- 容器 Web/API 端口默认绑定本机回环地址；新增校验后的自定义本机端口，同步前端构建地址、跨域默认值、浏览器打开及健康检查/文档链接，不重写已有凭据。
- 停止/重启前校验 Compose 配置；补充非法端口、旧版 URL 覆盖、凭据保留、反向代理覆盖及真实 Compose 渲染模型测试。中英文文档明确 API 地址需重新构建，以及系统没有内置身份认证的边界。

- Reuse actual river showdown outcomes within each solver job while preserving complete strategies and convergence traces; add a reproducible cached/uncached benchmark for both engines.
- Reject underflowed solver chance mass, invalid evaluator outputs, and invalid direct iteration counts. Validate games before creating jobs; roll back failed writes, preserve original errors when failure reporting also fails, and always release solver capacity.
- Add SQLite/PostgreSQL fault-injection and concurrency regression tests; document synchronous, per-process limits and interrupted-job recovery limitations.
- 在每个河牌求解任务内复用真实摊牌结果，完整策略和收敛轨迹保持不变；新增双引擎缓存/未缓存对照基准。
- 拒绝求解权重总质量下溢、非法评估输出和非法直接迭代次数；创建任务前验证牌局，写入失败时回滚，失败状态也无法写入时保留原始异常，并始终释放并发名额。
- 新增 SQLite/PostgreSQL 真实故障注入与并发回归测试，明确同步接口、进程级并发及中断任务恢复的限制。

- Halve exact turn-map showdown evaluations from 1,980 to 990 by sharing unordered runouts; preserve all 45 conditional equities, canonical ordering, and Rust/Python fallback. Add an alternating-order, output-checked benchmark and mathematical derivation.
- Reject cross-player duplicate cards at both showdown boundaries and malformed direct card construction. Expand exact-enumeration, split-pot, symmetry, API, fallback, and cross-engine regression coverage.
- 通过复用无序补牌组合，将精确转牌地图的摊牌评估由 1,980 次减至 990 次；保持全部 45 张转牌的条件胜率、标准顺序及 Rust/Python 回退不变，新增交替执行顺序且核对完整结果的性能基准与数学推导。
- 两个摊牌引擎均拒绝双方共享同一张牌的非法状态，并修复直接创建非法牌对象的漏洞；补充精确枚举、平局、对称性、API、回退和跨引擎回归测试。

- Correct research policy names: the former `CFRAgent` is a fixed `SoftmaxAgent`, not a trained CFR solver. Distinguish the conservative threshold baseline from the true pot-odds oracle without changing seeded scenario/action sequences.
- Add call frequency, standard error, approximate 95% mean-EV intervals, and versioned methodology to saved research results. Expose editable, precision-checked seeds and self-contained JSON/CSV exports; fix CSV quote escaping and bilingual result labels.
- 修正研究策略命名：原 `CFRAgent` 实为固定 `SoftmaxAgent`，不冒充经过 CFR 训练的求解器；区分保守阈值与已知胜率的底池赔率策略，并保持种子抽样序列不变。
- 研究记录新增跟注频率、标准误、平均 EV 的近似 95% 区间与方法版本；界面支持精度校验后的自定义种子、完整 JSON/CSV 导出，并修复 CSV 引号转义与双语结果标签。

- Persist trainer questions with a 24-hour lifetime and atomic one-time scoring across API workers/restarts; failed writes roll back without consuming the question.
- Add packaged, transactional Alembic upgrades for fresh and legacy databases, signed 64-bit PostgreSQL seeds, explicit UTC history timestamps, and an indexed stable experiment timeline.
- Stop on configured-database initialization failures instead of silently diverting experiments into SQLite; preserve the independent Rust/Python fallback.
- Add real PostgreSQL migration, concurrency, restart, and rollback tests to CI, with bilingual upgrade/recovery documentation.

- 训练题持久化并保留 24 小时有效期，支持跨 API 进程/重启的一次性原子评分；写入失败会回滚，不消耗题目。
- 新增随包分发的事务型 Alembic 新库/旧库升级，支持 PostgreSQL 有符号 64 位种子、明确的 UTC 时间戳和带索引的稳定台账排序。
- 指定数据库初始化失败时明确停止，不再悄悄把实验写入 SQLite；独立的 Rust/Python 回退保持不变。
- CI 新增真实 PostgreSQL 迁移、并发、重启与回滚测试，并同步中英文升级恢复文档。

- Precompute weighted sampling distributions and reuse the deck without changing seeded pair/runout sequences; add a reproducible range benchmark and exact/Monte Carlo regression coverage.
- Run diagnostic Kuhn verification once per service startup, enforce configured range-sampling limits, and reject underflowed zero-mass ranges with a structured error.
- Harden launcher credential creation against concurrent starts and missing database credentials; validate restart arguments before stopping, report browser-opening failures honestly, and add `--no-build` for existing images.
- Isolate API test databases from local experiment data and add launcher regression coverage to the existing quality gate.

- 预计算加权采样分布并复用牌堆，保持固定种子的手牌对与补牌序列不变；新增可复现范围基准与精确/蒙特卡洛回归测试。
- 诊断 Kuhn 自检改为每次服务启动时执行一次；范围采样遵守配置上限，权重下溢导致总质量为零时返回结构化错误。
- 加固启动器的并发凭据创建和数据库凭据丢失保护；停止服务前校验重启参数，如实报告浏览器打开失败，并新增 `--no-build` 复用镜像选项。
- API 测试数据库与本地实验数据隔离；启动器回归测试纳入已有质量门禁。

- Added CODEOWNERS and immutable SHA pinning for every GitHub Actions dependency.
- Updated PyO3 to 0.29 to resolve GHSA-36hh-v3qg-5jq4 and GHSA-chgr-c6px-7xpp.
- 新增 CODEOWNERS，并将所有 GitHub Actions 依赖锁定到不可变提交 SHA。
- 将 PyO3 升级至 0.29，修复 GHSA-36hh-v3qg-5jq4 与 GHSA-chgr-c6px-7xpp。
- Added the bilingual `./pokerlab` launcher for one-command build, startup, health verification, browser opening, status, logs, and safe shutdown.
- Replaced the checked-in Compose password with a locally generated random credential and removed the unnecessary host PostgreSQL port.

- 新增双语 `./pokerlab` 启动器，以一条命令完成构建、启动、健康检查、浏览器打开、状态查询、日志与安全停止。
- 移除 Compose 中写死的数据库口令，改为本地随机生成，并取消不必要的 PostgreSQL 宿主机端口暴露。

## 1.0.0 — 2026-09-02

- Released the bilingual Next.js research interface and typed FastAPI service.
- Added exact and Monte Carlo equity, weighted ranges, adaptive training, EV analysis, CFR+ river solving, Bayesian research, agent comparisons, and experiment persistence.
- Added the Rust/PyO3 evaluator with Python reference fallback and cross-check tests.
- Added desktop/mobile browser validation, CI, reproducible containers, mathematical documentation, and measured benchmark records.
- Hardened state validation, engine attribution, request tracing, solver concurrency, stale-result handling, and deployment workflows.

- 发布双语 Next.js 研究界面与类型化 FastAPI 服务。
- 加入精确/蒙特卡洛胜率、加权范围、自适应训练、EV、CFR+ 河牌求解、贝叶斯研究、代理对比和实验持久化。
- 加入 Rust/PyO3 评估器、Python 参考回退与交叉验证测试。
- 加入桌面/移动端浏览器验收、CI、可复现容器、数学文档和实测基准。
- 强化状态校验、引擎归因、请求追踪、求解器并发、陈旧结果处理与部署流程。
