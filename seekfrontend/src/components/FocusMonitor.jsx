import React, { useRef, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import * as faceapi from '@vladmandic/face-api';
import { ShieldAlert } from 'lucide-react';

const FocusMonitor = () => {
  const location = useLocation();
  const videoRef = useRef(null);
  const [isModelsLoaded, setIsModelsLoaded] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  
  const closedEyesStartTimeRef = useRef(null);
  const isPlayingSirenRef = useRef(false);
  const audioCtxRef = useRef(null);
  const sirenIntervalRef = useRef(null);
  const popupTimeoutRef = useRef(null);
  
  const SLEEP_THRESHOLD = 3000; // 3 seconds
  const EAR_THRESHOLD = 0.28; // Standard threshold

  const isActiveRoute = location.pathname.startsWith('/topic/') || location.pathname.startsWith('/quiz/');

  // Load models on mount
  useEffect(() => {
    const loadModels = async () => {
      try {
        const MODEL_URL = '/models';
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        ]);
        setIsModelsLoaded(true);
      } catch (err) {
        console.error("Failed to load face-api models", err);
      }
    };
    loadModels();
  }, []);

  // Manage camera based on route
  useEffect(() => {
    let stream = null;

    const startCamera = async () => {
      if (!isModelsLoaded || !isActiveRoute) return;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setIsCameraActive(true);
        }
      } catch (err) {
        console.error("Camera error:", err);
      }
    };

    const stopCamera = () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
      setIsCameraActive(false);
      stopSiren();
      setShowPopup(false);
      if (popupTimeoutRef.current) clearTimeout(popupTimeoutRef.current);
    };

    if (isActiveRoute && isModelsLoaded) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isActiveRoute, isModelsLoaded]);

  // AudioContext Siren
  const playSiren = () => {
    if (isPlayingSirenRef.current) return;
    isPlayingSirenRef.current = true;
    
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    let high = true;
    sirenIntervalRef.current = setInterval(() => {
      const osc = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();
      osc.type = 'square';
      osc.frequency.value = high ? 800 : 400;
      high = !high;
      
      osc.connect(gain);
      gain.connect(audioCtxRef.current.destination);
      
      gain.gain.setValueAtTime(0.5, audioCtxRef.current.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtxRef.current.currentTime + 0.4);
      
      osc.start(audioCtxRef.current.currentTime);
      osc.stop(audioCtxRef.current.currentTime + 0.4);
    }, 400);
  };

  const stopSiren = () => {
    isPlayingSirenRef.current = false;
    if (sirenIntervalRef.current) {
      clearInterval(sirenIntervalRef.current);
    }
  };

  const getEuclideanDistance = (p1, p2) => {
    return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
  };

  const calculateEAR = (eye) => {
    const p1_p5 = getEuclideanDistance(eye[1], eye[5]);
    const p2_p4 = getEuclideanDistance(eye[2], eye[4]);
    const p0_p3 = getEuclideanDistance(eye[0], eye[3]);
    return (p1_p5 + p2_p4) / (2.0 * p0_p3);
  };

  const handleVideoPlay = () => {
    const loop = setInterval(async () => {
      if (!videoRef.current || !isCameraActive || !isActiveRoute) {
        clearInterval(loop);
        return;
      }

      if (showPopup || hasTriggered) return; // Don't process while popup is showing or if already triggered once

      const detection = await faceapi.detectSingleFace(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions()
      ).withFaceLandmarks();

      if (detection) {
        const landmarks = detection.landmarks;
        const leftEye = landmarks.getLeftEye();
        const rightEye = landmarks.getRightEye();

        const leftEAR = calculateEAR(leftEye);
        const rightEAR = calculateEAR(rightEye);
        const avgEAR = (leftEAR + rightEAR) / 2;

        if (avgEAR < EAR_THRESHOLD) {
          // Eyes are closed
          if (!closedEyesStartTimeRef.current) {
            closedEyesStartTimeRef.current = Date.now();
          } else {
            const closedDuration = Date.now() - closedEyesStartTimeRef.current;
            if (closedDuration >= SLEEP_THRESHOLD) {
              triggerWakeUp();
            }
          }
        } else {
          // Eyes are open
          closedEyesStartTimeRef.current = null;
        }
      }
    }, 200);
  };

  const triggerWakeUp = () => {
    setShowPopup(true);
    setHasTriggered(true); // Ensure it only triggers once per session
    playSiren();
    closedEyesStartTimeRef.current = null; // reset

    // Hide popup and stop siren after 10 seconds
    if (popupTimeoutRef.current) clearTimeout(popupTimeoutRef.current);
    popupTimeoutRef.current = setTimeout(() => {
      setShowPopup(false);
      stopSiren();
    }, 10000);
  };

  const handleDismissAlarm = () => {
    setShowPopup(false);
    stopSiren();
    if (popupTimeoutRef.current) clearTimeout(popupTimeoutRef.current);
  };

  // If not on an active route, render absolutely nothing
  if (!isActiveRoute) return null;

  return (
    <>
      {/* Invisible Video Element */}
      <video 
        ref={videoRef}
        onPlay={handleVideoPlay}
        autoPlay
        muted
        playsInline
        style={{ display: 'none' }}
      />
      
      {/* 10-Second Popup overlay */}
      {showPopup && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 9999,
          animation: 'fadeIn 0.3s ease'
        }}>
          <div style={{
            background: 'var(--surface-color)',
            border: '2px solid var(--danger-color)',
            padding: '2rem 1.5rem',
            borderRadius: '20px',
            textAlign: 'center',
            maxWidth: '90%',
            width: '320px',
            boxShadow: '0 0 40px rgba(239, 68, 68, 0.4)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '15px'
          }}>
            <ShieldAlert size={48} color="var(--danger-color)" className="animate-pulse-subtle" />
            <h1 style={{ color: 'var(--danger-color)', fontSize: '1.5rem', margin: 0 }}>WAKE UP!</h1>
            <p style={{ color: 'var(--text-primary)', fontSize: '1rem', lineHeight: 1.4 }}>
              You seem tired. Take a 15-minute nap, sleep well, and study fresh later!
            </p>
            <button 
              onClick={handleDismissAlarm}
              style={{
                marginTop: '15px',
                padding: '12px 24px',
                backgroundColor: 'var(--danger-color)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                width: '100%'
              }}
            >
              Stop Alarm
            </button>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '5px' }}>
              (Or wait 10 seconds to auto-close)
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default FocusMonitor;
