import React, { useEffect, useId, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AnimatePresence,
  motion,
  useReducedMotion
} from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  CircuitBoard,
  Cpu,
  Github,
  Menu,
  Plus,
  X,
} from "lucide-react";
import heroImage from "../IMG_0005.JPG";
import fraudPresentationImage from "../assets/media/ai-fraud-presentation.jpg";
import profileImage from "../assets/img/profilepic.png";
import cornellSeal from "../assets/img/cornell-seal.svg";
import stuyvesantLogo from "../assets/img/stuyvesant-logo.svg";
import amdLogo from "../assets/img/amd-logo.png";
import spectrumLogo from "../assets/img/spectrum-logo.png";
import charterLogo from "../assets/img/charter-logo.png";
import experienceCornellLogo from "../assets/img/cornell-experience-logo.png";
import ewbCornellLogo from "../assets/img/ewb-cornell-logo.png";
import cslLogo from "../assets/img/csl-logo.png";
import fpgaDemo from "../assets/media/fpga-demo.mp4";
import simulationDemo from "../assets/media/simulation-demo.mp4";
import "./styles.css";
import "./refinements.css";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Coursework", href: "#coursework" },
  { label: "Contact", href: "#contact" }
];

const heroMedia = [
  { type: "image", src: heroImage, label: "Systems Lab", format: "landscape", alt: "Md Shad collaborating on a desktop computer hardware build" },
  { type: "video", src: simulationDemo, label: "Architecture Simulation", format: "landscape" },
  { type: "image", src: fraudPresentationImage, label: "AI Fraud Presentation", format: "landscape", alt: "Md Shad presenting an AI fraud-prevention system at Spectrum" },
  { type: "video", src: fpgaDemo, label: "FPGA Prototype", format: "portrait" }
];

