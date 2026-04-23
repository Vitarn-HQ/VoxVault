import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, Shield, CheckCircle, XCircle, Lock, Unlock, Fingerprint, AlertTriangle, Play, Square } from 'lucide-react'

function App() {
  const [isRecording, setIsRecording] = useState(false)
  const [authStatus, setAuthStatus] = useState('idle') // idle, processing, success, failed
  const [confidence, setConfidence] = useState(0)
  const [voiceprint, setVoiceprint] = useState([])

  const startRecording = () => {
    setIsRecording(true)
    setAuthStatus('processing')
    
    // Simulate voice analysis
    setTimeout(() => {
      const success = Math.random() > 0.3
      setAuthStatus(success ? 'success' : 'failed')
      setConfidence(Math.floor(Math.random() * 20) + 80)
      
      // Generate simulated voiceprint data
      const data = Array.from({ length: 50 }, () => Math.random() * 100)
      setVoiceprint(data)
    }, 2000)
  }

  const stopRecording = () => {
    setIsRecording(false)
    setAuthStatus('idle')
  }

  const resetAuth = () => {
    setAuthStatus('idle')
    setVoiceprint([])
    setConfidence(0)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent mb-4"
          >
            VoxVault
          </motion.h1>
          <p className="text-gray-400 text-lg">Voice-Biometric Authentication System</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-400" />
                Authentication
              </h2>
              
              <div className="text-center mb-6">
                <motion.div
                  animate={{ 
                    scale: isRecording ? [1, 1.1, 1] : 1,
                    rotate: isRecording ? 360 : 0
                  }}
                  transition={{ 
                    scale: { duration: 0.5, repeat: isRecording ? Infinity : 0 },
                    rotate: { duration: 2, repeat: isRecording ? Infinity : 0, ease: "linear" }
                  }}
                  className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-4"
                >
                  <Mic className="w-16 h-16 text-white" />
                </motion.div>
                
                <AnimatePresence mode="wait">
                  {authStatus === 'idle' && (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <p className="text-gray-400 mb-4">Click to start voice authentication</p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={startRecording}
                        className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl font-semibold flex items-center gap-2 mx-auto hover:from-emerald-600 hover:to-teal-600 transition-all"
                      >
                        <Play className="w-5 h-5" />
                        Start Recording
                      </motion.button>
                    </motion.div>
                  )}
                  
                  {authStatus === 'processing' && (
                    <motion.div
                      key="processing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <p className="text-emerald-400 mb-4">Analyzing voice pattern...</p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={stopRecording}
                        className="px-8 py-3 bg-red-500 rounded-xl font-semibold flex items-center gap-2 mx-auto hover:bg-red-600 transition-all"
                      >
                        <Square className="w-5 h-5" />
                        Stop
                      </motion.button>
                    </motion.div>
                  )}
                  
                  {authStatus === 'success' && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-400" />
                      <p className="text-green-400 font-semibold mb-2">Authentication Successful</p>
                      <p className="text-gray-400 text-sm mb-4">Confidence: {confidence}%</p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={resetAuth}
                        className="px-8 py-3 bg-white/10 rounded-xl font-semibold flex items-center gap-2 mx-auto hover:bg-white/20 transition-all"
                      >
                        Try Again
                      </motion.button>
                    </motion.div>
                  )}
                  
                  {authStatus === 'failed' && (
                    <motion.div
                      key="failed"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <XCircle className="w-16 h-16 mx-auto mb-4 text-red-400" />
                      <p className="text-red-400 font-semibold mb-2">Authentication Failed</p>
                      <p className="text-gray-400 text-sm mb-4">Voice pattern not recognized</p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={resetAuth}
                        className="px-8 py-3 bg-white/10 rounded-xl font-semibold flex items-center gap-2 mx-auto hover:bg-white/20 transition-all"
                      >
                        Try Again
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Fingerprint className="w-5 h-5 text-emerald-400" />
                Security Status
              </h2>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Encryption</span>
                  </div>
                  <span className="text-green-400 text-sm">AES-256</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Anti-Spoofing</span>
                  </div>
                  <span className="text-green-400 text-sm">Active</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Fingerprint className="w-4 h-4 text-green-400" />
                    <span className="text-sm">Liveness Detection</span>
                  </div>
                  <span className="text-green-400 text-sm">Enabled</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Fingerprint className="w-5 h-5 text-emerald-400" />
                Voiceprint Analysis
              </h2>

              <div className="space-y-6">
                <div className="h-48 bg-slate-900/50 rounded-xl border border-white/10 relative overflow-hidden">
                  <svg className="w-full h-full" viewBox="0 0 600 200">
                    <defs>
                      <linearGradient id="voiceGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
                        <stop offset="50%" stopColor="#10b981" stopOpacity="1" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d={`M 0 100 ${voiceprint.map((y, i) => `L ${i * 12} ${100 + (y - 50)}`).join(' ')}`}
                      stroke="url(#voiceGradient)"
                      strokeWidth="2"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                    />
                  </svg>
                  {voiceprint.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                      <div className="text-center">
                        <Mic className="w-12 h-12 mx-auto mb-2 opacity-30" />
                        <p>Record voice to see analysis</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="text-sm text-gray-400 mb-1">Pitch</div>
                    <div className="font-semibold text-emerald-400">{voiceprint.length > 0 ? '142 Hz' : '--'}</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="text-sm text-gray-400 mb-1">Timbre</div>
                    <div className="font-semibold text-teal-400">{voiceprint.length > 0 ? '0.73' : '--'}</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="text-sm text-gray-400 mb-1">Cadence</div>
                    <div className="font-semibold text-cyan-400">{voiceprint.length > 0 ? '1.2s' : '--'}</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="text-sm text-gray-400 mb-1">Duration</div>
                    <div className="font-semibold text-green-400">{voiceprint.length > 0 ? '3.4s' : '--'}</div>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-400" />
                    Security Features
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                      <div className="font-medium mb-1">Liveness Detection</div>
                      <div className="text-sm text-gray-400">Prevents playback attacks using audio analysis</div>
                    </div>
                    <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                      <div className="font-medium mb-1">Anti-Spoofing</div>
                      <div className="text-sm text-gray-400">Detects synthetic voice and AI-generated audio</div>
                    </div>
                    <div className="p-4 bg-purple-500/10 rounded-xl border border-purple-500/20">
                      <div className="font-medium mb-1">Multi-Factor Analysis</div>
                      <div className="text-sm text-gray-400">Combines multiple vocal characteristics for accuracy</div>
                    </div>
                    <div className="p-4 bg-pink-500/10 rounded-xl border border-pink-500/20">
                      <div className="font-medium mb-1">Continuous Authentication</div>
                      <div className="text-sm text-gray-400">Ongoing verification during active sessions</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-emerald-400">{confidence}%</div>
            <div className="text-gray-400 text-sm">Match Confidence</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-teal-400">AI</div>
            <div className="text-gray-400 text-sm">Neural Network</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-cyan-400">0.3s</div>
            <div className="text-gray-400 text-sm">Response Time</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-green-400">99.9%</div>
            <div className="text-gray-400 text-sm">Accuracy</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
