import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search, Cpu, Sparkles, Binary, CheckCircle2, Terminal, Code, Filter, BookOpen } from 'lucide-react';
import { QuantumCatLogo } from '../components/QuantumCatLogo';

interface ToolDetail {
  name: string;
  category: 'Simulation' | 'Hardware' | 'QML' | 'Optimization' | 'QEC' | 'Intelligence';
  desc: string;
  detailedDesc: string;
  promptExample: string;
  responseExample: string;
  benefits: string;
}

const TOOLS_DATA: ToolDetail[] = [
  // Category 1: Simulation & Chemistry
  {
    name: 'hamiltonian_builder',
    category: 'Simulation',
    desc: 'Translate chemical formulas seamlessly into molecular orbital Hamiltonians mapped to qubit operators.',
    detailedDesc: 'Takes organic or inorganic coordinates/chemical formulas (such as H2, LiH, atau H2O) and generates molecular orbital geometries. Automatically processes second-quantized representations using Jordan-Wigner or Bravyi-Kitaev mappings to output clean, parameterized multi-qubit Pauli operators.',
    promptExample: 'Generate qubit Hamiltonian for H2 with bond length 0.74Å using STO-3G basis representation.',
    responseExample: JSON.stringify({
      status: 'SUCCESS',
      mapping: 'Jordan-Wigner',
      required_qubits: 4,
      interaction_terms: 5,
      pauli_hamiltonian: '-0.8126*I + 0.1711*Z0 + 0.1711*Z1 + 0.1205*Z0*Z1 - 0.2227*Z2*Z3 + 0.0453*X0*Y1*Y2*X3'
    }, null, 2),
    benefits: 'Eliminates complex scripting; couples quantum chemistry instantly with algorithm ansatz.'
  },
  {
    name: 'run_vqe',
    category: 'Simulation',
    desc: 'Execute noise-aware Variational Quantum Eigensolver simulations using robust SPSA solvers.',
    detailedDesc: 'Runs a robust simulated or live Variational Quantum Eigensolver (VQE) iteration loop over a selected molecular Hamiltonian. Evaluates molecular ground-state electronic energies, employing Simultaneous Perturbation Stochastic Approximation (SPSA) to navigate noisy parameter spaces iteratively.',
    promptExample: 'Perform VQE simulation on mapped H2 Hamiltonian using RyRx ansatz and an IBM_Kyoto noise layer.',
    responseExample: JSON.stringify({
      status: 'CONVERGED',
      evaluation_runs: 140,
      optimized_parameters: [0.124, 0.985, -0.451],
      electronic_energy_hartree: -1.13728,
      chemical_accuracy_reached: true,
      standard_deviation: 0.0031
    }, null, 2),
    benefits: 'Estimates electronic structure energies under authentic experimental noise profiles.'
  },
  {
    name: 'symbolic_quantum',
    category: 'Simulation',
    desc: 'Symbolic quantum mechanics mathematical parsing powered by SymPy engines.',
    detailedDesc: 'Evaluates algebraic representation of quantum transformations. Supports ket/bra notation translations, analytical wavefunctions, symbolic density operators, state vectors, and closed-form mathematical unitaries, ensuring researchers can prove formula behaviors perfectly.',
    promptExample: 'Derive symbolic density matrix of a generalized Bell state and perform partial trace over qubit 0.',
    responseExample: JSON.stringify({
      matrix_symbolic: '[[cos(theta/2)**2, 0, 0, sin(theta/2)*cos(theta/2)], [0, 0, 0, 0], [0, 0, 0, 0], [sin(theta/2)*cos(theta/2), 0, 0, sin(theta/2)**2]]',
      partial_trace_qubit_1: '[[cos(theta/2)**2, 0], [0, sin(theta/2)**2]]',
      unitarity_verified: true
    }, null, 2),
    benefits: 'Validates mathematical formulations symbolically before translating them to active codebases.'
  },

  // Category 2: Hardware & Noise Management
  {
    name: 'query_hardware',
    category: 'Hardware',
    desc: 'Retrieve live calibration schedules, T1/T2 lifetimes, and gate errors from actual QPU backends.',
    detailedDesc: 'Queries physical cloud quantum computers (IBM Quantum, Rigetti, IonQ) via API to retrieve live calibration payloads. Synthesizes vital physical telemetry data including relaxation (T1) and dephasing (T2) times, single gate anomalies, and cross-talk coefficients.',
    promptExample: 'Query current calibration properties for active qubits 0-4 on IBM_Kyoto.',
    responseExample: JSON.stringify({
      backend: 'IBM_Kyoto',
      last_calibration_utc: '2026-06-07T08:12:00Z',
      qubit_telemetry: {
        'Q0': { t1_us: 184.2, t2_us: 121.5, readout_error: 0.0012, sx_error: 0.0003 },
        'Q1': { t1_us: 162.8, t2_us: 98.4, readout_error: 0.0024, sx_error: 0.0004 }
      },
      recommended_register_map: [0, 1]
    }, null, 2),
    benefits: 'Prevents expensive run failures on degraded or calibrating remote QPUs.'
  },
  {
    name: 'noise_aware_transpile',
    category: 'Hardware',
    desc: 'Transpile logical circuits dynamically utilizing fidelity-weighted hardware topology maps.',
    detailedDesc: 'Compiles logical quantum circuits into concrete hardware topologies, taking live, fine-grained gate error rates into account. Systematically routes multi-qubit gates away from noisy coupling nodes to minimize logical fidelity decay.',
    promptExample: 'Transpile structural GHZ circuit mapping layout away from any low-performance physical gates.',
    responseExample: JSON.stringify({
      original_depth: 3,
      transpiled_layout: { 0: 12, 1: 13, 2: 14 },
      transpiled_depth: 6,
      gate_count_change: { cx_inserted: 2 },
      estimated_circuit_fidelity: 0.942
    }, null, 2),
    benefits: 'Dramatically improves circuit survival rate by placing critical operations on the best available gates.'
  },
  {
    name: 'pulse_scheduler',
    category: 'Hardware',
    desc: 'Design and schedule RF/microwave pulse sequences with dynamic phase-decoupling layers.',
    detailedDesc: 'Bridges circuit-level abstractions and raw analog pulses. Automatically injects proven dynamical decoupling pulse patterns (such as XY4, CPMG, or WDD-20) inside idle scheduler slots to actively suppress environmental phase-drift errors.',
    promptExample: 'Schedule an XY4 pulse sequence onto idling ports of transmon qubit 3 for a 40µs state-storage hold.',
    responseExample: JSON.stringify({
      target_channel: 'd3',
      storage_time_us: 40.0,
      injected_pulses: [
        { type: 'X', phase_rad: 0, time_offset_us: 5.0 },
        { type: 'Y', phase_rad: 1.5708, time_offset_us: 15.0 },
        { type: 'X', phase_rad: 0, time_offset_us: 25.0 },
        { type: 'Y', phase_rad: 1.5708, time_offset_us: 35.0 }
      ]
    }, null, 2),
    benefits: 'Extends coherence shelf-life of superpositions on physical hardware devices.'
  },
  {
    name: 'compare_routing',
    category: 'Hardware',
    desc: 'Benchmark SABRE, Stochastic, and Basic routing strategies under distinct hardware coupling models.',
    detailedDesc: 'Performs isolated transpilation trials on a selected circuit using competitive routing layout engines. Compares depth penalties and physical SWAP gate overheads across layouts, pointing out the most efficient compiler strategy.',
    promptExample: 'Compare SABRE transpiler against stochastic routings for a 10-qubit Quantum Fourier Transform.',
    responseExample: JSON.stringify({
      sabre: { additional_swaps: 4, dynamic_depth: 32, computation_time_ms: 12 },
      stochastic: { additional_swaps: 8, dynamic_depth: 45, computation_time_ms: 45 },
      optimal_engine_selected: 'SABRE',
      depth_improvement_pct: 28.8
    }, null, 2),
    benefits: 'Selects the exact routing compiler configured best for your specific circuit structure.'
  },
  {
    name: 'error_mitigate',
    category: 'Hardware',
    desc: 'Apply advanced error mitigation filters including ZNE, REM, and Probabilistic cancellations.',
    detailedDesc: 'Provides multi-layered post-processing filters to raw expectation results. Calculates statistical distributions, executing Zero Noise Extrapolation (ZNE), Readout Error Mitigation (REM), Clifford Data Self-Correction (CDR), or Probabilistic Error Cancellation (PEC).',
    promptExample: 'Calibrate expectation measurements using Zero Noise Extrapolation with polynomial fit degree-2.',
    responseExample: JSON.stringify({
      mitigation_method: 'ZNE',
      raw_expectation_value: 0.612,
      scale_factors: [1.0, 1.5, 2.0],
      scale_expectations: [0.612, 0.495, 0.380],
      extrapolated_clean_value: 0.841,
      fit_confidence_r2: 0.9994
    }, null, 2),
    benefits: 'Extracts cleaner physical predictions from noisy computations without needing deeper physical cooling.'
  },

  // Category 3: Quantum Machine Learning (QML)
  {
    name: 'encode_data',
    category: 'QML',
    desc: 'Construct quantum feature maps (Angle, Amplitude, IQP) for mapping datasets into Hilbert spaces.',
    detailedDesc: 'Translates raw tabular data vectors or pixels into highly expressive parameterized quantum circuits. Pre-packages diverse encoding maps such as Angle encodings, Amplitude-efficient registers, or high-order IQP (Instantaneous Quantum Polynomial-time) maps.',
    promptExample: 'Construct an IQP feature map with 3 qubits for classical input parameters [0.12, -0.45, 0.81].',
    responseExample: JSON.stringify({
      feature_map_type: 'IQP',
      dimensions: 3,
      qasm_representation: 'OPENQASM 2.0; h q[0]; rz(0.12) q[0]; ... h q[1]; cu1(-0.054) q[0],q[1];',
      entanglement_layers: 2
    }, null, 2),
    benefits: 'Ensures reliable, expressible projections of standard datasets into quantum states.'
  },
  {
    name: 'build_qnn',
    category: 'QML',
    desc: 'Design Parameterized Quantum Circuits (PQCs) with integrated barren plateau warning systems.',
    detailedDesc: 'Generates trainable Parameterized Quantum Neural Networks using established layers. Calculates circuit expressibility profiles and estimates gradient volatility to warn if architecture configurations threaten to trigger vanishing gradients.',
    promptExample: 'Build RealAmplitudes QNN classifier for a 4-qubit register checking gradient variances.',
    responseExample: JSON.stringify({
      ansatz: 'RealAmplitudes',
      total_trainable_parameters: 16,
      entanglement_style: 'reverse_linear',
      barren_plateau_risk: 'LOW',
      sample_gradient_variance: 0.0841,
      recommendation: 'Ansatz layers safe. Safe to proceed with training optimization.'
    }, null, 2),
    benefits: 'Saves computation hours by catching non-trainable QNN structures before running optimizer loops.'
  },
  {
    name: 'quantum_kernel',
    category: 'QML',
    desc: 'Compute Fidelity or Projected kernel matrices backed by Support Vector Classifiers.',
    detailedDesc: 'Executes parameterized circuit sweeps to assemble similarity kernel matrices over multidimensional vectors. Seamlessly integrates with classical processing pipelines to feed high-dimensional quantum kernels into standard SVMs.',
    promptExample: 'Submit dataset of 12 points to compile FidelityKernel matrix.',
    responseExample: JSON.stringify({
      kernel_type: 'FidelityKernel',
      matrix_shape: [12, 12],
      sample_row_0: [1.0, 0.128, 0.495, 0.081, 0.742, 0.111, 0.024, 0.583, 0.194, 0.402, 0.312, 0.222],
      classical_svm_accuracy: 0.916,
      eigenvalue_spread: '0.045 to 2.45'
    }, null, 2),
    benefits: 'Simplifies non-linear tabular dataset division by injecting clean high-dimension representation.'
  },

  // Category 4: Optimization & Finance
  {
    name: 'optimize_portfolio',
    category: 'Optimization',
    desc: 'Solve multi-asset capital allocation profiles with QAOA paired with classical baselines.',
    detailedDesc: 'Translates financial portfolio constraints and risk-return equations into clean quadratic unconstrained binary optimization (QUBO) definitions. Invokes QAOA/VQE schedules, and evaluates results against proven classical optimizers (SLSQP and Brute-Force).',
    promptExample: 'Solve portfolio weight constraint targeting 4 assets with risk factor lambda=0.8 using QAOA.',
    responseExample: JSON.stringify({
      problem_type: 'QUBO_Portfolio',
      qubit_demands: 4,
      quantum_optimal_binary: '1010',
      classical_optimal_binary: '1010',
      classical_slsqp_energy: -0.485,
      quantum_approx_energy: -0.483,
      approximation_ratio: 0.995,
      confidence_level: 'High'
    }, null, 2),
    benefits: 'Guarantees honest benchmarks against classical baselines, removing hype from evaluation files.'
  },
  {
    name: 'solve_optimization',
    category: 'Optimization',
    desc: 'Formulate and evaluate combinatorial problems (Max-Cut, Traveling Salesperson, Knapsack).',
    detailedDesc: 'Engineers graph topologies to support standard NP-hard challenge algorithms. Translates adjacency indices, weights, or distance matrices into Hamiltonian expectation variables to prepare optimization circuits.',
    promptExample: 'Solve five-node linear Max-Cut layout on simulated state using 2-step QAOA.',
    responseExample: JSON.stringify({
      nodes: 5,
      edges: 6,
      optimal_cut_layout: '10101',
      maximum_cut_value: 6.0,
      approx_ratio: 0.924,
      parameters_optimized: { beta: [0.121, 0.534], gamma: [0.892, 0.231] }
    }, null, 2),
    benefits: 'Bridges operations research constraints into mathematical quantum operators.'
  },

  // Category 5: Error Correction (QEC)
  {
    name: 'generate_qec_experiment',
    category: 'QEC',
    desc: 'Programmatically write Stim scripts to evaluate Surface, XZZX, or Bacon-Shor topological codes.',
    detailedDesc: 'Generates complete, syntactically-valid Stim circuit scripts representing error-correcting codes. Allows design custom configurations over code distance parameters, hook-up styles, measurement rounds, and defect coordinate geometries.',
    promptExample: 'Generate d=3 surface code Stim script with parallel stabilizer detectors.',
    responseExample: JSON.stringify({
      code_family: 'Rotated_Surface',
      distance: 3,
      syndrome_rounds: 3,
      circuit_instruction_count: 142,
      stim_script_preview: 'QUBIT_COORDS(1, 1) 0\nQUBIT_COORDS(3, 1) 1\nTICK\nH 0\nCX 0 1\nTICK\nDETECTOR(1,1,0) Rec[-1]'
    }, null, 2),
    benefits: 'Compresses QEC code development into raw Stim instructions compiled in milliseconds.'
  },
  {
    name: 'qec_analyze',
    category: 'QEC',
    desc: 'Decode logical syndrome outcomes to retrieve threshold sweeps and logic failure benchmarks.',
    detailedDesc: 'Processes thousands of simulated measurement syndrom datasets through decoding adapters. Resolves error pathways, performing code capacity sweeps and sub-threshold logical error evaluations to find structural break limits.',
    promptExample: 'Analyze syndrome measurements compiling logical failure probabilities under variable noise levels.',
    responseExample: JSON.stringify({
      decoder_used: 'MWPM (Minimum Weight Perfect Matching)',
      syndromes_processed: 10000,
      logical_error_results: {
        'physical_p=0.05': { logical_p: 0.0820, lambda: 0.61 },
        'physical_p=0.01': { logical_p: 0.0018, lambda: 5.56 },
        'physical_p=0.005': { logical_p: 0.0004, lambda: 12.5 }
      },
      threshold_crossover_limit: 0.031
    }, null, 2),
    benefits: 'Accurately quantifies the actual scalability and physical gate purity thresholds of your layouts.'
  },

  // Category 6: Intelligence & Guidance
  {
    name: 'validate_physics',
    category: 'Intelligence',
    desc: 'Perform active physical mechanics checks (Unitarity, No-Cloning) before generating logic gates.',
    detailedDesc: 'Enforces strict laws of physics prior to compiling code. Evaluates state creation parameters, checking if operations attempt to violate the No-cloning theorem, exceed unitary matrix bounds, or construct state matrices with non-unity trace metrics.',
    promptExample: 'Validate whether custom matrix layer [[1.0, 1.0], [1.0, -1.0]] represents valid unitary logic.',
    responseExample: JSON.stringify({
      operator_status: 'REJECTED',
      unitarity_verified: false,
      reason: 'Matrix is not unitary: U * U_dagger must equal the identity matrix.',
      trace_deviation: 1.0,
      mitigation: 'Rescale matrix elements by dividing values by 1.4142 (square root of 2).'
    }, null, 2),
    benefits: 'Completely eliminates AI generation of non-physical circuits.'
  },
  {
    name: 'recommend_algorithm',
    category: 'Intelligence',
    desc: 'Expert recommendation selector aligning algorithm structures to target problems and QPU capacities.',
    detailedDesc: 'Proactively assesses task parameters (nodes, variables, variables types) and current noisy machine depths. Recommends the mathematically appropriate approach in minutes.',
    promptExample: 'Select ideal algorithm for a 12-variable continuous state simulation with limited depth hardware.',
    responseExample: JSON.stringify({
      recommended_algorithm: 'VQE',
      alternative_candidate: 'Hamiltonian Simulation (Trotterization)',
      quantum_resource_constraints: { recommended_logical_qubits: 12, gate_depth_ceiling: 85 },
      reasons: [
        'VQE handles low coherence limits through shallow variational ansatze.',
        'Continuous molecular degrees map perfectly to chemical Pauli strings.'
      ]
    }, null, 2),
    benefits: 'Saves valuable research time by avoiding wrong or overly heavy algorithm architectures.'
  },
  {
    name: 'circuit_guidance',
    category: 'Intelligence',
    desc: 'Analyze redundancy, logical depth limits, and compiler layout efficiency inside raw layouts.',
    detailedDesc: 'Inspects full gate structures for operational inefficiencies. Detects redundant adjacent self-inverse gates (like H-H or CNOT-CNOT), identifies swap optimization possibilities, and recommends gate translations that reduce overall depth.',
    promptExample: 'Inspect 8-gate logical array for clean transpilation redundancy.',
    responseExample: JSON.stringify({
      analyzed_gates: 8,
      issues_discovered: [
        { type: 'IdentityCancellation', targets: ['H on q[2]', 'H on q[2]'], lines: [3, 4] },
        { type: 'GateSimplification', suggestion: 'Replace H-Z-H with X gate on qubit 1' }
      ],
      estimated_gate_reduction: 3,
      depth_efficiency_gain_pct: 37.5
    }, null, 2),
    benefits: 'Refines noisy circuits to their absolute minimal logical configurations.'
  },
  {
    name: 'knowledge',
    category: 'Intelligence',
    desc: 'Deep knowledge parser querying historical benchmarks and hardware error code indexes.',
    detailedDesc: 'Monitors verified physics databases and calibration manuals. Translates error-codes, queries classical performance metrics, and keeps code generators synced with industry-standard benchmarks.',
    promptExample: 'Find expected threshold bounds for surface codes using MWPM decoders.',
    responseExample: JSON.stringify({
      synthesized_topic: 'MWPM surface code threshold',
      industry_benchmark: '0.007 to 0.011 (approx 1%)',
      referenced_sources: [
        { author: 'Fowler et al.', year: 2012, title: 'Multi-qubit fault-tolerant computation' }
      ],
      important_note: 'Threshold values reduce if phenomenological measurement noise models are selected.'
    }, null, 2),
    benefits: 'Supplies immediate historical physics contexts directly inside planning loops.'
  },
  {
    name: 'debug_circuit',
    category: 'Intelligence',
    desc: 'Isolate and diagnose coherent phase rotations versus decaying amplitude errors.',
    detailedDesc: 'Inspects measurement outcome states and applies diagnostics to categorize performance leaks. Investigates if error distributions point to environmental phase damping or hardware thermal relaxation.',
    promptExample: 'Submit counts data resolving error classifications for qubit register 2.',
    responseExample: JSON.stringify({
      diagnosed_channel: 'q[2]',
      coherent_phase_drift_pct: 12.4,
      incoherent_thermal_relaxation_pct: 87.6,
      root_cause: 'Qubit 2 dephasing due to high ambient thermal occupation.',
      recommended_remediation: 'Shorten execution frame and schedule active CPMG dynamical decoupling arrays.'
    }, null, 2),
    benefits: 'Decodes messy outcome distributions to isolate systemic hardware faults.'
  },
  {
    name: 'resource_estimator',
    category: 'Intelligence',
    desc: 'Calculate physical qubit targets, step cycle times, and estimated credit costs before runs.',
    detailedDesc: 'Parses logical design shapes, computing physical mapping inflation metrics. Translates target metrics into estimated execution time cycles, QPU memory allocation, and billing expectations.',
    promptExample: 'Estimate physical resources needed to execute a 15-qubit VQE with distance d=3 protective shell.',
    responseExample: JSON.stringify({
      logical_qubits: 15,
      protection_type: 'Fault-tolerant (Distance=3 Surface Code)',
      required_physical_qubits: 255,
      estimated_syndrome_cycles: 30,
      predicted_coherence_safety_margin: '99.4%',
      computed_runtime_ms: 4.8,
      estimated_qpu_credit_cost: 142.50
    }, null, 2),
    benefits: 'Eliminates unexpected billing surprises or out-of-memory errors on expensive cloud nodes.'
  },
  {
    name: 'visualize_state',
    category: 'Intelligence',
    desc: 'Generates detailed Bloch sphere vectors, state city profile coordinate models, or Hinton grids.',
    detailedDesc: 'Constructs visualization arrays for state descriptions. Outputs precise coordinates representing Bloch points, phase components, density matrix elements, or Hinton real/imaginary grids.',
    promptExample: 'Generate coordinates for an entangled GHZ state of 3 qubits.',
    responseExample: JSON.stringify({
      state_vector: '1/sqrt(2) * (|000> + |111>)',
      bloch_vectors: [
        { qubit: 0, x: 0, y: 0, z: 0, notice: 'Fully entangled state' },
        { qubit: 1, x: 0, y: 0, z: 0 },
        { qubit: 2, x: 0, y: 0, z: 0 }
      ],
      density_matrix_non_zero: [
        { elements: '000|000', magnitude: 0.5 },
        { elements: '111|111', magnitude: 0.5 },
        { elements: '000|111', magnitude: 0.5 },
        { elements: '111|000', magnitude: 0.5 }
      ]
    }, null, 2),
    benefits: 'Transforms complex multidimensional state datasets into highly readable graphical descriptions.'
  },
  {
    name: 'workspace',
    category: 'Intelligence',
    desc: 'Maintains stateful circuit building sessions over multi-turn conversation boards.',
    detailedDesc: 'Maintains session states inside target engines. Tracks qubits added, gate layers applied, compiler properties, and historical metrics to enable reliable, long conversational design loops.',
    promptExample: 'Access session ws_9d8k2 adding an entangling CX layer between logic lines 1 and 2.',
    responseExample: JSON.stringify({
      session_id: 'ws_9d8k2',
      accumulated_gates: 14,
      last_applied_layer: 'CX q[1], q[2]',
      circuit_depth: 6,
      history_steps: 4,
      status: 'ACTIVE_EDITING'
    }, null, 2),
    benefits: 'Provides memory capability to AI models, preventing repetitive design instructions.'
  },
  {
    name: 'recommend',
    category: 'Intelligence',
    desc: 'Retrieve customized compiler and physical level calibrations from validated literature indexes.',
    detailedDesc: 'Searches developer references, API document libraries, and calibration manuals to supply immediate code workarounds matching special target compiler systems.',
    promptExample: 'Query correct compiler instruction to execute phase-resets on Rigetti devices.',
    responseExample: JSON.stringify({
      target_hardware: 'Rigetti Forest',
      instruction_set: 'Quil 3.0',
      sample_instruction: 'RESET-PHASE q[0]',
      usage_context: 'Inject immediately following stabilizer measurement cycles to prevent subsequent phase leakage.'
    }, null, 2),
    benefits: 'Assists engineers in selecting system-specific parameters easily.'
  }
];