const projectCatalog = [
  {
    number: "01",
    rank: 5,
    title: "Hardware ODE Solver",
    category: "FPGA / Hardware–Software Co-Design",
    period: "Jan 2026 to Feb 2026",
    summary:
      "A fixed-point FPGA solver for the Lorenz system with HPS control and real-time VGA visualization.",
    impact: "Real-time chaotic-system integration",
    bullets: [
      "Concepts: numerical integration, chaotic dynamics, and the tradeoff between fixed-point precision and hardware cost.",
      "System design: divide continuous computation and interactive control between the FPGA and its processor.",
      "Outcome: real-time attractor visualization with adjustable parameters, initial conditions, and playback controls."
    ],
    tools: ["Verilog", "Cyclone V", "HPS", "VGA"],
    filters: ["FPGA"],
    image: "/assets/projects/hardware-ode-solver.jpg",
    imageAlt: "Lorenz attractors rendered by the hardware ODE solver",
    detail:
      "We built an FPGA-based solver to explore the Lorenz system, a classic example of how a deterministic system can produce chaotic behavior. The project connects numerical simulation with digital hardware: repeated calculations become a continuous stream of updates rather than a software-only computation. It also illustrates sensitivity to initial conditions, where small changes can produce very different trajectories over time. The FPGA handles the numerical workload while the processor provides interactive control and visualization. Real-time VGA output makes the behavior visible as parameters change, bringing together numerical precision, hardware throughput, and a responsive user interface.",
    visual: "tpu",
    tone: "lime"
  },
  {
    number: "02",
    rank: 9,
    title: "Mandelbrot Set Visualizer",
    category: "Parallel FPGA Rendering",
    period: "Feb 2026 to Mar 2026",
    summary:
      "An interactive 640×480 Mandelbrot renderer using parallel fixed-point iterator pipelines and on-chip memory.",
    impact: "43 parallel iterators · 20 ms frame",
    bullets: [
      "Concepts: fractal visualization, independent pixel workloads, and fixed-point numerical representation.",
      "Engineering focus: balance parallel computation with memory bandwidth and display timing.",
      "User experience: processor-controlled pan and zoom with direct VGA output and performance monitoring."
    ],
    tools: ["Verilog", "Fixed-Point", "M10K", "VGA"],
    filters: ["FPGA"],
    image: "/assets/projects/mandelbrot-visualizer.jpg",
    imageAlt: "Mandelbrot set rendered on the FPGA-driven VGA display",
    detail:
      "We built an interactive Mandelbrot visualizer to study how a highly repetitive graphics workload can benefit from FPGA parallelism. Each pixel represents an independent calculation, but different parts of the image require different amounts of work. That makes the project an exercise in balancing compute resources, memory access, and display bandwidth rather than simply adding more arithmetic units. Panning and zooming connect the hardware renderer to an interactive viewing experience. The completed design used 43 parallel iterators and achieved a 20 ms frame time at 640×480 resolution, demonstrating the value of matching a parallel architecture to its workload.",
    visual: "cpu",
    tone: "violet"
  },
  {
    number: "03",
    rank: 10,
    title: "Multiprocessor Drum Synthesis",
    category: "FPGA Audio / Physical Modeling",
    period: "Mar 2026",
    summary:
      "A hardware-accelerated physical-modeling synthesizer that solves a damped 2D wave equation in real time.",
    impact: "12,800 nodes at 48 kHz",
    bullets: [
      "Concepts: physical modeling, coupled wave behavior, damping, and the relationship between vibration and sound.",
      "Engineering focus: balance numerical precision, parallel computation, and limited FPGA resources.",
      "Outcome: continuous synthesized drum audio delivered through the onboard audio DAC."
    ],
    tools: ["Verilog", "FPGA Audio", "DSP Blocks", "M10K"],
    filters: ["FPGA"],
    image: "/assets/projects/multiprocessor-drum-synthesis.jpg",
    imageAlt: "Labeled DE1-SoC controls for the multiprocessor drum synthesizer",
    detail:
      "We developed a digital drum synthesizer that produces sound by modeling a vibrating surface rather than playing a recording. A virtual drum is represented as a mesh of interacting points, so the character of the sound emerges from the motion of the model. Updating that mesh fast enough for audio connects numerical simulation with real-time hardware design. The project also explores how damping and tension influence a synthesized instrument, including how its pitch changes as a strike decays. Our FPGA implementation simulated 12,800 nodes at 48 kHz, linking a spatial model to continuous audio output.",
    visual: "audio",
    tone: "orange"
  },
  {
    number: "04",
    rank: 1,
    title: "Ultra-Low-Latency Shack–Hartmann FPGA Reconstruction Engine",
    category: "Adaptive Optics / FPGA",
    period: "Jan 2026 to May 2026",
    summary:
      "An ultra-low-latency, fully streaming FPGA pipeline for real-time sensor-data reconstruction.",
    impact: "120 ns end-to-end latency",
    bullets: [
      "Concepts: wavefront reconstruction, streaming dataflow, and the difference between latency and throughput.",
      "Engineering focus: coordinate numerical precision, hardware parallelism, and processor–FPGA communication.",
      "Validation: use reconstruction diagnostics to connect fast hardware output with meaningful sensor results."
    ],
    tools: ["SystemVerilog", "Cyclone V", "DMA", "Fixed-Point DSP"],
    filters: ["FPGA"],
    image: "/assets/projects/shack-hartmann-diagnostics.png",
    imageAlt: "HCIPy and FPGA wavefront reconstruction diagnostic plots",
    website: "https://people.ece.cornell.edu/land/courses/ece5760/FinalProjects/s2026/sjb336_mss464_mjg397/sjb336_mss464_mjg397/sjb336_mss464_mjg397/index.html",
    detail:
      "We developed a streaming FPGA reconstruction engine for a Shack–Hartmann sensor, which measures the shape of an optical wavefront. In adaptive optics, reconstruction must keep up with incoming measurements so a system can respond to changing distortions. The central challenge is predictable latency: the result needs to arrive quickly and consistently, not just achieve a high average processing rate. This project connects optical sensing with hardware acceleration, numerical representation, and system-level communication. The design achieved 120 ns end-to-end latency in the documented 50 MHz setup, with diagnostic comparisons supporting validation of the reconstruction behavior.",
    visual: "tpu",
    tone: "lime"
  },
  {
    number: "05",
    rank: 3,
    title: "32 × 32 Ternary Content Addressable Memory (TCAM)",
    category: "Full-Custom VLSI",
    period: "Mar 2026 to May 2026",
    summary:
      "A 32×32-bit ternary content-addressable memory with fully parallel search and hierarchical priority encoding.",
    impact: "900 ps search latency",
    bullets: [
      "Concepts: associative lookup, ternary matching, and selecting a result when multiple entries match.",
      "Engineering focus: understand how circuit organization and physical layout affect search speed and power.",
      "Validation: compare schematic and extracted behavior, including timing and matchline characteristics."
    ],
    tools: ["VLSI", "Custom Layout", "SPICE", "Timing Analysis"],
    filters: ["VLSI"],
    image: "/assets/projects/tcam-top-level.png",
    imageAlt: "Top-level schematic for the 32 by 32 ternary content-addressable memory",
    report: "/assets/reports/tcam-final-project.pdf",
    detail:
      "We designed a 32×32-bit ternary content-addressable memory, or TCAM, to explore a memory structure that searches by content rather than by address. Ternary matching supports both exact values and entries that do not need to match a particular bit, making it useful for rule-based lookup. The project spans the gap between a digital specification and a physical circuit: logical correctness alone is not enough when timing, power, and layout parasitics affect the result. The completed design reported 900 ps search latency and included parallel matching and priority selection, with schematic and extracted verification used to evaluate circuit behavior.",
    visual: "cpu",
    tone: "violet"
  },
  {
    number: "06",
    rank: 2,
    title: "Multi-Core RISC-V System",
    category: "Computer Architecture",
    period: "Nov 2025 to Dec 2025",
    summary:
      "Single-core and four-core RISC-V systems with private L1 instruction caches and a shared banked L2 data cache.",
    impact: "Up to 2.38× speedup",
    bullets: [
      "Concepts: parallel execution, memory hierarchy, interconnect communication, and synchronization overhead.",
      "Evaluation: use C microbenchmarks to compare throughput, latency, and scaling across workloads.",
      "Takeaway: assess useful application speedup alongside communication and shared-resource costs."
    ],
    tools: ["RISC-V", "SystemVerilog", "Caches", "C"],
    filters: ["Computer Architecture"],
    image: "/assets/projects/multicore-riscv-system.png",
    imageAlt: "Four-core RISC-V memory and cache network architecture",
    detail:
      "We assembled single-core and four-core RISC-V systems to examine what makes parallel hardware useful in practice. Multiple processors can divide a workload, but they still depend on a shared memory system and communication fabric. The project brings processor design, caching, and interconnect behavior together into a complete system, then evaluates how those pieces interact under real programs. Across five microbenchmarks, the multicore design achieved up to 2.38× speedup when parallel work dominated. That result was workload-dependent: thread setup and shared-cache contention limited scaling, illustrating why adding cores does not automatically deliver proportional performance gains.",
    visual: "sensor",
    tone: "orange"
  },
  {
    number: "07",
    rank: 4,
    title: "8×8 Mini-TPU",
    category: "AI Hardware / FPGA",
    period: "Research · 2025 to 2026",
    summary:
      "A scalable systolic-array accelerator and custom instruction interface for neural-network training and inference.",
    impact: "8×8 RTL compute array",
    bullets: [
      "Concepts: systolic computation, multiply–accumulate workloads, and reuse of neural-network data.",
      "Engineering focus: coordinate compute, activation processing, and movement between memory levels.",
      "System integration: connect the accelerator to software through a custom instruction interface."
    ],
    tools: ["SystemVerilog", "FPGA", "Python", "Custom ISA"],
    filters: ["FPGA", "Research"],
    detail:
      "This research project explores how a systolic array can accelerate the repeated arithmetic found in neural-network workloads. Instead of treating each operation as an isolated task, a systolic architecture moves data through a regular network of compute elements, allowing arithmetic and data reuse to overlap. The 8×8 RTL array connects that architecture to the practical problem of supplying weights and activations without leaving compute resources idle. The work includes buffering and a custom instruction interface for coordinating the accelerator. The 8×8 prototype brings compute and memory coordination together in a regular, scalable hardware structure for neural-network workloads.",
    visual: "tpu",
    tone: "blue"
  },
  {
    number: "08",
    rank: 6,
    title: "TinyRV2 Processor",
    category: "Computer Architecture",
    period: "Cornell ECE",
    summary:
      "A 32-bit, five-stage RISC-V processor with full bypassing, hazard detection, and stall control.",
    impact: "Five-stage pipelined datapath",
    bullets: [
      "Concepts: instruction pipelines, data dependencies, control hazards, and the meaning of cycles per instruction.",
      "Engineering focus: balance throughput improvements with control complexity and correct execution.",
      "Validation: exercise dependencies, stalls, and control-flow changes through targeted processor tests."
    ],
    tools: ["RISC-V", "SystemVerilog", "RTL", "Verification"],
    filters: ["Computer Architecture"],
    image: "/assets/projects/tinyrv2-pipeline.png",
    imageAlt: "Five-stage TinyRV2 processor pipeline datapath with bypass paths",
    detail:
      "We designed and evaluated a 32-bit, five-stage TinyRV2 processor to understand how pipelining improves instruction throughput. Dividing instruction execution into stages creates opportunities for overlap, but it also introduces dependencies and control decisions that must be handled correctly. Comparing a stalled baseline with a bypassing alternative made those tradeoffs measurable. The project connects instruction-set behavior, processor–memory interaction, and verification of overlapping execution. On a convolution benchmark, the bypassing design reduced cycles per instruction by roughly 20 percent with minimal added hardware. That is a workload-specific result, rather than a claim that every program improves by the same amount.",
    visual: "cpu",
    tone: "violet"
  },
  {
    number: "09",
    rank: 15,
    title: "Birdsong Synthesizer",
    category: "Embedded Audio / DSP",
    period: "Real-Time Systems",
    summary:
      "A real-time Northern Cardinal call synthesizer running on an RP2040 microcontroller.",
    impact: "Interrupt-driven audio synthesis",
    bullets: [
      "Concepts: digital sound synthesis, frequency variation, amplitude envelopes, and timed audio sequences.",
      "Engineering focus: keep audio timing deterministic while handling user interaction.",
      "Outcome: interactive Northern Cardinal call synthesis with keypad-controlled sequence playback and recording."
    ],
    tools: ["RP2040", "Embedded C", "DSP", "SPI"],
    filters: ["Embedded Systems / Microcontrollers"],
    image: "/assets/projects/birdsong-synthesizer.png",
    imageAlt: "Spectrogram of a Northern Cardinal call used for the birdsong synthesizer",
    detail:
      "We built a real-time synthesizer that recreates a Northern Cardinal call on an RP2040 microcontroller. Birdsong provides a useful audio-design problem because its recognizable character depends on changes in pitch, amplitude, and timing rather than a single steady tone. The project connects digital signal processing with embedded scheduling: generating a convincing sound also requires delivering samples consistently while accepting user input. The synthesizer supports playable and recordable sequences through a keypad, with audio sent to an external DAC. It demonstrates how limited embedded hardware can produce structured, expressive sound without relying on a prerecorded audio track.",
    visual: "audio",
    tone: "orange"
  },
  {
    number: "10",
    rank: 12,
    title: "Smart Basketball Hoop Scoring Tracker",
    category: "Embedded Sensing",
    period: "Hardware + Firmware",
    summary:
      "An infrared-sensor basketball scoring system built around an interrupt-driven finite-state machine.",
    impact: "Reliable event detection",
    bullets: [
      "Concepts: embedded sensing, event-driven control, and representing real-world interactions as system states.",
      "Engineering focus: account for noisy or repeated sensor events while keeping feedback responsive.",
      "User experience: communicate detected events through the display, indicator lights, and audio."
    ],
    tools: ["FRDM-KL46Z", "C", "Sensors", "FSM"],
    filters: ["Embedded Systems / Microcontrollers"],
    image: "/assets/projects/basketball-hardware.jpg",
    imageAlt: "FRDM-KL46Z basketball scoring tracker hardware and break-beam circuit",
    website: "https://pages.github.coecis.cornell.edu/ece3140-sp2025/kab472-mss464/",
    detail:
      "We built an embedded basketball scoring tracker that turns infrared sensor events into a useful, understandable score display. The challenge is distinguishing a genuine scoring event from incidental changes in the sensor signal, rather than simply counting every interruption. This makes the project an exercise in event-driven programming, state-based behavior, and reliable interaction with the physical world. The microcontroller coordinates sensing with visual and audio feedback so users can immediately understand the system state. The result is an event-driven scoring system with LCD, LED, and sound feedback, connecting reliable detection with a clear and immediate response for the player.",
    visual: "sensor",
    tone: "blue",
    href: "https://github.com/mdshad10/Smart-Basketball-Hoop-Embedded-Systems"
  },
  {
    number: "11",
    rank: 11,
    title: "Self-Balancing Robot",
    category: "Embedded Control / Robotics",
    period: "Fall 2025",
    summary:
      "A two-wheeled robot using real-time feedback control, wireless tuning, and gesture-based motion commands.",
    impact: "Stable balancing for 15+ minutes",
    bullets: [
      "Concepts: feedback stability, sensor fusion, and the interaction between sensing, computation, and actuation.",
      "Engineering focus: maintain predictable control timing while supporting wireless interaction.",
      "User experience: live parameter tuning through a Pico W web interface and wireless gesture commands."
    ],
    tools: ["RP2040", "PID Control", "IMU", "Wi-Fi"],
    filters: ["Embedded Systems / Microcontrollers"],
    image: "/assets/projects/self-balancing-robot.png",
    imageAlt: "CAD assembly of the two-wheeled self-balancing robot",
    website: "https://ece4760.github.io/Projects/Fall2025/sjb336_jg244_mss464/index.html",
    detail:
      "We built a two-wheeled robot that must continually correct its motion to remain upright. The project connects feedback control with the practical challenges of noisy sensors, motor response, and consistent execution timing. Balancing depends on estimating motion well enough to make useful corrections while avoiding unstable reactions to imperfect measurements. A wireless interface supports live tuning, and gesture-based commands extend the system from a balancing experiment into an interactive robot. The completed platform ran a 1.2 kHz control loop and demonstrated stable balancing for more than 15 minutes, providing a sustained operating result alongside the control-loop rate.",
    visual: "sensor",
    tone: "blue"
  },
  {
    number: "12",
    rank: 8,
    title: "Variable-Latency Integer Multiplier",
    category: "Computer Architecture / RTL",
    period: "Cornell ECE",
    summary:
      "A streaming shift-and-add multiplier optimized to skip zero runs and terminate as soon as computation completes.",
    impact: "Variable-latency early termination",
    bullets: [
      "Concepts: iterative arithmetic, input-dependent latency, and the tradeoff between regular timing and efficiency.",
      "System integration: coordinate computation with streaming requests, responses, and backpressure.",
      "Validation: use directed, randomized, and corner-case tests to check correctness across operand patterns."
    ],
    tools: ["Verilog", "FSM", "RTL", "Verification"],
    filters: ["Computer Architecture"],
    image: "/assets/projects/integer-multiplier.png",
    imageAlt: "Variable-latency iterative integer multiplier datapath",
    detail:
      "We compared fixed-latency and variable-latency integer multipliers to explore the relationship between workload characteristics and hardware efficiency. A fixed schedule is simple to reason about, but some inputs do not require the same amount of useful work as others. A variable-latency design can respond to that difference, at the cost of more involved coordination between computation and control. The project also considers how a unit with changing completion times fits into a streaming system. Our alternative supported early termination, avoiding unnecessary cycles on suitable operands. The result is input-dependent efficiency rather than a single speedup number that applies to every multiplication.",
    visual: "cpu",
    tone: "violet"
  },
  {
    number: "13",
    rank: 7,
    title: "Two-Way Blocking Cache",
    category: "Memory Systems",
    period: "Cornell ECE",
    summary:
      "A two-way set-associative, write-back cache with LRU replacement for the TinyRV2 processor.",
    impact: "Up to 70% lower access latency",
    bullets: [
      "Concepts: locality, associativity, replacement policy, and average memory access latency.",
      "Engineering focus: manage cached data correctly while balancing lookup flexibility and control complexity.",
      "Evaluation: compare miss behavior and access latency across patterns, not just a single best-case result."
    ],
    tools: ["SystemVerilog", "Caches", "LRU", "Memory"],
    filters: ["Computer Architecture"],
    image: "/assets/projects/blocking-cache.png",
    imageAlt: "Two-way set-associative blocking cache datapath",
    detail:
      "We compared direct-mapped and two-way set-associative caches to study how a memory hierarchy affects processor performance. A cache can make repeated accesses faster, but its organization determines which data can remain available together. The project examines locality, conflict misses, and the costs of moving data between the cache and memory. Benchmarking the alternatives made the benefit of associativity visible rather than assuming that a more flexible organization must always be better. One loop achieved up to 70% lower access latency, while simpler sequential workloads showed little change. The improvement therefore depends on the access pattern and opportunities for reuse.",
    visual: "tpu",
    tone: "lime"
  },
  {
    number: "14",
    rank: 13,
    title: "Digital Galton Board",
    category: "Embedded Visualization / DMA",
    period: "Fall 2025",
    summary:
      "A real-time RP2040 simulation visualizing the Gaussian distribution created by repeated Bernoulli trials.",
    impact: "30 FPS VGA simulation",
    bullets: [
      "Concepts: repeated Bernoulli trials, probability distributions, and the relationship between individual events and aggregate behavior.",
      "Engineering focus: share embedded resources across simulation, display updates, audio, and user input.",
      "User experience: explore the distribution through adjustable simulation parameters and immediate visual feedback."
    ],
    tools: ["RP2040", "VGA", "DMA", "SPI DAC"],
    filters: ["Embedded Systems / Microcontrollers"],
    image: "/assets/projects/galton-board.png",
    imageAlt: "Real-time VGA Digital Galton Board simulation and distribution histogram",
    detail:
      "We created an interactive digital Galton Board on the RP2040 to make a statistical idea visible in real time. Repeated left-or-right interactions produce a distribution across the board, and the accumulated histogram reveals how many small random events can form a recognizable overall pattern. The project combines simulation, graphics, sound, and physical controls on a resource-limited microcontroller. That combination makes responsiveness as important as the underlying statistical model. The system achieved a 30 FPS VGA simulation with a live histogram and collision audio, while exposing controls for ball count and bounciness so users could explore the behavior directly.",
    visual: "sensor",
    tone: "orange"
  },
  {
    number: "15",
    rank: 14,
    title: "PID-Controlled 1D Helicopter",
    category: "Embedded Feedback Control",
    period: "Fall 2025",
    summary:
      "A one-degree-of-freedom helicopter platform using deterministic PID control and IMU sensor fusion.",
    impact: "1 kHz closed-loop control",
    bullets: [
      "Concepts: closed-loop control, sensor fusion, and the balance between responsiveness and stable motion.",
      "Engineering focus: coordinate sensing, control updates, and motor actuation at a predictable rate.",
      "User experience: inspect motion through live visualization and explore controller behavior through adjustable gains."
    ],
    tools: ["RP2040", "PID", "IMU", "PWM"],
    filters: ["Embedded Systems / Microcontrollers"],
    detail:
      "We built a one-degree-of-freedom helicopter platform to study feedback control in a physical system. A motor-driven fan changes the angle of a constrained arm, while motion sensing provides feedback about how the platform responds. The project connects sensor quality, control behavior, and actuator response: a useful controller needs consistent timing as well as a meaningful estimate of the system state. Live visualization and adjustable gains make those relationships observable during experiments. The platform ran a 1 kHz closed-loop controller, with sensor fusion, serial tuning, and VGA feedback supporting investigation of tracking behavior and stability.",
    visual: "audio",
    tone: "blue"
  }
];

