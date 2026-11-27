import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Platform, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface Heart3D {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  vx: number;
  vy: number;
  vRotX: number;
  vRotY: number;
  scale: number;
  color: string;
  size: number;
}

export const Romantic3DScene: React.FC<{ interactive?: boolean }> = ({
  interactive = true,
}) => {
  const canvasRef = useRef<any>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || SCREEN_WIDTH);
    let height = (canvas.height = canvas.parentElement?.clientHeight || SCREEN_HEIGHT);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    // Generate 3D Hearts in 3D coordinate space (-width/2 to width/2, -height/2 to height/2, depth 100 to 800)
    const hearts: Heart3D[] = [];
    const colors = ['#FF75A9', '#E94D91', '#B69CFF', '#FFD5E5', '#FF9E64'];

    for (let i = 0; i < 22; i++) {
      hearts.push({
        x: (Math.random() - 0.5) * width,
        y: (Math.random() - 0.5) * height,
        z: Math.random() * 600 + 100,
        rotX: Math.random() * Math.PI * 2,
        rotY: Math.random() * Math.PI * 2,
        rotZ: (Math.random() - 0.5) * 0.5,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -Math.random() * 0.8 - 0.4,
        vRotX: (Math.random() - 0.5) * 0.03,
        vRotY: (Math.random() - 0.5) * 0.03,
        scale: Math.random() * 0.4 + 0.6,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 16 + 18,
      });
    }

    // Interactive mouse / touch tracking
    let targetRotY = 0;
    let targetRotX = 0;
    const handlePointerMove = (e: any) => {
      const clientX = e.clientX || (e.touches && e.touches[0]?.clientX) || width / 2;
      const clientY = e.clientY || (e.touches && e.touches[0]?.clientY) || height / 2;
      targetRotY = ((clientX / width) - 0.5) * 0.6;
      targetRotX = ((clientY / height) - 0.5) * 0.4;
    };

    if (interactive && typeof window !== 'undefined') {
      window.addEventListener('mousemove', handlePointerMove);
      window.addEventListener('touchmove', handlePointerMove);
    }

    const fov = 400; // 3D Camera Field of View

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Sort hearts by depth (Painter's algorithm)
      hearts.sort((a, b) => b.z - a.z);

      for (const h of hearts) {
        // Move heart
        h.x += h.vx;
        h.y += h.vy;
        h.rotX += h.vRotX;
        h.rotY += h.vRotY;

        // Reset if floated above screen
        if (h.y < -height / 2 - 50) {
          h.y = height / 2 + 50;
          h.x = (Math.random() - 0.5) * width;
          h.z = Math.random() * 600 + 100;
        }

        // 3D Perspective Projection
        const effectiveZ = h.z;
        const perspective = fov / (fov + effectiveZ);
        const projX = width / 2 + (h.x + targetRotY * 120) * perspective;
        const projY = height / 2 + (h.y + targetRotX * 120) * perspective;
        const projSize = h.size * perspective * h.scale;

        if (perspective > 0 && projX > -50 && projX < width + 50 && projY > -50 && projY < height + 50) {
          ctx.save();
          ctx.translate(projX, projY);
          ctx.rotate(h.rotZ);

          // 3D depth scaling along X
          const cosY = Math.cos(h.rotY);
          ctx.scale(Math.abs(cosY) * 0.8 + 0.2, 1);

          // 3D Shading & Specular Glow
          const alpha = Math.min(1, Math.max(0.15, perspective * 1.2));
          ctx.globalAlpha = alpha;
          ctx.shadowColor = h.color;
          ctx.shadowBlur = 12 * perspective;

          // Draw Heart Shape
          ctx.fillStyle = h.color;
          ctx.beginPath();
          const topCurveHeight = projSize * 0.3;
          ctx.moveTo(0, topCurveHeight);
          ctx.bezierCurveTo(0, 0, -projSize / 2, 0, -projSize / 2, topCurveHeight);
          ctx.bezierCurveTo(
            -projSize / 2,
            (projSize + topCurveHeight) / 2,
            0,
            (projSize + topCurveHeight) / 1.5,
            0,
            projSize
          );
          ctx.bezierCurveTo(
            0,
            (projSize + topCurveHeight) / 1.5,
            projSize / 2,
            (projSize + topCurveHeight) / 2,
            projSize / 2,
            topCurveHeight
          );
          ctx.bezierCurveTo(projSize / 2, 0, 0, 0, 0, topCurveHeight);
          ctx.closePath();
          ctx.fill();

          // 3D Specular Highlight
          ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.beginPath();
          ctx.arc(-projSize * 0.2, topCurveHeight * 0.8, projSize * 0.12, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      if (interactive && typeof window !== 'undefined') {
        window.removeEventListener('mousemove', handlePointerMove);
        window.removeEventListener('touchmove', handlePointerMove);
      }
    };
  }, [interactive]);

  if (Platform.OS !== 'web') {
    return null;
  }

  return (
    <View style={styles.container} pointerEvents="none">
      <canvas ref={canvasRef} style={styles.canvas as any} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
    pointerEvents: 'none',
  },
  canvas: {
    width: '100%',
    height: '100%',
  },
});
