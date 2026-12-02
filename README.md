# CrossSeg3D

**Segment 3D Instances Online across Embodiments via Nonlinear Spatiotemporal State Estimation**  
AAAI Conference on Artificial Intelligence (AAAI 2027)

Enze Zhu<sup>*</sup>, Kan Wei<sup>*</sup>, Yongkang Zou<sup>*</sup>, Xuyang Li, Luxiao Xu, Yunfeng Wan, Kaibo Yang, Zhan Chen, Xiaoxuan Liu<sup>†</sup>, and Lei Wang

<sup>*</sup> Equal contribution · <sup>†</sup> Corresponding author

**[Project page](https://enzezhu2001.github.io/CrossSeg3D-Page/)** · arXiv (forthcoming) · Code (forthcoming)

## Overview

CrossSeg3D is a unified framework for online 3D instance segmentation across aerial, ground-level, and indoor platforms. It formulates instance evolution as nonlinear spatiotemporal state estimation and maintains a 3D instance memory as RGB-D frames arrive. The **Spatial Measurement Calibrator** maps observations at different sensing scales into a common query space. Conditioned on these calibrated measurements, the **Temporal State Predictor** predicts how memory states evolve before association, helping the model match moving objects across frames.

![CrossSeg3D architecture showing spatial measurement calibration, temporal state prediction, confidence-gated association, and recurrent memory updates](assets/overview.webp)

## Results

Under scenario-specific training, CrossSeg3D achieves the following 3D mask average precision on the three benchmarks.

| Benchmark | Embodiment | AP at 0.25 IoU (%) | AP at 0.50 IoU (%) |
| --- | --- | ---: | ---: |
| ClaraVid | Aerial | 33.6 | 12.7 |
| SHIFT | Ground-level | 34.4 | 17.0 |
| ScanNet | Indoor | 77.8 | 61.8 |

The project page also reports results under unified cross-embodiment training, where the spatial stage is trained jointly on all three datasets and the temporal stage is fine-tuned for each scenario. [Explore the comparisons](https://enzezhu2001.github.io/CrossSeg3D-Page/#results).

## Citation

```bibtex
@inproceedings{zhu2027crossseg3d,
  title     = {{CrossSeg3D}: Segment {3D} Instances Online across Embodiments
               via Nonlinear Spatiotemporal State Estimation},
  author    = {Zhu, Enze and Wei, Kan and Zou, Yongkang and Li, Xuyang
               and Xu, Luxiao and Wan, Yunfeng and Yang, Kaibo and Chen, Zhan
               and Liu, Xiaoxuan and Wang, Lei},
  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence},
  year      = {2027}
}
```