const projects = projectCatalog
  .sort((a, b) => a.rank - b.rank)
  .map((project, index) => ({
    ...project,
    number: String(index + 1).padStart(2, "0")
  }));

const projectFilters = ["All", "FPGA", "VLSI", "Research", "Computer Architecture", "Embedded Systems / Microcontrollers"];

const experience = [
  {
    group: "Industry",
    order: 1,
    type: "Industry",
    icon: Cpu,
    logos: [amdLogo],
    date: "May 2026 to Present",
    place: "Advanced Micro Devices (AMD)",
    role: "Systems Design Engineer Intern",
    location: "San Jose, CA",
    bullets: [
      "Developing and debugging bare-metal validation software for pre-silicon and post-silicon SoC testing on ARM-based platforms.",
      "Analyzing cache coherency, DMA transactions, memory subsystems, and peripheral interfaces while building automation for hardware bring-up."
    ]
  },
  {
    group: "Academic",
    order: 1,
    type: "Research",
    icon: CircuitBoard,
    logos: [cslLogo],
    date: "Aug 2025 to May 2026",
    place: "Zhang Research Group",
    role: "Research Assistant",
    location: "Cornell University",
    bullets: [
      "Architected a scalable 8×8 RTL systolic-array accelerator for neural-network training and inference.",
      "Designed ASIC-oriented datapaths and double-buffered weight loading across DRAM, BRAM, and on-chip buffers."
    ]
  },
  {
    group: "Academic",
    order: 2,
    type: "Teaching",
    icon: BookOpen,
    logos: [experienceCornellLogo],
    date: "Jan 2025 to May 2026",
    place: "Cornell Engineering",
    role: "Teaching Assistant",
    location: "Ithaca, New York",
    subroles: [
      {
        title: "ECE 3140 / CS 3420: Embedded Systems",
        date: "Jan 2026 to May 2026",
        leader: "Led by Professor Kirstin Petersen",
        bullets: [
          "Mentor students in low-level C programming, memory-mapped I/O, interrupts, timers, peripheral interfacing, and real-time scheduling."
        ]
      },
      {
        title: "ECE 2300: Digital Logic and Computer Organization",
        date: "Jan 2025 to Dec 2025",
        leader: "Led by Professors Zhiru Zhang and Christopher Batten",
        bullets: [
          "Guided discussions on digital logic, computer organization, and FPGA architecture while debugging and optimizing Verilog designs."
        ]
      }
    ]
  },
  {
    group: "Industry",
    order: 2,
    type: "Industry",
    icon: BriefcaseBusiness,
    logos: [charterLogo, spectrumLogo],
    date: "May 2025 to Aug 2025",
    place: "Charter Communications / Spectrum",
    role: "Electrical Engineering Intern",
    location: "New York, New York",
    bullets: [
      "Improved network monitoring and reliability workflows across more than 400 fiber sites.",
      "Developed an XGBoost-based fraud-detection concept and analyzed power telemetry."
    ]
  },
  {
    group: "Academic",
    order: 4,
    type: "Campus Employment",
    icon: BriefcaseBusiness,
    logos: [experienceCornellLogo],
    date: "Nov 2024 to May 2026",
    place: "Cornell University Athletics",
    role: "Event / Game-Day Staff",
    location: "Ithaca, NY",
    bullets: [
      "Support event operations by ushering, managing ticketing, and coordinating parking logistics.",
      "Help deliver efficient game-day operations and a positive attendee experience."
    ]
  },
  {
    group: "Academic",
    order: 3,
    type: "Project Team",
    icon: CircuitBoard,
    logos: [ewbCornellLogo],
    logoClass: "timeline-brand-ewb",
    date: "Jan 2025 to Aug 2025",
    place: "Engineers Without Borders Cornell University Project Team",
    role: "Hardware Engineer",
    location: "Ithaca, NY",
    bullets: [
      "Integrated wiring, assembled and tested PCBs, and configured motor controllers for drone and rover platforms.",
      "Improved reliable, precise operation for northern leaf blight detection systems."
    ]
  }
];

