# Learning to predict a falling object

Run `node world-model.js` in this folder. No packages or API keys are needed.

The script generates push examples from a simple simulated physical rule, trains a small neural network on those examples, and measures predictions on separate held-out scenes. It then compares three possible pushes and chooses the strongest one with predicted fall risk below 30%, or stops if none qualify. Each run uses the same random seed for reproducibility.

The inputs are normalized distance, push force, and object stability. The model learns a fall probability from examples; it does not have access to the simulator's rule when predicting. The simulated rule is deliberately simple: this is a learning demonstration, not a real robot, a 3D physics engine, reinforcement learning, or a safety-certified system. Accuracy and detection rate apply only to this artificial test distribution. A high accuracy alone does not prove that real-world actions are safe.

Next steps: replace the rule with a physics simulator, collect sequences of observations and actions, train a model to predict future states, and evaluate planning on unseen objects and conditions before considering real hardware.
