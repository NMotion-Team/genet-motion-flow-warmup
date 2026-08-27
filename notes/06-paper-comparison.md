# Paper Comparison

| 维度 | CoTracker3 | FOFPred | Hydra-0 | Proposed GenET Extension |
| --- | --- | --- | --- | --- |
| 输入 | | | | |
| 输出 | | | | |
| Motion representation | | | | |
| 是否需要 future frames | | | | |
| 是否需要 URDF / geometry | | | | |
| 是否生成 executable action | | | | |
| Training supervision | | | | |
| Transfer-time path | | | | |

## Proposed causal story

```text
Training:
Target GT video -> Target flow label -> supervise Flow Planner

Transfer inference:
Source task + Target identity/state
  -> predicted Target flow
  -> clean flow context
  -> Target video + per-embodiment action
```

## Open design questions

- Dense optical flow、sparse trajectories，还是二者混合？
- 如何分离 object flow、target robot flow 与 camera flow？
- Flow Planner 和 Generator 是否共享 MoT 参数？
- 如何控制 teacher-forcing gap？
- 用哪些 flow、video、identity 和 action 指标做最小 A/B？