const skillCategories = [
  {
    label: "Hardware & Lab",
    items: [
      "Oscilloscopes",
      "Logic Analyzers",
      "Multimeters",
      "Signal & Function Generators",
      "PCB Prototyping"
    ]
  },
  {
    label: "Digital Design & FPGA",
    items: [
      "RTL Design",
      "Clocking",
      "BRAM",
      "Pipelining",
      "FSMs",
      "Timing Closure",
      "Synthesis"
    ]
  },
  {
    label: "EDA & CAD",
    items: [
      "Intel Quartus Prime",
      "Xilinx Vivado",
      "LTspice",
      "Static Timing Analysis",
      "Cyclone V FPGA",
      "AutoCAD",
      "Revit"
    ]
  },
  {
    label: "Programming & Scripting",
    items: [
      "C",
      "C++",
      "Python",
      "Verilog",
      "SystemVerilog",
      "VHDL",
      "MATLAB",
      "Vitis HLS",
      "Java"
    ]
  },
  {
    label: "Collaboration & Version Control",
    items: [
      "GitHub",
      "Confluence",
      "SharePoint",
      "MS Office Suite (Word, Excel, PowerPoint)",
      "Slack"
    ]
  }
];

const coursework = [
  "Computer Architecture",
  "Intro to Digital (VLSI) Design",
  "Digital Logic & Computer Organization",
  "Introduction to Circuits for Electrical & Computer Engineers",
  "Introduction to Microelectronics",
  "Embedded Systems",
  "Hardware Acceleration via FPGA",
  "Digital Systems Design Using Microcontrollers",
  "Data Science for Engineers",
  "Foundations of Robotics",
  "Probability and Inference",
  "Linear Algebra for Engineers",
  "Differential Equations for Engineers"
];

