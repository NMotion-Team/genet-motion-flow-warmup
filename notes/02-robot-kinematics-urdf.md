# Robot Kinematics and URDF Notes

## SE(3) and coordinate frames


## Forward kinematics


## Jacobian and inverse kinematics


## URDF link / joint tree


## From joint trajectory to image-plane action flow

```text
joint trajectory
  -> link transforms
  -> robot surface points
  -> camera projection
  -> visibility test
  -> 2D action-flow trajectories
```

## Questions

- URDF 提供哪些信息，缺少哪些信息？
- 为什么 flow 更适合成为模型接口，但不保证可执行？
