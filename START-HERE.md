# WorldLab simulations

Double-click `index.html` to open the simulation in a modern browser. No installation, internet connection, or API key is needed.

1. Click **Train model** and wait for the held-out evaluation.
2. Adjust the gap, box stability, and push strength.
3. Click **Predict & push** to compare the learned prediction with the simulator outcome.
4. Click **Find safer push** to compare candidate actions, then test the selected push.

Choose between a fragile warehouse box, a six-box warehouse challenge, a robot braking on a slippery floor, a conveyor approaching a blockage, drone landing, a fragile-package gripper, and a water tank. Each scenario has a separately trained neural network and a distinct simplified rule. Scores and failure detection counts are shown for the selected scenario. The six-box challenge can compare your selected speed with the model-selected action; the boxes are illustrative, not individually simulated physics objects.

The models train locally from simulated examples. Animations illustrate the scenarios rather than calculating physical motion. The demo does not model real robot dynamics, use reinforcement learning, or provide real-world safety guarantees. Accuracy applies only to the generated test distribution.