function ActionLink({ children, className = "", ...props }) {
  return <a className={className} {...props}>{children}</a>;
}

function Header() {
  const menuToggleRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") { setMenuOpen(false); menuToggleRef.current?.focus(); }
    };
    const handleResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    document.body.classList.add("mobile-menu-open");
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.body.classList.remove("mobile-menu-open");
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Md Shad home">Md Shad</a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
        </nav>
        <button
          type="button"
          className="menu-toggle"
          ref={menuToggleRef}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          {menuOpen ? <X key="close" size={22} aria-hidden="true" /> : <Menu key="open" size={22} aria-hidden="true" />}
        </button>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <span>Navigate</span>
            {navLinks.map((link, index) => (
              <a href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>
                <small>{String(index + 1).padStart(2, "0")}</small>
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

function TypedHeroName({ ready }) {
  const name = "Md Shad";
  const reduceMotion = useReducedMotion();
  const [visibleName, setVisibleName] = useState(reduceMotion ? name : "");
  const [typingPhase, setTypingPhase] = useState(reduceMotion ? "complete" : "hidden");

  useEffect(() => {
    if (reduceMotion) {
      setVisibleName(name);
      setTypingPhase("complete");
      return undefined;
    }

    if (!ready) return undefined;

    setVisibleName("");
    setTypingPhase("waiting");
    let characterIndex = 0;
    let typingTimer;
    const typingDelays = [145, 185, 130, 200, 155, 175, 140];
    const startTimer = window.setTimeout(() => {
      setTypingPhase("typing");
      const typeNextCharacter = () => {
        characterIndex += 1;
        setVisibleName(name.slice(0, characterIndex));
        if (characterIndex < name.length) {
          typingTimer = window.setTimeout(
            typeNextCharacter,
            typingDelays[(characterIndex - 1) % typingDelays.length]
          );
        } else {
          setTypingPhase("complete");
        }
      };
      typeNextCharacter();
    }, 1300);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(typingTimer);
    };
  }, [ready, reduceMotion]);

  return (
    <span className="hero-typed-slot" aria-hidden="true">
      <span className="hero-typed-reserve">{name}</span>
      <span className="hero-typed-live">
        <span className="hero-name-text">
          {visibleName.split("").map((character, index) => (
            <span className="hero-typed-character" key={`${character}-${index}`}>
              {character === " " ? "\u00a0" : character}
            </span>
          ))}
        </span>
        <span
          className={`hero-typing-cursor is-${typingPhase}`}
          onAnimationEnd={() => {
            if (typingPhase === "complete") setTypingPhase("settled");
          }}
        />
      </span>
    </span>
  );
}

function Hero() {
  const [activeMedia, setActiveMedia] = useState(0);
  const [heroMediaLoaded, setHeroMediaLoaded] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const currentMedia = heroMedia[activeMedia];

  useEffect(() => {
    if (!heroMediaLoaded || heroReady) return undefined;
    const revealTimer = window.setTimeout(() => setHeroReady(true), 450);
    return () => window.clearTimeout(revealTimer);
  }, [heroMediaLoaded, heroReady]);

  useEffect(() => {
    if (currentMedia.type !== "image") return undefined;
    const timer = window.setTimeout(
      () => setActiveMedia((activeMedia + 1) % heroMedia.length),
      7200
    );
    return () => window.clearTimeout(timer);
  }, [activeMedia, currentMedia.type]);

  useEffect(() => {
    const nextMedia = heroMedia[(activeMedia + 1) % heroMedia.length];

    if (nextMedia.type === "image") {
      const image = new Image();
      image.src = nextMedia.src;
      return undefined;
    }

    const video = document.createElement("video");
    video.preload = "metadata";
    video.muted = true;
    video.playsInline = true;
    video.src = nextMedia.src;
    video.load();

    return () => {
      video.removeAttribute("src");
      video.load();
    };
  }, [activeMedia]);

  const advanceMedia = () => {
    setActiveMedia((index) => (index + 1) % heroMedia.length);
  };

  return (
    <section className="hero" id="top">
      <AnimatePresence mode="sync" initial={false}>
        {currentMedia.type === "video" ? (
          <motion.video
            className={`hero-background hero-media-${currentMedia.format}`}
            key={currentMedia.src}
            src={currentMedia.src}
            autoPlay
            muted
            playsInline
            preload="metadata"
            onLoadedData={() => setHeroMediaLoaded(true)}
            onEnded={advanceMedia}
            onError={advanceMedia}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 0.88, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.8, ease: [0.45, 0, 0.2, 1] }}
          />
        ) : (
          <motion.img
            className={`hero-background hero-media-${currentMedia.format}`}
            key={currentMedia.src}
            src={currentMedia.src}
            alt={currentMedia.alt}
            onLoad={() => setHeroMediaLoaded(true)}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 0.88, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.8, ease: [0.45, 0, 0.2, 1] }}
          />
        )}
      </AnimatePresence>
      <div className="hero-image-overlay" aria-hidden="true" />

      <div className={`hero-martin-content${heroReady ? " is-visible" : ""}`}>
        <p className="hero-hello">Hey there, I’m</p>

        <h1 aria-label="Md Shad">
          <span className="hero-name-line">
            <TypedHeroName ready={heroReady} />
          </span>
        </h1>

        <div className="hero-martin-meta">
          <div>
            <span>Based in New York, USA</span>
          </div>
          <div className="hero-role">
            <span>Electrical &amp;</span>
            <span>Computer Engineer</span>
          </div>
        </div>

        <div className="hero-media-controls">
          <span>{currentMedia.label}</span>
          <div>
            {heroMedia.map((media, index) => (
              <button
                type="button"
                className={activeMedia === index ? "active" : ""}
                onClick={() => setActiveMedia(index)}
                aria-label={`Show ${media.label}`}
                aria-pressed={activeMedia === index}
                key={media.label}
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Intro() {
  const education = [
    {
      school: "Cornell University",
      credential: "B.S. in Electrical & Computer Engineering",
      detail: "Expected May 2027",
      location: "Ithaca, New York",
      logo: cornellSeal
    },
    {
      school: "Stuyvesant High School",
      credential: "High School Diploma",
      detail: null,
      location: "New York, New York",
      logo: stuyvesantLogo
    }
  ];

  return (
    <section className="intro section-shell" id="about">
      <div className="about-layout">
        <figure className="about-photo">
          <img src={profileImage} alt="Portrait of Md Shad" />
        </figure>

        <div className="about-content">
          <div className="section-heading">
            <h2>About <em>Me</em></h2>
          </div>

          <div className="about-education">
            <div className="about-education-heading">
              <h3>Education</h3>
            </div>
            <div className="about-education-list">
              {education.map((item) => (
                <article className="about-education-card" key={item.school}>
                  <img className="education-logo" src={item.logo} alt={`${item.school} logo`} />
                  <div>
                    <h4>{item.school}</h4>
                    <p>{item.credential}</p>
                  </div>
                  <div className="about-education-meta">
                    {item.detail && <span>{item.detail}</span>}
                    <span>{item.location}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectGraphic({ type }) {
  if (type === "tpu") {
    return (
      <div className="tpu-graphic">
        <div className="chip-label">STREAM / 50 MHZ</div>
        <div className="chip-grid">
          {Array.from({ length: 16 }).map((_, index) => <i key={index} />)}
        </div>
        <span className="signal-line signal-a" /><span className="signal-line signal-b" />
      </div>
    );
  }
  if (type === "cpu") {
    return (
      <div className="pipeline-graphic">
        <span>INSTRUCTION FLOW</span>
        <div>{["IF", "ID", "EX", "MEM", "WB"].map((stage, index) => <i key={stage} style={{ "--stage": index }}>{stage}</i>)}</div>
        <svg viewBox="0 0 500 120" aria-hidden="true"><path d="M12 84 C80 22 132 96 194 48 S312 16 372 66 S438 92 490 30" /></svg>
      </div>
    );
  }
  if (type === "audio") {
    return (
      <div className="audio-graphic">

        <div className="wave-bars">
          {Array.from({ length: 28 }).map((_, index) => <i key={index} style={{ "--bar": index }} />)}
        </div>
        <span>REAL-TIME SYNTHESIS / 44.1 KHZ</span>
      </div>
    );
  }
  return (
    <div className="sensor-graphic">
      <div className="sensor-ring"><span /></div>
      <i className="sensor-beam sensor-beam-a" /><i className="sensor-beam sensor-beam-b" />
      <div className="sensor-label">EVENT DETECTED</div>
    </div>
  );
}

function ProjectCard({ project }) {
  const dialogRef = useRef(null);
  const learnMoreRef = useRef(null);
  const detailId = useId();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const projectLink = project.website || project.report || project.href;

  function openDetails() {
    dialogRef.current?.showModal();
    setDetailsOpen(true);
  }

  function closeDetails() {
    dialogRef.current?.close();
  }

  return (
    <article className={`project-card project-card-${project.tone}`}>
      <div className="project-card-face project-card-front">
        <div className={`project-graphic${project.image ? " project-graphic-image" : ""}`}>
          {project.image ? <img className="project-thumbnail" src={project.image} alt={project.imageAlt} loading="lazy" /> : <ProjectGraphic type={project.visual} />}
        </div>
        <div className="project-case-label">{project.category}</div>
        <div className="project-card-copy">
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
        </div>
        <div className="project-result"><span>Key result</span><strong>{project.impact}</strong></div>
        <div className="project-card-bottom">
          <button
            type="button"
            className="project-learn-more"
            ref={learnMoreRef}
            aria-expanded={detailsOpen}
            aria-controls={detailId}
            aria-haspopup="dialog"
            onClick={openDetails}
          >
            Learn more <span className="project-open-icon"><Plus size={20} aria-hidden="true" /></span>
          </button>
        </div>
      </div>
      <dialog
        className="project-details-dialog"
        id={detailId}
        ref={dialogRef}
        aria-labelledby={`${detailId}-title`}
        onClose={() => { setDetailsOpen(false); learnMoreRef.current?.focus({ preventScroll: true }); }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeDetails();
        }}
      >
        <button type="button" className="project-flip-back" onClick={closeDetails} aria-label={`Close ${project.title} details`} autoFocus><X size={20} aria-hidden="true" /></button>
        <div className="project-card-back-copy">
          <p className="project-detail-category">{project.category}</p>
          <h3 id={`${detailId}-title`}>{project.title}</h3>
          <p>{project.detail || project.summary}</p>
          {project.image && <img className="project-detail-image" src={project.image} alt={project.imageAlt} loading="lazy" />}
          <p className="project-detail-result">{project.impact}</p>
          <ul className="project-detail-bullets">{project.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
          <p>{project.tools.join(" · ")}</p>
          {projectLink && <a className="project-detail-link" href={projectLink} target="_blank" rel="noreferrer">{project.report ? "Read report (PDF)" : "Visit project"} <ArrowUpRight size={18} aria-hidden="true" /></a>}
        </div>
      </dialog>
    </article>
  );
}

function Projects() {
  const reduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleProjects = activeFilter === "All"
    ? projects
    : projects.filter((project) => project.filters.includes(activeFilter));

  return (
    <section className="projects" id="projects">
      <div className="section-shell">
        <div className="module-heading">
          <h2>My <em>Projects</em></h2>
          <div className="filter-pills" aria-label="Filter projects">
            {projectFilters.map((filter) => (
              <button
                type="button"
                className={activeFilter === filter ? "active" : ""}
                aria-pressed={activeFilter === filter}
                onClick={(event) => {
                  setActiveFilter(filter);
                  if (window.matchMedia("(max-width: 620px)").matches) {
                    event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduceMotion ? "instant" : "smooth" });
                  }
                }}
                key={filter}
              >
                {activeFilter === filter && <motion.span
                  className="filter-selection"
                  layoutId="project-filter-selection"
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
                  aria-hidden="true"
                />}
                <span className="filter-label">{filter}</span>
              </button>
            ))}
          </div>
        </div>
        <motion.div className="project-grid" key={activeFilter} role="region" aria-live="polite" aria-label={`${activeFilter} projects`}
          initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18 }}
        >
          {visibleProjects.map((project) => (
            <div className="project-shuffle-item" key={project.title}>
              <ProjectCard project={project} />
            </div>
          ))}
        </motion.div>
        <div className="github-row">
          <p>See source code and additional coursework on GitHub.</p>
          <ActionLink className="round-link round-link-light" href="https://github.com/mdshad10" target="_blank" rel="noreferrer">
            Explore GitHub <Github size={18} />
          </ActionLink>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const experienceGroups = ["Industry", "Academic"];

  return (
    <section className="experience section-shell" id="experience">
      <div className="module-heading">
        <h2>Professional <em>Experience</em></h2>
      </div>
      <div className="experience-groups">
        {experienceGroups.map((group) => (
          <section className="experience-group" key={group}>
            <h3 className="experience-group-title">{group}</h3>
            <div className="experience-timeline">
              {experience
                .filter((item) => item.group === group)
                .sort((a, b) => a.order - b.order)
                .map((item) => {
                const Icon = item.icon;
                return (
                  <article className="timeline-item" key={`${item.place}-${item.role}`}>
                    <span className="timeline-dot" />
                    <div className="timeline-meta"><span>{item.date}</span><span>{item.location}</span></div>
                    <div className="timeline-card">
                      <div className={`timeline-brand ${item.logoClass || ""}`}>
                        {item.logos?.map((logo, logoIndex) => (
                          <img src={logo} alt="" aria-hidden="true" key={`${item.place}-${logoIndex}`} />
                        )) || <div className="timeline-icon"><Icon size={22} /></div>}
                      </div>
                      <div>
                        <p className="timeline-type">{item.type}</p>
                        <h3>{item.role}</h3>
                        <h4 className="timeline-company">{item.place}</h4>
                        {item.subroles ? (
                          <div className="timeline-subroles">
                            {item.subroles.map((subrole) => (
                              <section className="timeline-subrole" key={subrole.title}>
                                <h5>{subrole.title}</h5>
                                <span>{subrole.date}</span>
                                <p className="timeline-leader">{subrole.leader}</p>
                                <ul>{subrole.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                              </section>
                            ))}
                          </div>
                        ) : (
                          <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-shell skills-inner">
        <div className="module-heading">
          <h2>Technical <em>Skills</em></h2>
        </div>

        <div className="skill-groups">
          {skillCategories.map((category) => (
            <article className="skill-group" key={category.label}>
              <div className="skill-group-heading">
                <h3>{category.label}</h3>
              </div>
              <div className="skill-list">
                {category.items.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Coursework() {
  return (
    <section className="coursework" id="coursework">
      <div className="section-shell">
        <div className="module-heading">
          <h2>Relevant <em>Coursework</em></h2>
        </div>

        <div className="coursework-grid">
          {coursework.map((course) => (
            <motion.article
              className="coursework-card"
              key={course}
            >
              <h3>{course}</h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const contactCards = [
    { label: "Email", value: "mss464@cornell.edu", href: "mailto:mss464@cornell.edu" },
    { label: "GitHub", value: "github.com/mdshad10", href: "https://github.com/mdshad10" },
    { label: "LinkedIn", value: "linkedin.com/in/mdshad4", href: "https://linkedin.com/in/mdshad4" }
  ];

  return (
    <section className="contact section-shell" id="contact">
      <div className="module-heading">
        <h2>Get In <em>Touch</em></h2>
      </div>

      <div className="contact-layout">
        <div className="contact-card-list">
          {contactCards.map((card) => {
            const content = (
              <article className="contact-info-card">
                <p>{card.label}</p>
                <strong>{card.value}</strong>
              </article>
            );
            return card.href ? <a href={card.href} target={card.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" key={card.label}>{content}</a> : <div key={card.label}>{content}</div>;
          })}
        </div>

        <div className="contact-message">
          <h3>Discuss a hardware opportunity</h3>
          <p>Email me about FPGA design, embedded systems, or computer architecture roles.</p>
          <ActionLink className="contact-button" href="mailto:mss464@cornell.edu" aria-label="Email Md Shad">
            <span>Send me an email</span><ArrowUpRight size={20} />
          </ActionLink>
        </div>
      </div>
      <footer>
        <div><strong>Md Shad</strong><span>Electrical & Computer Engineer</span></div>
        <div><span>New York, NY</span><a href="https://github.com/mdshad10" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a></div>
        <a href="#top">Back to top <ArrowUpRight size={14} /></a>
      </footer>
    </section>
  );
}

function App() {
  return (
    <div>
      <a className="skip-link" href="#about">Skip to main content</a>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Experience />
        <Projects />
        <Skills />
        <Coursework />
        <Contact />
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);
