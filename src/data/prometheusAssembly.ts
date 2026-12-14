export const prometheusAssemblyParts: { url: string; matrix: number[] }[] = [
  {
    url: "/models/prometheus/base_link.STL",
    matrix: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0.75, 1],
  },
  {
    url: "/models/prometheus/BS_Link.STL",
    matrix: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0.8681, 1],
  },
  {
    url: "/models/prometheus/SE_Link.STL",
    matrix: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0.1157, 0.9456, 1],
  },
  {
    url: "/models/prometheus/EW1_Link.STL",
    matrix: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0.1157, 1.30135, 1],
  },
  {
    url: "/models/prometheus/W12_Link.STL",
    matrix: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0.0695, 0, 1.30135, 1],
  },
  {
    url: "/models/prometheus/W23_Link.STL",
    matrix: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0.35575, 0, 1.30135, 1],
  },
  {
    url: "/models/prometheus/W3Eff_Link.STL",
    matrix: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0.41925, 0, 1.42135, 1],
  },
  // Robotiq FTS150 Force-Torque Sensor & 2F-140 Adaptive Gripper
  {
    url: "/models/prometheus/robotiq_fts150.stl",
    matrix: [0, -0.6, 0, 0, 0, 0, -0.6, 0, 1, 0, 0, 0, 0.49575, 0, 1.42135, 1],
  },
  {
    url: "/models/prometheus/robotiq_arg2f_base_link_fine.stl",
    matrix: [0, 0, -1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0.53325, 0, 1.42135, 1],
  },
  {
    url: "/models/prometheus/robotiq_arg2f_140_outer_knuckle.stl",
    matrix: [0, 0, -1, 0, 0.62161, -0.783327, 0, 0, -0.783327, -0.62161, 0, 0, 0.588155, -0.030601, 1.42135, 1],
  },
  {
    url: "/models/prometheus/robotiq_arg2f_140_outer_finger.stl",
    matrix: [0, 0, -1, 0, 0.62161, -0.783327, 0, 0, -0.783327, -0.62161, 0, 0, 0.579113, -0.061036, 1.42135, 1],
  },
  {
    url: "/models/prometheus/robotiq_arg2f_140_inner_knuckle.stl",
    matrix: [0, 0, -1, 0, 0.62161, -0.783327, 0, 0, -0.783327, -0.62161, 0, 0, 0.59467, -0.0127, 1.42135, 1],
  },
  {
    url: "/models/prometheus/robotiq_arg2f_140_inner_finger.stl",
    matrix: [0, 0, -1, 0, 1, 0, 0, 0, 0, -1, 0, 0, 0.652039, -0.107535, 1.42135, 1],
  },
  {
    url: "/models/prometheus/robotiq_arg2f_140_finger_tip.stl",
    matrix: [0, 0, -1, 0, 1, 0, 0, 0, 0, -1, 0, 0, 0.690259, -0.083537, 1.42135, 1],
  },
  {
    url: "/models/prometheus/robotiq_arg2f_140_outer_knuckle.stl",
    matrix: [0, 0, 1, 0, 0.62161, 0.783327, 0, 0, -0.783327, 0.62161, 0, 0, 0.588155, 0.030601, 1.42135, 1],
  },
  {
    url: "/models/prometheus/robotiq_arg2f_140_outer_finger.stl",
    matrix: [0, 0, 1, 0, 0.62161, 0.783327, 0, 0, -0.783327, 0.62161, 0, 0, 0.579113, 0.061036, 1.42135, 1],
  },
  {
    url: "/models/prometheus/robotiq_arg2f_140_inner_knuckle.stl",
    matrix: [0, 0, 1, 0, 0.62161, 0.783327, 0, 0, -0.783327, 0.62161, 0, 0, 0.59467, 0.0127, 1.42135, 1],
  },
  {
    url: "/models/prometheus/robotiq_arg2f_140_inner_finger.stl",
    matrix: [0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0.652039, 0.107535, 1.42135, 1],
  },
  {
    url: "/models/prometheus/robotiq_arg2f_140_finger_tip.stl",
    matrix: [0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0.690259, 0.083537, 1.42135, 1],
  },
];
