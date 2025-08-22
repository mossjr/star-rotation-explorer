# 3D Flat Earth Scene - Star Rotation Explorer

A Three.js-based 3D scene featuring a flat earth disc, spherical earth toggle, synchronized rotating crosses, and full 6DOF space flight controls.

## Features

### 🌍 Earth Visualization
- **Flat Earth Disc**: Custom flat earth map with ice wall and continents
- **Spherical Earth**: Realistic satellite Earth texture
- **Toggle Control**: Press `T` to switch between flat and spherical earth views
- **World Scaling**: Adjust the scale of the entire world (0.1x to 5x)

### ✝️ Synchronized Crosses
- **Three Crosses**: Two white crosses (above/below) and one massive red cross
- **Synchronized Rotation**: All crosses rotate at the same speed
- **Speed Control**: Adjustable rotation speed (0-10)
- **Tall Red Cross**: Massive semi-transparent red cross spanning the scene (toggle with `G`)

### 🚀 6DOF Space Flight Controls
- **Full Movement**: WASD for forward/backward/left/right
- **Vertical Movement**: Space (up) and Shift (down)
- **Mouse Look**: Click and drag for pitch and yaw
- **Roll Control**: Q (roll left) and E (roll right)
- **Movement Speed**: Adjustable movement speed (0.1x to 2x)
- **Reset Position**: Press `R` to return to starting position

### 🎮 Interactive Controls
- **Camera Scale (FOV)**: Adjust field of view (30° to 120°)
- **World Scale**: Scale the entire world (0.1x to 5x)
- **Movement Speed**: Control movement velocity (0.1x to 2x)
- **Cross Speed**: Control cross rotation speed (0-10)

### 🌌 Environment
- **Grid Skybox**: Dark grid pattern for spatial orientation
- **Enhanced Lighting**: Multiple light sources for better visibility
- **Responsive Design**: Adapts to window resizing

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/mossjr/star-rotation-explorer.git
   cd star-rotation-explorer
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Add required texture files**:
   Place the following files in the root directory:
   - `Flat_earth.png` - Flat earth map texture
   - `ojwD8.jpg` - Spherical earth satellite texture
   - `paper8-01.jpg` - Grid skybox texture

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to `http://localhost:5173` (or the URL shown in the terminal)

### Build for Production

To create a production build:
```bash
npm run build
```

## Controls Reference

### Movement
- **W** - Move backward (inverted)
- **S** - Move forward (inverted)
- **A** - Move right (inverted)
- **D** - Move left (inverted)
- **Space** - Move up
- **Shift** - Move down
- **Mouse** - Look around (click and drag)

### Rotation
- **Q** - Roll left
- **E** - Roll right

### Special Actions
- **R** - Reset to starting position
- **T** - Toggle between flat earth and spherical earth
- **G** - Toggle tall red cross

### UI Controls
- **Cross Speed** - Adjust rotation speed of all crosses
- **Camera Scale (FOV)** - Adjust field of view
- **World Scale** - Scale the entire world
- **Movement Speed** - Adjust movement velocity

## File Structure

```
star-rotation-explorer/
├── index.html          # Main HTML file
├── main.js             # Three.js scene and controls
├── package.json        # Project dependencies
├── README.md           # This file
├── Flat_earth.png      # Flat earth texture
├── ojwD8.jpg          # Spherical earth texture
└── paper8-01.jpg      # Grid skybox texture
```

## Technologies Used

- **Three.js** - 3D graphics library
- **Vite** - Build tool and development server
- **Vanilla JavaScript** - No framework dependencies

## Features in Detail

### Flat Earth Mode
- Custom flat earth map with realistic continents
- Antarctic ice wall around the perimeter
- Navigation grid with latitude and longitude lines
- Ocean and land mass representations

### Spherical Earth Mode
- High-resolution satellite Earth texture
- Realistic globe representation
- Proper spherical mapping

### Cross System
- **Upper Cross**: White cross positioned above the earth
- **Lower Cross**: White cross positioned below the earth
- **Tall Red Cross**: Massive semi-transparent red cross spanning the scene
- All crosses rotate in perfect synchronization

### Space Flight Controls
- True 6DOF (six degrees of freedom) movement
- Quaternion-based rotation for smooth, gimbal-lock-free movement
- Mouse look relative to current orientation
- Momentum-based movement with damping

## Development

### Adding New Features
- Modify `main.js` for scene changes
- Update `index.html` for UI changes
- Add new textures to the root directory

### Customization
- Adjust cross dimensions in the geometry definitions
- Modify lighting setup for different atmospheres
- Change movement speeds and sensitivities
- Add new interactive elements

## License

MIT License - see LICENSE file for details

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For issues and questions, please open an issue on the GitHub repository.

---

**Note**: This project is for educational and entertainment purposes. The flat earth representation is a creative visualization and not intended to represent actual geographical concepts.
