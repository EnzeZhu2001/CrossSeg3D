<h1>
  <img src="assets/mark.svg" width="36" height="36" alt="CrossSeg3D logo">
  CrossSeg3D: Segment 3D Instances Online across Embodiments via Nonlinear Spatiotemporal State Estimation
</h1>

<p align="center">
  <a href="https://arxiv.org/abs/2612.10305">
    <img src="https://img.shields.io/badge/arXiv-2612.10305-B31B1B.svg" alt="arXiv: 2612.10305">
  </a>
  <a href="https://enzezhu2001.github.io/CrossSeg3D/">
    <img src="https://img.shields.io/badge/Project%20Page-CrossSeg3D-FFC72C.svg" alt="Project Page">
  </a>
</p>

🎉Accepted by the 41st AAAI Conference on Artificial Intelligence (AAAI 2027)

👨‍🎓Enze Zhu, Kan Wei, Yongkang Zou, Xuyang Li, Luxiao Xu, Yunfeng Wan, Kaibo Yang, Zhan Chen, Xiaoxuan Liu, and Lei Wang

## 👀Overview

CrossSeg3D is a unified framework for online 3D instance segmentation across aerial, ground-level, and indoor platforms. It formulates instance evolution as nonlinear spatiotemporal state estimation and maintains a 3D instance memory as RGB-D frames arrive. The **Spatial Measurement Calibrator** maps observations at different sensing scales into a common query space. Conditioned on these calibrated measurements, the **Temporal State Predictor** predicts how memory states evolve before association, helping the model match moving objects across frames.

![CrossSeg3D architecture showing spatial measurement calibration, temporal state prediction, confidence-gated association, and recurrent memory updates](assets/overview.webp)

## 🎯Results

Under scenario-specific training, CrossSeg3D achieves the following 3D mask average precision on the three benchmarks.

| Benchmark | Embodiment | AP25 (%) | AP50 (%) |
| --- | --- | ---: | ---: |
| ClaraVid | Aerial | 33.6 | 12.7 |
| SHIFT | Ground-level | 34.4 | 17.0 |
| ScanNet | Indoor | 77.8 | 61.8 |

## ❤Citation

```bibtex
@article{zhu2026crossseg3dsegment3dinstances,
  title={{CrossSeg3D}: Segment {3D} Instances Online across Embodiments via Nonlinear Spatiotemporal State Estimation},
  author={Zhu, Enze and Wei, Kan and Zou, Yongkang and Li, Xuyang and Xu, Luxiao and Wan, Yunfeng and Yang, Kaibo and Chen, Zhan and Liu, Xiaoxuan and Wang, Lei},
  journal={arXiv preprint arXiv:2612.10305},
  year={2026}
}
```
