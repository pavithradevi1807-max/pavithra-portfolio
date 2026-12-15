import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Plus, Trash2, Play, RefreshCw, Layers } from "lucide-react";

interface Layer {
  id: string;
  type: "Convolution" | "MaxPooling" | "Dense" | "Activation";
  params: string;
  outputShape: string;
}

export default function CnnVisualizer() {
  const [layers, setLayers] = useState<Layer[]>([
    { id: "1", type: "Convolution", params: "32 filters, 3x3 kernel, ReLU", outputShape: "26 x 26 x 32" },
    { id: "2", type: "MaxPooling", params: "2x2 pool, stride 2", outputShape: "13 x 13 x 32" },
    { id: "3", type: "Convolution", params: "64 filters, 3x3 kernel, ReLU", outputShape: "11 x 11 x 64" },
    { id: "4", type: "MaxPooling", params: "2x2 pool, stride 2", outputShape: "5 x 5 x 64" },
    { id: "5", type: "Dense", params: "128 units, Softmax", outputShape: "128" },
  ]);

  const [inputImage, setInputImage] = useState<string>("Crop Leaf");
  const [simulating, setSimulating] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [simulationResults, setSimulationResults] = useState<{ label: string; conf: number }[]>([]);

  const addLayer = (type: "Convolution" | "MaxPooling" | "Dense" | "Activation") => {
    let params = "";
    let outputShape = "";
    const prevShape = layers[layers.length - 1]?.outputShape || "28 x 28 x 1";

    if (type === "Convolution") {
      params = "64 filters, 3x3, ReLU";
      outputShape = "Modified dimension x 64";
    } else if (type === "MaxPooling") {
      params = "2x2 pool, stride 2";
      outputShape = "Half size x channel";
    } else if (type === "Dense") {
      params = "10 units, Softmax";
      outputShape = "10";
    } else {
      params = "ReLU";
      outputShape = prevShape;
    }

    const newLayer: Layer = {
      id: Math.random().toString(),
      type,
      params,
      outputShape,
    };
    setLayers([...layers, newLayer]);
  };

  const removeLayer = (id: string) => {
    setLayers(layers.filter((l) => l.id !== id));
  };

  const runSimulation = () => {
    if (simulating) return;
    setSimulating(true);
    setSimulationResults([]);
    setActiveStep(0);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < layers.length) {
        setActiveStep(step);
      } else {
        clearInterval(interval);
        // Completed simulation
        setSimulating(false);
        setActiveStep(null);

        // Generate classification based on selected image
        if (inputImage === "Crop Leaf") {
          setSimulationResults([
            { label: "Tomato Late Blight", conf: 94.2 },
            { label: "Healthy Tomato Leaf", conf: 4.1 },
            { label: "Target Spot", conf: 1.7 },
          ]);
        } else if (inputImage === "Brain MRI") {
          setSimulationResults([
            { label: "Glioma Tumor detected", conf: 98.7 },
            { label: "Meningioma", conf: 0.9 },
            { label: "Healthy Brain Scan", conf: 0.4 },
          ]);
        } else {
          setSimulationResults([
            { label: "High Structural Damage", conf: 88.5 },
            { label: "Medium Damage", conf: 9.3 },
            { label: "Undamaged / Normal", conf: 2.2 },
          ]);
        }
      }
    }, 1000);
  };

  const resetVisualizer = () => {
    setLayers([
      { id: "1", type: "Convolution", params: "32 filters, 3x3 kernel, ReLU", outputShape: "26 x 26 x 32" },
      { id: "2", type: "MaxPooling", params: "2x2 pool, stride 2", outputShape: "13 x 13 x 32" },
      { id: "3", type: "Convolution", params: "64 filters, 3x3 kernel, ReLU", outputShape: "11 x 11 x 64" },
      { id: "4", type: "MaxPooling", params: "2x2 pool, stride 2", outputShape: "5 x 5 x 64" },
      { id: "5", type: "Dense", params: "128 units, Softmax", outputShape: "128" },
    ]);
    setSimulationResults([]);
    setActiveStep(null);
    setSimulating(false);
  };

  return (
    <div id="cnn-visualizer" className="glass-card p-6 md:p-8 rounded-card border border-primary-container">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-primary-container pb-4 mb-6">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2 text-on-surface">
            <Cpu className="text-secondary w-5 h-5" />
            CNN Architecture Simulator
          </h3>
          <p className="text-sm text-on-surface-variant">
            Design a custom Convolutional Neural Network layer-by-layer and observe deep learning inference in real-time.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={runSimulation}
            disabled={simulating || layers.length === 0}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all shadow-md ${
              simulating
                ? "bg-primary-container text-on-primary-container cursor-not-allowed"
                : "bg-secondary text-white hover:bg-secondary-container active:scale-95"
            }`}
          >
            <Play className={`w-4 h-4 ${simulating ? "animate-pulse" : ""}`} />
            {simulating ? "Processing..." : "Run Inference"}
          </button>
          <button
            onClick={resetVisualizer}
            className="flex items-center gap-2 bg-primary-container text-on-primary px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-light-lavender text-on-primary-container active:scale-95 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Control Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-surface-container-low p-4 rounded-xl border border-primary-container">
            <h4 className="font-semibold text-sm text-on-surface mb-3 uppercase tracking-wider">Select Input Image</h4>
            <div className="grid grid-cols-3 gap-2">
              {[
                { name: "Crop Leaf", label: "🌿 Leaf Spot" },
                { name: "Brain MRI", label: "🧠 MRI Scan" },
                { name: "Satellite", label: "🛰️ Post-Flood" },
              ].map((img) => (
                <button
                  key={img.name}
                  disabled={simulating}
                  onClick={() => {
                    setInputImage(img.name);
                    setSimulationResults([]);
                  }}
                  className={`p-2.5 rounded-lg text-xs font-semibold border transition-all flex flex-col items-center justify-center text-center ${
                    inputImage === img.name
                      ? "bg-secondary/15 border-secondary text-secondary"
                      : "bg-white border-primary-container text-on-surface-variant hover:bg-slate-50"
                  }`}
                >
                  {img.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-low p-4 rounded-xl border border-primary-container">
            <h4 className="font-semibold text-sm text-on-surface mb-3 uppercase tracking-wider">Add Hidden Layers</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { type: "Convolution", label: "Conv2D", color: "border-purple-500/30 hover:bg-purple-50" },
                { type: "MaxPooling", label: "MaxPool2D", color: "border-blue-500/30 hover:bg-blue-50" },
                { type: "Dense", label: "Dense/Fully", color: "border-emerald-500/30 hover:bg-emerald-50" },
                { type: "Activation", label: "Activation", color: "border-rose-500/30 hover:bg-rose-50" },
              ].map((item) => (
                <button
                  key={item.type}
                  disabled={simulating}
                  onClick={() => addLayer(item.type as any)}
                  className={`px-3 py-2 border rounded-lg text-xs font-semibold text-on-surface transition-all flex items-center gap-1.5 justify-center ${item.color}`}
                >
                  <Plus className="w-3.5 h-3.5 text-secondary" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Inference Results output */}
          <div className="bg-deep-charcoal text-white p-4 rounded-xl border border-slate-800 font-mono">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Inference Engine v1.0
              </span>
              <span className="text-xs text-secondary-fixed">CPU/GPU</span>
            </div>
            {simulationResults.length > 0 ? (
              <div className="space-y-3">
                <div className="text-xs text-slate-400"># Output Probabilities:</div>
                {simulationResults.map((res, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-slate-200">
                      <span>{res.label}</span>
                      <span className="text-secondary-fixed font-semibold">{res.conf.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${res.conf}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="bg-secondary h-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : simulating ? (
              <div className="flex flex-col items-center justify-center py-6 text-center space-y-2">
                <RefreshCw className="w-6 h-6 animate-spin text-secondary" />
                <span className="text-xs text-slate-400">Forward pass computing...</span>
              </div>
            ) : (
              <div className="text-center py-8 text-xs text-slate-400">
                Click <b className="text-secondary">Run Inference</b> to execute model computations.
              </div>
            )}
          </div>
        </div>

        {/* Right Flow Visualizer */}
        <div className="lg:col-span-8 bg-surface-container-low/45 rounded-xl border border-primary-container p-4 md:p-6 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-secondary" /> Model Graph Architecture
            </span>
            <span className="text-xs text-on-surface-variant font-medium">
              Layers count: <b className="text-secondary">{layers.length}</b>
            </span>
          </div>

          <div className="relative flex flex-col gap-4 overflow-y-auto max-h-[380px] p-2 pr-4 custom-scrollbar">
            <AnimatePresence initial={false}>
              {/* Input block */}
              <div className="flex items-center gap-4 bg-white p-3.5 rounded-xl border border-primary-container shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-lg text-indigo-600">
                  IN
                </div>
                <div className="flex-1">
                  <h5 className="font-bold text-xs text-on-surface">Input Tensor (Batch, W, H, C)</h5>
                  <p className="text-[11px] text-on-surface-variant font-mono">
                    {inputImage === "Crop Leaf" && "Shape: [1, 224, 224, 3] (RGB leaf leaf-pathology)"}
                    {inputImage === "Brain MRI" && "Shape: [1, 240, 240, 4] (FLAIR, T1, T1c, T2)"}
                    {inputImage === "Satellite" && "Shape: [1, 512, 512, 3] (RGB post-disaster)"}
                  </p>
                </div>
              </div>

              {layers.map((layer, index) => {
                const isActive = activeStep === index;
                return (
                  <motion.div
                    key={layer.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: isActive ? 1.02 : 1,
                      borderColor: isActive ? "#6c63ff" : "rgba(230, 230, 250, 0.8)",
                      backgroundColor: isActive ? "rgba(108, 99, 255, 0.05)" : "#ffffff",
                    }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    className="flex items-center justify-between gap-4 p-3.5 rounded-xl border bg-white shadow-sm transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs ${
                          layer.type === "Convolution"
                            ? "bg-purple-50 text-purple-600 border border-purple-100"
                            : layer.type === "MaxPooling"
                            ? "bg-blue-50 text-blue-600 border border-blue-100"
                            : layer.type === "Dense"
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                            : "bg-rose-50 text-rose-600 border border-rose-100"
                        }`}
                      >
                        {layer.type.substring(0, 4).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-on-surface">
                            Layer {index + 1}: {layer.type}
                          </span>
                          {isActive && (
                            <span className="text-[9px] bg-secondary text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider animate-pulse">
                              Activating
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-on-surface-variant font-medium mt-0.5">{layer.params}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span className="block text-[9px] text-outline uppercase font-semibold">Output Shape</span>
                        <code className="text-[10px] text-on-surface-variant font-mono bg-surface-container px-1.5 py-0.5 rounded">
                          {layer.outputShape}
                        </code>
                      </div>
                      <button
                        onClick={() => removeLayer(layer.id)}
                        disabled={simulating}
                        className="text-outline hover:text-error transition-colors p-1.5 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {layers.length === 0 && (
              <div className="text-center py-12 border-2 border-dashed border-primary-container rounded-xl text-on-surface-variant font-medium text-xs">
                No layers in network. Click any hidden layer block above to build.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
