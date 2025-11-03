'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { Experience } from '@/lib/types';

interface ExperienceTimeline3DProps {
  experiences: Experience[];
  onNodeClick: (experience: Experience) => void;
}

export const ExperienceTimeline3D = ({ experiences, onNodeClick }: ExperienceTimeline3DProps) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current || !tooltipRef.current) return;
    const currentMount = mountRef.current;
    const currentTooltip = tooltipRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 10;
    camera.position.y = 1;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Create Spheres and Lines
    const sphereGeometry = new THREE.SphereGeometry(0.3, 32, 32);
    const primaryMaterial = new THREE.MeshStandardMaterial({ color: 0xe50914, roughness: 0.4, metalness: 0.6 });
    const hoverMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, metalness: 0.8 });

    const spheres: THREE.Mesh[] = [];
    const points: THREE.Vector3[] = [];
    const experienceMap = new WeakMap<THREE.Object3D, Experience>();

    const totalWidth = 12;
    const stepX = totalWidth / (experiences.length - 1);

    experiences.forEach((exp, index) => {
      const sphere = new THREE.Mesh(sphereGeometry, primaryMaterial.clone());
      const x = -totalWidth / 2 + index * stepX;
      const y = index % 2 === 0 ? 0 : -1.5;
      const z = 0;
      sphere.position.set(x, y, z);
      
      scene.add(sphere);
      spheres.push(sphere);
      points.push(sphere.position);
      
      experienceMap.set(sphere, exp);
    });

    // Create Lines
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x404040, linewidth: 2 });
    const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(lineGeometry, lineMaterial);
    scene.add(line);

    // Raycaster for interactivity
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let intersected: THREE.Object3D | null = null;

    const onMouseMove = (event: MouseEvent) => {
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onClick = () => {
        if (intersected) {
            const exp = experienceMap.get(intersected);
            if (exp) {
                onNodeClick(exp);
            }
        }
    }

    currentMount.addEventListener('mousemove', onMouseMove);
    currentMount.addEventListener('click', onClick);


    // Animation loop
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Update camera position slightly for subtle movement
      camera.position.x = Math.sin(elapsedTime * 0.1) * 0.5;

      // Raycasting
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(spheres);

      if (intersects.length > 0) {
        if (intersected !== intersects[0].object) {
            if (intersected) {
                (intersected as THREE.Mesh).material = primaryMaterial;
            }
            intersected = intersects[0].object;
            (intersected as THREE.Mesh).material = hoverMaterial;
            
            const exp = experienceMap.get(intersected);
            if (exp) {
                currentTooltip.style.display = 'block';
                currentTooltip.textContent = exp.year.toString();
            }
        }

        const screenPosition = intersects[0].point.clone().project(camera);
        const rect = renderer.domElement.getBoundingClientRect();
        currentTooltip.style.left = `${((screenPosition.x + 1) / 2) * rect.width + rect.left}px`;
        currentTooltip.style.top = `${(-(screenPosition.y - 1) / 2) * rect.height + rect.top - 30}px`;
        
        document.body.style.cursor = 'pointer';

      } else {
         if (intersected) {
            (intersected as THREE.Mesh).material = primaryMaterial;
         }
         intersected = null;
         currentTooltip.style.display = 'none';
         document.body.style.cursor = 'default';
      }

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // Handle resize
    const handleResize = () => {
        if (!currentMount) return;
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      currentMount.removeEventListener('mousemove', onMouseMove);
      currentMount.removeEventListener('click', onClick);
      if(currentMount && renderer.domElement){
          currentMount.removeChild(renderer.domElement);
      }
      document.body.style.cursor = 'default';
    };
  }, [experiences, onNodeClick]);

  return (
    <div className='w-full h-full relative'>
        <div ref={mountRef} className="w-full h-full" />
        <div ref={tooltipRef} className="absolute bg-black/70 text-white text-sm px-2 py-1 rounded-md pointer-events-none transform -translate-x-1/2" style={{ display: 'none' }}></div>
    </div>
  );
};
