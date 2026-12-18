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
  Download,
  Github,
  Menu,
  Plus,
  X,
  ZoomIn,
  ZoomOut,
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
  { label: "Resume", href: "#resume" },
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
    overview:
      "We built an interactive simulation of the Lorenz system. Change the starting point slightly and watch two initially similar paths diverge as the FPGA calculates the motion.",
    bullets: [
      "Displayed three views of the same trajectory on a VGA monitor.",
      "Added live controls for starting conditions, model parameters, and playback speed.",
      "Checked the hardware against a software reference using ModelSim and SignalTap."
    ],
    moreDetails: [
      "Each point on the plot depends on the previous one. In a chaotic system, even a small rounding difference can grow over time. That made numerical precision a central design decision.",
      "We used fixed-point arithmetic to fit the calculations on the FPGA. The onboard processor handled the controls, so we could explore how each parameter changed the shape of the attractor."
    ],
    tools: ["Verilog", "Cyclone V", "HPS", "VGA"],
    filters: ["FPGA"],
    image: "/assets/projects/hardware-ode-solver.jpg",
    imageAlt: "Lorenz attractors rendered by the hardware ODE solver",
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
    overview:
      "We built an FPGA renderer that lets you pan and zoom through the Mandelbrot set. Several parts of the image take shape at once as the hardware calculates pixels in parallel.",
    bullets: [
      "Rendered a 640×480 image directly to a VGA display.",
      "Used on-chip memory to hold pixel colors for display.",
      "Added processor controls for navigation and frame timing."
    ],
    moreDetails: [
      "Pixels near the boundary of the set can take much longer to calculate than pixels farther away. That makes the workload uneven, even when each parallel unit gets the same number of pixels.",
      "We measured a 20 ms frame in the tested view. Zooming also revealed a precision limit. As the view narrows, neighboring pixels represent increasingly similar coordinates that fixed-point hardware must distinguish."
    ],
    tools: ["Verilog", "Fixed-Point", "M10K", "VGA"],
    filters: ["FPGA"],
    image: "/assets/projects/mandelbrot-visualizer.jpg",
    imageAlt: "Mandelbrot set rendered on the FPGA-driven VGA display",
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
    overview:
      "We built a digital drum that generates sound by simulating a vibrating membrane. Each strike sends waves across a grid of connected points, and their motion determines what you hear.",
    bullets: [
      "Modeled how tension affects pitch and damping affects decay.",
      "Updated the membrane in parallel on a DE1-SoC FPGA.",
      "Played the synthesized sound through the board’s audio output."
    ],
    moreDetails: [
      "A finer grid captures more detail in the shape of a wave. It also gives the hardware more work to finish in the roughly 21 microseconds between audio samples.",
      "We used ModelSim to inspect the motion of individual points before testing the full grid on the board. Listening to the output let us connect changes in the simulated motion to changes in pitch as a strike faded."
    ],
    tools: ["Verilog", "FPGA Audio", "DSP Blocks", "M10K"],
    filters: ["FPGA"],
    image: "/assets/projects/multiprocessor-drum-synthesis.jpg",
    imageAlt: "Labeled DE1-SoC controls for the multiprocessor drum synthesizer",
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
    overview:
      "We built an FPGA engine that reconstructs the shape of a light wave from Shack–Hartmann sensor measurements. In adaptive optics, the sooner that shape is known, the sooner a system can correct a distortion.",
    bullets: [
      "Processed a continuous stream of measurements at a 50 MHz clock rate.",
      "Used parallel fixed-point calculations to reconstruct the wavefront.",
      "Compared FPGA results with reference plots from HCIPy."
    ],
    moreDetails: [
      "A Shack–Hartmann sensor splits incoming light into an array of spots. Their shifts reveal local changes in the wavefront’s slope. Reconstruction brings those measurements together into a picture of the distortion across the sensor.",
      "A fast stream of results can still lag behind the incoming light. We measured the delay through the reconstruction engine and checked the resulting wavefront against the software model."
    ],
    tools: ["SystemVerilog", "Cyclone V", "DMA", "Fixed-Point DSP"],
    filters: ["FPGA"],
    image: "/assets/projects/shack-hartmann-diagnostics.png",
    imageAlt: "HCIPy and FPGA wavefront reconstruction diagnostic plots",
    website: "https://people.ece.cornell.edu/land/courses/ece5760/FinalProjects/s2026/sjb336_mss464_mjg397/sjb336_mss464_mjg397/sjb336_mss464_mjg397/index.html",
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
    overview:
      "We designed a memory that finds matching entries from a search pattern. Each stored bit can represent a zero, a one, or a wildcard, so a single entry can match several patterns.",
    bullets: [
      "Compared 32 stored words in parallel, each 32 bits wide.",
      "Selected a priority result when several entries matched.",
      "Measured a 300 ps write latency in circuit simulation."
    ],
    moreDetails: [
      "A wildcard lets a rule ignore part of a search word. For example, a network routing rule can match the beginning of an address while accepting any value in the remaining bits.",
      "We compared the schematic with a simulation that included resistance and capacitance from the physical layout. That showed how wiring affected the time needed to distinguish a match from a mismatch."
    ],
    tools: ["VLSI", "Custom Layout", "SPICE", "Timing Analysis"],
    filters: ["VLSI"],
    image: "/assets/projects/tcam-top-level.png",
    imageAlt: "Top-level schematic for the 32 by 32 ternary content-addressable memory",
    report: "/assets/reports/tcam-final-project.pdf",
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
    overview:
      "We built single-core and four-core RISC-V systems to measure when splitting a program across processors pays off. We ran the same set of small programs on both systems to compare execution time.",
    bullets: [
      "Gave each core its own instruction cache.",
      "Connected the cores to a shared data cache divided into banks.",
      "Compared five C microbenchmarks with different amounts of parallel work."
    ],
    moreDetails: [
      "The strongest speedup came when the cores could spend most of their time working independently. On shorter tasks, starting and coordinating threads took a larger share of the total runtime.",
      "The memory system also affected scaling. Cores could access different cache banks at once, but requests competing for the same bank introduced delays even when the computation itself was easy to divide."
    ],
    tools: ["RISC-V", "SystemVerilog", "Caches", "C"],
    filters: ["Computer Architecture"],
    image: "/assets/projects/multicore-riscv-system.png",
    imageAlt: "Four-core RISC-V memory and cache network architecture",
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
    overview:
      "This research explores how to keep a small neural-network accelerator busy. A grid of processing elements passes data between neighbors, reusing weights and activations across the repeated calculations in matrix multiplication.",
    bullets: [
      "Built the array in SystemVerilog with local storage for data reuse.",
      "Designed a custom instruction interface for tensor operations.",
      "Explored AXI interfaces and direct memory access for data transfers."
    ],
    moreDetails: [
      "A processing element can multiply and accumulate values only as fast as it receives them. Reusing data inside the array reduces the number of trips to external memory and gives neighboring elements a steady supply of work.",
      "The software side connects tensor operations to the accelerator through a compiler, runtime, and device interface. Keeping board-specific interfaces separate makes it easier to reuse the compute core across platforms."
    ],
    tools: ["SystemVerilog", "FPGA", "Python", "Custom ISA"],
    filters: ["FPGA", "Research"],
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
    overview:
      "We built two versions of a 32-bit RISC-V processor to measure how often instructions wait for earlier results. One version stalls on dependencies, while the other can forward results between pipeline stages.",
    bullets: [
      "Tested dependent instructions, branches, and memory accesses.",
      "Compared both designs using cycles per instruction.",
      "Reduced cycles per instruction by about 20% on a convolution benchmark."
    ],
    moreDetails: [
      "A pipeline lets several instructions run at different stages at the same time. When one instruction needs a value that another is still producing, the processor has to decide whether it can safely continue.",
      "Forwarding made a measurable difference in the convolution benchmark because nearby instructions often used one another’s results. The extra control logic also had to handle cases where the value was still unavailable."
    ],
    tools: ["RISC-V", "SystemVerilog", "RTL", "Verification"],
    filters: ["Computer Architecture"],
    image: "/assets/projects/tinyrv2-pipeline.png",
    imageAlt: "Five-stage TinyRV2 processor pipeline datapath with bypass paths",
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
    overview:
      "We recreated a Northern Cardinal’s call on an RP2040 microcontroller. A keypad lets you play individual sounds, record a sequence, and hear the synthesizer play it back.",
    bullets: [
      "Studied pitch changes and timing in a spectrogram of the call.",
      "Shaped the volume of each sound to avoid audible clicks.",
      "Kept the keypad responsive during audio playback."
    ],
    moreDetails: [
      "The shape of a pitch sweep helps distinguish a birdcall from a series of beeps. We traced those curves in the spectrogram and used them to model how the frequency changes during each part of the call.",
      "The microcontroller also had to deliver samples to an external audio converter at regular intervals. We used an oscilloscope to check the output timing while testing the interactive controls."
    ],
    tools: ["RP2040", "Embedded C", "DSP", "SPI"],
    filters: ["Embedded Systems / Microcontrollers"],
    image: "/assets/projects/birdsong-synthesizer.png",
    imageAlt: "Spectrogram of a Northern Cardinal call used for the birdsong synthesizer",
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
    overview:
      "We built a basketball hoop that keeps score during timed shooting rounds. An infrared beam detects the ball, and the player gets immediate feedback through the display, lights, and buzzer.",
    bullets: [
      "Added a three-second countdown before play starts.",
      "Supported adjustable round lengths with a 30-second default.",
      "Displayed the score and remaining time together on an LCD."
    ],
    moreDetails: [
      "A ball can interrupt the beam across several sensor readings. The challenge was to count that passage as one basket while staying ready for the next shot.",
      "We tested the sensor, buttons, display, and sound individually before running full games. A separate state for each phase of play helped keep the timer, scoring, and feedback in sync from countdown to final score."
    ],
    tools: ["FRDM-KL46Z", "C", "Sensors", "FSM"],
    filters: ["Embedded Systems / Microcontrollers"],
    image: "/assets/projects/basketball-hardware.jpg",
    imageAlt: "FRDM-KL46Z basketball scoring tracker hardware and break-beam circuit",
    website: "https://pages.github.coecis.cornell.edu/ece3140-sp2025/kab472-mss464/",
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
    overview:
      "We built a two-wheeled robot that moves its wheels to stay upright. It can respond to wireless gestures while its balance controller keeps correcting for changes in tilt.",
    bullets: [
      "Combined accelerometer and gyroscope readings to estimate tilt.",
      "Ran the balance controller at 1.2 kHz.",
      "Built a Pico W web interface for live tuning."
    ],
    moreDetails: [
      "The gyroscope tracks rapid rotation well, but small measurement errors can accumulate over time. The accelerometer provides a reference for upright, though wheel motion can disturb that reading. Combining the two gives the controller a steadier estimate.",
      "The wireless interface let us watch how the robot responded to tuning changes during a run. We could see the difference between a quick recovery and repeated rocking around the balance point."
    ],
    tools: ["RP2040", "PID Control", "IMU", "Wi-Fi"],
    filters: ["Embedded Systems / Microcontrollers"],
    image: "/assets/projects/self-balancing-robot.png",
    imageAlt: "CAD assembly of the two-wheeled self-balancing robot",
    website: "https://ece4760.github.io/Projects/Fall2025/sjb336_jg244_mss464/index.html",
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
    overview:
      "We compared two hardware multipliers that produce the same integer product on different schedules. One always takes a fixed number of cycles, while the other adapts to the values it receives.",
    bullets: [
      "Compared cycle counts across different input patterns.",
      "Checked products with targeted, random, and edge-case inputs.",
      "Tested how the multiplier handled delays in the surrounding system."
    ],
    moreDetails: [
      "Some pairs of numbers require fewer useful arithmetic steps than others. The potential savings depend on which values a program multiplies most often, so the distribution of inputs matters when comparing the designs.",
      "Variable timing also changes how the multiplier interacts with other hardware. A result may be ready before the next component can accept it. We checked that products stayed correct through those pauses."
    ],
    tools: ["Verilog", "FSM", "RTL", "Verification"],
    filters: ["Computer Architecture"],
    image: "/assets/projects/integer-multiplier.png",
    imageAlt: "Variable-latency iterative integer multiplier datapath",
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
    overview:
      "We compared two cache designs for the TinyRV2 processor to see how memory access patterns affect speed. The two-way cache gives frequently reused data more places to stay close to the processor.",
    bullets: [
      "Compared a direct-mapped cache with a two-way write-back cache.",
      "Measured cache misses and average access time across several patterns.",
      "Saw the largest improvement on one loop, with little change for sequential reads."
    ],
    moreDetails: [
      "Two frequently used addresses can compete for the same slot in a direct-mapped cache. Alternating between them can evict useful data on every access. A two-way cache can keep both blocks available together.",
      "That difference matters especially in a blocking cache, where a miss holds up later requests. A loop that repeatedly revisits the same data has more to gain than a single pass through an array."
    ],
    tools: ["SystemVerilog", "Caches", "LRU", "Memory"],
    filters: ["Computer Architecture"],
    image: "/assets/projects/blocking-cache.png",
    imageAlt: "Two-way set-associative blocking cache datapath",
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
    overview:
      "We simulated a Galton board on an RP2040. As balls bounce through rows of pegs, a live histogram shows how many individual paths add up to a bell-shaped distribution.",
    bullets: [
      "Added controls for ball count and bounciness.",
      "Played collision sounds while the simulation ran.",
      "Simulated up to 6,969 balls in single-color mode with the processor overclocked to 250 MHz."
    ],
    moreDetails: [
      "There are many ways for a ball to finish near the middle of the board and relatively few ways to reach an edge. Watching the bins fill makes it easy to see why the center grows faster.",
      "The microcontroller shared its time between collision calculations, VGA output, sound, and controls. We compared how much work it could handle per frame as the number of moving balls increased."
    ],
    tools: ["RP2040", "VGA", "DMA", "SPI DAC"],
    filters: ["Embedded Systems / Microcontrollers"],
    image: "/assets/projects/galton-board.png",
    imageAlt: "Real-time VGA Digital Galton Board simulation and distribution histogram",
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
    overview:
      "We built a fan-driven arm that tracks a target angle. The controller adjusts thrust as the arm moves, and a live display shows how quickly it reaches and holds each new position.",
    bullets: [
      "Combined motion sensor readings to estimate the arm’s angle.",
      "Added live controller tuning and a VGA display.",
      "Measured settling times of 1.03 to 1.25 seconds for angle changes after startup."
    ],
    moreDetails: [
      "The arm keeps moving for a short time after the motor changes speed. A strong correction can bring it close to the target quickly but also carry it past the desired angle. We watched that tradeoff on the live display.",
      "In a 20-second test, the arm first settled in 1.72 seconds. We logged the next three angle changes separately to compare tracking performance once the system was running."
    ],
    tools: ["RP2040", "PID", "IMU", "PWM"],
    filters: ["Embedded Systems / Microcontrollers"],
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
      "Fixed-Point DSP",
      "AXI Interfaces",
      "Synthesis"
    ]
  },
  {
    label: "EDA & CAD",
    items: [
      "Intel Quartus Prime",
      "Xilinx Vivado",
      "LTspice",
      "ModelSim",
      "SignalTap",
      "Cadence",
      "Parasitic Extraction",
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
  const moreDetailsRef = useRef(null);
  const dialogRef = useRef(null);
  const learnMoreRef = useRef(null);
  const detailId = useId();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const projectLink = project.website || project.report || project.href;

  function openDetails() {
    dialogRef.current?.showModal();
    if (dialogRef.current) dialogRef.current.scrollTop = 0;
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
        onClose={() => {
          setDetailsOpen(false);
          if (moreDetailsRef.current) moreDetailsRef.current.open = false;
          learnMoreRef.current?.focus({ preventScroll: true });
        }}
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
          <p>{project.overview}</p>
          <ul className="project-detail-bullets">{project.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
          <p className="project-detail-result">{project.impact}</p>
          <details className="project-more-details" ref={moreDetailsRef}>
            <summary>More details</summary>
            <div className="project-extra-copy">
              {project.moreDetails.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              {project.image && <img className="project-detail-image" src={project.image} alt={project.imageAlt} loading="lazy" />}
              <p>{project.tools.join(" · ")}</p>
              {projectLink && <a className="project-detail-link" href={projectLink} target="_blank" rel="noreferrer">{project.report ? "Read report (PDF)" : "Visit project"} <ArrowUpRight size={18} aria-hidden="true" /></a>}
            </div>
          </details>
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

function ResumeLinks() {
  const pdf = "/assets/resume/Md_Shad_Resume.pdf";

  return (
    <div className="resume-actions">
      <a href={pdf} target="_blank" rel="noopener noreferrer" aria-label="Open PDF of resume in a new tab">
        Open PDF <ArrowUpRight size={18} aria-hidden="true" />
      </a>
      <a href={pdf} download aria-label="Download resume PDF">
        Download <Download size={18} aria-hidden="true" />
      </a>
    </div>
  );
}

function Resume() {
  const dialogRef = useRef(null);
  const thumbnailRef = useRef(null);
  const pageRef = useRef(null);
  const [zoomed, setZoomed] = useState(false);

  return (
    <section id="resume" className="resume" aria-labelledby="resume-heading">
      <div className="section-shell">
        <div className="module-heading">
          <h2 id="resume-heading">Resume</h2>
        </div>
        <button
          type="button"
          ref={thumbnailRef}
          className="resume-thumbnail"
          aria-haspopup="dialog"
          aria-label="Enlarge resume preview"
          onClick={() => {
            dialogRef.current.showModal();
            pageRef.current.scrollTo(0, 0);
          }}
        >
          <img src="/assets/resume/thumbnail.png" width="612" height="792" alt="" loading="lazy" />
          <span><ZoomIn size={22} aria-hidden="true" /></span>
        </button>
        <ResumeLinks />
      </div>
      <dialog
        ref={dialogRef}
        className="resume-preview"
        aria-label="Resume preview"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => {
          setZoomed(false);
          thumbnailRef.current.focus({ preventScroll: true });
        }}
      >
        <div className="resume-toolbar">
          <ResumeLinks />
          <button
            type="button"
            aria-label={zoomed ? "Fit resume to width" : "Zoom in"}
            onClick={() => setZoomed(!zoomed)}
          >
            {zoomed ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}
          </button>
          <button type="button" autoFocus aria-label="Close resume preview" onClick={() => dialogRef.current.close()}>
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="resume-page" ref={pageRef} tabIndex={0} role="region" aria-label="Resume page">
          <img
            className={zoomed ? "is-zoomed" : ""}
            src="/assets/resume/preview.png"
            width="1836"
            height="2376"
            alt="Md Shad’s one-page resume. Open the PDF for selectable text and links."
            loading="lazy"
          />
        </div>
      </dialog>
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
        <Resume />
        <Contact />
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);
