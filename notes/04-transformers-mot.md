# Transformer, MoE and MoT Notes

## Token, embedding and QKV attention


## Attention head vs output head


## MoE / MoT routing


## Proposed motion modality

```text
flow2llm: flow latent -> motion tokens
llm2flow: motion tokens -> flow velocity / latent
```

## Two-pass sampling

```text
Pass 1: Source + Target identity/state -> clean predicted Target flow
Pass 2: clean flow context -> Target video + Target action
```

## Questions

- 是否共享同一个 MoT backbone？
- Flow token 应该使用 causal attention 还是 two-pass sampling？
- Object flow 和 robot flow 是否需要独立 route/head？