const CATEGORIES = [
  { id: 'ALL', label: 'All 24 Tools' },
  { id: 'Simulation', label: 'Simulation & Chemistry' },
  { id: 'Hardware', label: 'Hardware & Noise' },
  { id: 'QML', label: 'Quantum ML' },
  { id: 'Optimization', label: 'Optimization & Finance' },
  { id: 'QEC', label: 'Error Correction (QEC)' },
  { id: 'Intelligence', label: 'Intelligence & Guidance' }
];

const ExploreTools: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTool, setActiveTool] = useState<ToolDetail>(TOOLS_DATA[0]);
  const [hasCopied, setHasCopied] = useState<boolean>(false);

  // Dynamic Statistics
  const stats = useMemo(() => {
    return {
      total: TOOLS_DATA.length,
      simulation: TOOLS_DATA.filter(t => t.category === 'Simulation').length,
      hardware: TOOLS_DATA.filter(t => t.category === 'Hardware').length,
      qml: TOOLS_DATA.filter(t => t.category === 'QML').length,
      optimization: TOOLS_DATA.filter(t => t.category === 'Optimization').length,
      qec: TOOLS_DATA.filter(t => t.category === 'QEC').length,
      intelligence: TOOLS_DATA.filter(t => t.category === 'Intelligence').length,
    };
  }, []);

  // Filter and Search logic
  const filteredTools = useMemo(() => {
    return TOOLS_DATA.filter(tool => {
      const matchesCategory = selectedCategory === 'ALL' || tool.category === selectedCategory;
      const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            tool.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            tool.detailedDesc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCopyPrompt = (text: string) => {
    navigator.clipboard.writeText(text);
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#400e75] via-[#090412] to-[#78591f] text-stone-300 selection:bg-brand-violet selection:text-white font-sans relative overflow-x-hidden">
      
      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-black/85 backdrop-blur-md border-b border-white/5 py-3">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-stone-400 hover:text-brand-gold transition-colors group">
            <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
            <span className="text-sm uppercase tracking-widest font-medium">Back to Home</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 relative flex items-center justify-center overflow-hidden rounded-2xl border border-brand-gold/40 bg-gradient-to-br from-brand-violet/20 via-brand-black/80 to-brand-gold/10 p-1 transition-all duration-300">
              <QuantumCatLogo size="100%" />
            </div>
            <span className="font-serif font-bold text-xl tracking-wide text-brand-cream">
              Quantum-Cat
            </span>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-24 container mx-auto px-6">
        
        {/* Header Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-violet/20 text-brand-gold text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-brand-violet/30">
            <Sparkles size={14} className="text-brand-gold" />
            Model Context Protocol • 24 Active API Tools
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-medium tracking-tight mb-6 text-brand-cream">
            The Complete Quantum-Cat Suite
          </h1>
          <p className="text-lg md:text-xl text-stone-400 font-light leading-relaxed">
            Quantum-Cat exposes 24 specialized micro-tools designed to run live physics checks, transpilation mappings, QNN training validations, and fault-tolerant QEC simulations. Each tool slots directly into the context stream of LLM assistants via the Model Context Protocol (MCP).
          </p>
        </div>

        {/* Dynamic Statistics Panel */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-12">
          {[
            { label: 'Total active', count: stats.total, color: 'border-brand-gold/40 text-brand-gold' },
            { label: 'Simulation', count: stats.simulation, color: 'border-blue-500/30 text-blue-400' },
            { label: 'Hardware', count: stats.hardware, color: 'border-emerald-500/30 text-emerald-400' },
            { label: 'Quantum ML', count: stats.qml, color: 'border-indigo-500/30 text-indigo-400' },
            { label: 'Optimization', count: stats.optimization, color: 'border-orange-500/30 text-orange-400' },
            { label: 'Error QEC', count: stats.qec, color: 'border-red-500/30 text-red-400' },
            { label: 'Intelligence', count: stats.intelligence, color: 'border-purple-500/30 text-purple-400' }
          ].map((stat, i) => (
            <div key={i} className={`p-4 rounded-xl border bg-black/40 backdrop-blur-sm flex flex-col justify-between ${stat.color}`}>
              <span className="text-[10px] uppercase tracking-wider text-stone-500 font-medium">{stat.label}</span>
              <span className="text-2xl font-serif font-bold mt-1">{stat.count}</span>
            </div>
          ))}
        </div>

        {/* Search and Filters Layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-stretch mb-12">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" size={20} />
            <input
              type="text"
              placeholder="Search tools by name, description, parameters or target keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-full bg-black/50 border border-white/15 text-brand-cream focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all placeholder:text-stone-600 text-sm"
            />
          </div>
          
          {/* Category Filter Pills (Scrollable on Mobile) */}
          <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none items-center">
            {CATEGORIES.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer hover:border-brand-gold/60 border ${
                  selectedCategory === category.id 
                    ? 'bg-brand-violet text-brand-cream border-brand-violetLight shadow-[0_0_15px_rgba(124,58,237,0.3)]' 
                    : 'bg-black/30 text-stone-400 border-white/5'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Interactive Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: List of filtered tools */}
          <div className="lg:col-span-7 space-y-4 max-h-[85vh] overflow-y-auto pr-2 custom-scrollbar">
            {filteredTools.length === 0 ? (
              <div className="text-center py-16 bg-black/30 rounded-3xl border border-white/5">
                <Filter size={48} className="mx-auto text-stone-600 mb-4" />
                <h3 className="text-xl font-serif text-brand-cream mb-2">No tools match your query</h3>
                <p className="text-sm text-stone-500 max-w-sm mx-auto">Try clearing your filters or testing other structural terms like 'transpile', 'vqe', or 'codes'.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
                {filteredTools.map((tool) => {
                  const isActive = activeTool.name === tool.name;
                  return (
                    <div
                      key={tool.name}
                      onClick={() => setActiveTool(tool)}
                      className={`p-6 rounded-2xl border transition-all cursor-pointer text-left group relative overflow-hidden ${
                        isActive 
                          ? 'border-brand-gold bg-gradient-to-r from-brand-violet/20 to-brand-gold/5 shadow-[0_0_20px_rgba(197,160,89,0.15)] md:translate-x-1' 
                          : 'border-white/5 bg-black/40 hover:border-white/20'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-3 mb-3">
                        <code className="text-sm font-mono text-brand-gold font-bold px-2.5 py-1 rounded bg-[#160b26]/80 border border-brand-gold/20 flex items-center gap-1.5">
                          <Terminal size={12} className="text-brand-gold/70" />
                          {tool.name}
                        </code>
                        <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full border ${getColorByCategory(tool.category)}`}>
                          {tool.category}
                        </span>
                      </div>
                      <p className="text-brand-cream font-medium text-base mb-2 group-hover:text-brand-gold transition-colors">
                        {tool.desc}
                      </p>
                      <p className="text-xs text-stone-400 line-clamp-2 leading-relaxed">
                        {tool.detailedDesc}
                      </p>
                      <div className="mt-4 flex items-center justify-between text-xs text-stone-500 font-mono">
                        <span className="flex items-center gap-1">
                          <Code size={12} className="text-brand-gold/80" /> 
                          Click to inspect interactive payload params
                        </span>
                        <span className="text-brand-violetLight font-semibold group-hover:underline">Explore Tool &rarr;</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Dynamic Testing Interactive Console & Parameters */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            
            {/* Interactive Playground Console */}
            <div className="bg-[#050406]/90 border border-brand-gold/30 rounded-3xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.6)] relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-violet via-brand-gold to-brand-violet" />
              
              <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-xs font-mono text-stone-500 ml-2">Console Emulator // {activeTool.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-brand-violet/20 border border-brand-violetLight/30 text-[10px] text-brand-violetLight uppercase font-extrabold tracking-widest">Active Schema</span>
                </div>
              </div>

              {/* Tool Parameters Content */}
              <div>
                <h3 className="text-lg font-serif text-brand-cream font-bold mb-1 flex items-center gap-2">
                  <Cpu size={18} className="text-brand-gold" />
                  {activeTool.name}
                </h3>
                <span className="text-xs text-stone-500 italic block mb-4">Categorized in: {activeTool.category} Suite</span>
                
                <h4 className="text-xs font-mono text-brand-gold font-bold uppercase tracking-wider mb-2">Detailed Physics Workings:</h4>
                <p className="text-sm text-stone-300 leading-relaxed font-light mb-6">
                  {activeTool.detailedDesc}
                </p>

                {/* Simulated Input Console Box */}
                <div className="mb-4">
                  <div className="flex justify-between items-center bg-stone-900 px-4 py-2 rounded-t-xl border-t border-l border-r border-white/10 text-xs font-mono text-stone-400">
                    <span>Input Prompt Example</span>
                    <button 
                      onClick={() => handleCopyPrompt(activeTool.promptExample)}
                      className="text-[10px] hover:text-brand-gold font-semibold uppercase tracking-widest flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      {hasCopied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="bg-stone-950 p-4 border border-white/10 rounded-b-xl max-h-32 overflow-y-auto">
                    <p className="text-xs font-mono text-brand-cream select-all text-left">
                      "{activeTool.promptExample}"
                    </p>
                  </div>
                </div>

                {/* Simulated Output Response Console Box */}
                <div className="mb-6">
                  <div className="flex justify-between items-center bg-stone-900 px-4 py-2 rounded-t-xl border-t border-l border-r border-white/10 text-xs font-mono text-stone-400">
                    <span>MCP JSON Payload Output</span>
                    <span className="text-[10px] uppercase text-emerald-500 font-extrabold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Validated
                    </span>
                  </div>
                  <div className="bg-stone-950 p-4 border border-white/10 rounded-b-xl overflow-x-auto max-h-60 custom-scrollbar scrollbar-thin">
                    <pre className="text-[11px] font-mono text-emerald-400 leading-relaxed text-left">
                      {activeTool.responseExample}
                    </pre>
                  </div>
                </div>

                {/* Physical Core Advantage Area */}
                <div className="p-4 rounded-xl bg-brand-gold/10 border border-brand-gold/20 flex gap-3">
                  <CheckCircle2 size={18} className="text-brand-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-brand-gold uppercase tracking-wider mb-1">Physics Advantage</h5>
                    <p className="text-xs text-stone-300 leading-relaxed font-light">{activeTool.benefits}</p>
                  </div>
                </div>

              </div>

            </div>

            {/* Quick Helper Widget: How MCP Works */}
            <div className="p-6 rounded-2xl border border-white/5 bg-black/30 backdrop-blur-sm">
              <h4 className="text-sm font-semibold tracking-wider text-brand-cream uppercase mb-3 flex items-center gap-2">
                <BookOpen size={16} className="text-brand-gold" />
                How to call these tools in AI Assistants
              </h4>
              <p className="text-xs text-stone-400 leading-relaxed mb-4">
                Quantum-Cat compiles cleanly into a Model Context Protocol (MCP) server. When you run our official Desktop App on Windows, Mac, or Linux, any standard LLM client (like Claude) instantly detects these 24 functions and invokes them automatically to execute physics calculations on your behalf.
              </p>
              <Link to="/download" className="inline-block text-xs text-brand-gold font-bold hover:underline">
                Get Desktop App to connect LLM &rarr;
              </Link>
            </div>

          </div>

        </div>

        {/* Global CTA Section */}
        <section className="mt-24 p-12 md:p-16 rounded-3xl border border-brand-gold/30 bg-black/40 backdrop-blur-xl relative overflow-hidden text-center max-w-4xl mx-auto">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-violet rounded-full mix-blend-screen filter blur-[80px] opacity-10"></div>
          <h2 className="font-serif text-3xl md:text-4xl text-brand-cream mb-4">Ready to operate safely on QPU hardware?</h2>
          <p className="text-stone-400 max-w-2xl mx-auto mb-8 text-sm md:text-base">
            Join the elite academics, chemists, and quant developers who use Quantum-Cat daily to optimize variational ansatz calculations, transpile noise-weighted circuits, and run error syndrome corrections in seconds.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/pricing" 
              className="px-8 py-3.5 bg-brand-violet text-brand-cream rounded-full hover:bg-brand-violetLight transition-colors font-medium tracking-wide shadow-[0_4px_20px_rgba(124,58,237,0.3)] hover:shadow-[0_4px_30px_rgba(124,58,237,0.55)] cursor-pointer"
            >
              Start 3-Day Free Trial
            </Link>
            <Link 
              to="/download" 
              className="px-8 py-3.5 bg-transparent border border-white/15 text-brand-cream rounded-full hover:border-brand-gold transition-colors font-medium tracking-wide cursor-pointer"
            >
              Download App Launcher
            </Link>
          </div>
        </section>

      </main>

      {/* Footer minimal signature */}
      <footer className="bg-black text-stone-400 py-12 border-t border-white/10 mt-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-xs">&copy; 2026 Quantum-Cat. All Rights Reserved. Prepared for Strategic Marketing and Research Partners.</p>
        </div>
      </footer>

    </div>
  );
};

// Helper function to return visual color schemes for categories
function getColorByCategory(category: string): string {
  switch (category) {
    case 'Simulation':
      return 'border-blue-500/30 text-blue-400 bg-blue-950/20';
    case 'Hardware':
      return 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20';
    case 'QML':
      return 'border-indigo-500/30 text-indigo-400 bg-indigo-950/20';
    case 'Optimization':
      return 'border-orange-500/30 text-orange-400 bg-orange-950/20';
    case 'QEC':
      return 'border-red-500/30 text-red-400 bg-red-950/20';
    case 'Intelligence':
      return 'border-purple-500/30 text-purple-400 bg-purple-950/20';
    default:
      return 'border-white/10 text-stone-300 bg-stone-900';
  }
}

export default ExploreTools;
