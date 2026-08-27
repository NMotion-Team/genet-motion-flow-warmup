# GenET Motion-Flow Warmup

这个目录用于补齐 GenET motion/action-flow 方案所需的视觉、机器人学、生成模型和 robot-learning 基础。

教学页面：<https://nmotion-team.github.io/genet-motion-flow-warmup/>

目标不是完整修完所有课程，而是在约 20-25 小时后能够独立解释并评审下面的架构：

```text
Source task + Target identity/state
  -> predict Target motion/action flow
  -> use clean predicted flow as MoT context
  -> generate Target video and embodiment-specific action
```

## 最重要的三个 Flow

1. **Optical flow**：相邻图像之间的二维像素位移。
2. **Action/motion flow**：作为世界模型 control/context 的未来运动计划。
3. **Rectified flow / flow matching**：从噪声生成数据的训练方法，不是像素运动。

## 建议顺序

| 阶段 | 时间 | 重点 | 对应资料 |
| --- | ---: | --- | --- |
| 1. Vision motion | 5 h | Camera model、tracking、optical/scene flow、camera-motion removal | `docs/01-vision-motion/` |
| 2. Robot geometry | 5 h | SE(3)、FK、Jacobian、IK、URDF、joint/link transforms | `docs/02-robot-kinematics-urdf/` |
| 3. Generative models | 6 h | Diffusion、flow matching、CFG、VAE、DiT、clean/noisy context | `docs/03-flow-matching-diffusion/` |
| 4. MoT foundations | 3-4 h | Attention、token、head、MoE routing、第三 modality | `docs/04-transformers-mot/` |
| 5. Robot learning | 4 h | Behavior cloning、world model、model-based planning、policy/action head | `docs/05-robot-learning/` |
| 6. Paper synthesis | 3 h | FOFPred、Hydra-0、CoTracker、Diffusion Policy | `docs/06-key-papers/` |

## 10 天最小计划

### Day 1-2: Camera、tracking 与 optical flow

- CS231A Camera Models。
- CS231A Feature Tracking。
- CS231A Optical and Scene Flow。
- 只读 CoTracker3 的 Introduction、Method overview 和输出张量定义。
- 在 `notes/01-vision-motion.md` 回答：optical flow、point track、scene flow 有什么区别？

### Day 3-4: URDF 与运动学

- Modern Robotics Chapter 3：Rigid-Body Motions。
- Chapter 4：Forward Kinematics。
- Chapter 5：Velocity Kinematics / Jacobian。
- Chapter 6：Inverse Kinematics，只读问题定义和数值解法。
- 查看 UR5 URDF 示例和 robot_state_publisher 文档。
- 在 `notes/02-robot-kinematics-urdf.md` 画出 `joint state -> link pose -> camera projection -> flow`。

### Day 5-7: Flow matching、VAE 与 DiT

- MIT 6.S184 notes Sections 2-3：Flow and Diffusion、Flow Matching。
- Section 5：Classifier-Free Guidance。
- Section 6：Neural architectures、VAE、large image/video generators。
- 配合 Lecture 2 和 Lecture 4 slides。
- 在 `notes/03-flow-matching-diffusion.md` 解释 clean context 和 noisy output 的区别。

### Day 8: Attention、MoE 与 MoT

- CS336 Lecture 3：Transformer architectures。
- CS336 Lecture 4：Attention alternatives and Mixture of Experts。
- 在 `notes/04-transformers-mot.md` 设计 `flow2llm`、`llm2flow` 和 motion modality tokens。

### Day 9-10: Robot learning 与两阶段生成

- CS285 Lecture 2：Supervised Learning of Behaviors。
- Lectures 10-12：Model-based planning / RL / policy learning。
- Lecture 16：Transfer and multi-task learning。
- Diffusion Policy：Introduction、Method、Architecture。
- 在 `notes/05-robot-learning.md` 解释为什么 flow 不能直接等于 executable action。

### Day 11: 重读关键论文

按顺序：

1. CoTracker3：tracker 是如何从已有视频得到 point tracks 的。
2. FOFPred：如何从当前图像和语言预测未来 dense optical flow。
3. Hydra-0：如何把 action flow 当跨本体 control interface。
4. Diffusion Policy：如何把视觉/状态条件映射成 action trajectory。

完成 `notes/06-paper-comparison.md`。

## 暂时跳过

- Q-learning、PPO、actor-critic。
- 完整机器人动力学、力控与 MPC。
- SLAM、NeRF、3D Gaussian Splatting。
- SDE 的严格数学证明。
- FSDP/NCCL 等分布式系统细节。

## Warmup 完成标准

完成后，应能独立回答：

- CoTracker、optical flow、action flow、rectified flow 分别是什么？
- 为什么 Target GT flow 在 transfer inference 时不可用？
- 如何从 URDF、joint trajectory 和 camera calibration 得到 projected robot flow？
- 为什么 flow/video/action 同时预测时，flow 还不是真正的 context？
- 为什么需要 `plan -> clean flow -> generate` 两阶段采样？
- 为什么 predicted-flow training 需要处理 teacher forcing / exposure bias？
- 为什么最终仍需要 per-embodiment action schema/head？

学习进度记录在 [PROGRESS.md](PROGRESS.md)，资料来源和下载地址见 [SOURCES.md](SOURCES.md)。
