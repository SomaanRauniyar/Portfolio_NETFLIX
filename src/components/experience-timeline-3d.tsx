'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { Experience } from '@/lib/types';

interface ExperienceTimeline3DProps {
  experiences: Experience[];
  onNodeClick: (experience: Experience) => void;
}

const colorMapping: { [key: string]: THREE.Color } = {
  blue: new THREE.Color(0x00c8ff),    // Electric Blue
  gold: new THREE.Color(0xffd700),    // Gold
  green: new THREE.Color(0x39ff14),  // Neon Green
};

export const ExperienceTimeline3D = ({ experiences, onNodeClick }: ExperienceTimeline3DProps) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current || !tooltipRef.current) return;
    const currentMount = mountRef.current;
    const currentTooltip = tooltipRef.current;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 1, 12);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight.position.set(5, 5, 10);
    scene.add(directionalLight);
    
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(0, 2, 5);
    scene.add(pointLight);


    // Create Spheres and Lines
    const sphereGeometry = new THREE.SphereGeometry(0.35, 32, 32);
    
    const spheres: THREE.Mesh[] = [];
    const points: THREE.Vector3[] = [];
    const experienceMap = new WeakMap<THREE.Object3D, Experience>();

    const totalWidth = 14;
    const stepX = totalWidth / (experiences.length - 1);
    const sortedExperiences = [...experiences].sort((a, b) => new Date(a.duration.split('–')[0].trim()).getFullYear() - new Date(b.duration.split('–')[0].trim()).getFullYear());


    sortedExperiences.forEach((exp, index) => {
      const nodeColor = colorMapping[exp.color || 'blue'];
      const material = new THREE.MeshStandardMaterial({ 
        color: nodeColor, 
        roughness: 0.3, 
        metalness: 0.7,
        emissive: nodeColor,
        emissiveIntensity: 0.5
      });

      const sphere = new THREE.Mesh(sphereGeometry, material);
      const x = -totalWidth / 2 + index * stepX;
      const y = index % 2 === 0 ? 1 : -1;
      const z = 0;
      sphere.position.set(x, y, z);
      
      scene.add(sphere);
      spheres.push(sphere);
      points.push(sphere.position);
      
      experienceMap.set(sphere, exp);
    });

    // Create Glowing Line
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x00c8ff, linewidth: 2 });
    const tubeGeometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 64, 0.03, 8, false);
    const tubeMaterial = new THREE.MeshBasicMaterial({
        color: 0x00c8ff,
        transparent: true,
        opacity: 0.7,
        side: THREE.DoubleSide
    });
    const tube = new THREE.Mesh(tubeGeometry, tubeMaterial);
    scene.add(tube);
    

    // Particles for background
    const particlesCount = 5000;
    const positions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 30;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 10;
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        color: 0x4d4d4d,
        size: 0.02,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particleSystem);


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

      // Subtle camera movement
      camera.position.x = Math.sin(elapsedTime * 0.08) * 0.7;
      camera.position.y = Math.cos(elapsedTime * 0.05) * 0.5 + 1;
      camera.lookAt(0,0,0);

      // Pulsating spheres
      spheres.forEach(sphere => {
        const sphereMaterial = (sphere.material as THREE.MeshStandardMaterial);
        sphereMaterial.emissiveIntensity = Math.sin(elapsedTime * 3 + sphere.position.x) * 0.5 + 1;
      });

      // Animate background particles
      particleSystem.rotation.y = elapsedTime * 0.01;


      // Raycasting
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(spheres);

      if (intersects.length > 0) {
        if (intersected !== intersects[0].object) {
            if (intersected) {
              (intersected as THREE.Mesh).scale.set(1, 1, 1);
            }
            intersected = intersects[0].object;
            (intersected as THREE.Mesh).scale.set(1.4, 1.4, 1.4);
            
            const exp = experienceMap.get(intersected);
            if (exp) {
                currentTooltip.style.display = 'block';
                currentTooltip.innerHTML = `${exp.title} <br/> <span class="font-bold text-primary">${exp.keyMetric}</span>`;
            }
        }

        const screenPosition = intersects[0].point.clone().project(camera);
        const rect = renderer.domElement.getBoundingClientRect();
        currentTooltip.style.left = `${((screenPosition.x + 1) / 2) * rect.width + rect.left}px`;
        currentTooltip.style.top = `${(-(screenPosition.y - 1) / 2) * rect.height + rect.top - 40}px`;
        
        document.body.style.cursor = 'pointer';

      } else {
         if (intersected) {
            (intersected as THREE.Mesh).scale.set(1, 1, 1);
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
        <div ref={tooltipRef} className="absolute bg-card/90 text-white text-sm text-center px-3 py-2 rounded-md pointer-events-none transform -translate-x-1/2" style={{ display: 'none' }}></div>
    </div>
  );
};
