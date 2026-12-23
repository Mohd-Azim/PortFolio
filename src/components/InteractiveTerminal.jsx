import { useEffect, useState, useRef } from 'react'

const SCRIPT = [
  { type: 'input', text: 'mvn test' },
  { type: 'output', text: 'Illustrative command only; no build is executed.' },
  { type: 'input', text: 'java -version' },
  { type: 'output', text: 'Runtime version depends on the project configuration.' },
  { type: 'input', text: 'git status' },
  { type: 'output', text: 'This simulated terminal is a visual demo, not a live system.' },
  { type: 'input', text: 'clear' },
]

export default function InteractiveTerminal() {
  const [displayedLines, setDisplayedLines] = useState([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isPaused, setIsPaused] = useState(false)
  const terminalBodyRef = useRef(null)
  
  // Track typing state locally to avoid state delay racing
  const typingTimerRef = useRef(null)
  const outputTimerRef = useRef(null)

  // Autoscroll logic (only scrolls the terminal container, not the browser window)
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight
    }
  }, [displayedLines, typedText])

  useEffect(() => {
    if (isPaused) {
      // Clear timers to hold printing on hover
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current)
      if (outputTimerRef.current) clearTimeout(outputTimerRef.current)
      return
    }

    const runScript = () => {
      // Loop cycle restart check
      if (currentIdx >= SCRIPT.length) {
        setDisplayedLines([])
        setCurrentIdx(0)
        setTypedText('')
        return
      }

      const item = SCRIPT[currentIdx]

      if (item.type === 'input') {
        // Handle input typing
        if (item.text === 'clear') {
          // Special clean up execution
          setTypedText('clear')
          outputTimerRef.current = setTimeout(() => {
            setDisplayedLines([])
            setTypedText('')
            setCurrentIdx(0)
          }, 800)
          return
        }

        let charIndex = 0
        const textToType = item.text

        const typeChar = () => {
          if (isPaused) return
          
          if (charIndex <= textToType.length) {
            setTypedText(textToType.substring(0, charIndex))
            charIndex++
            typingTimerRef.current = setTimeout(typeChar, 40)
          } else {
            // Typing complete, add line and move forward
            setDisplayedLines((prev) => [...prev, { type: 'input', text: textToType }])
            setTypedText('')
            setCurrentIdx((idx) => idx + 1)
          }
        }
        typeChar()
      } else {
        // Handle log/output rendering with specified delay
        outputTimerRef.current = setTimeout(() => {
          setDisplayedLines((prev) => [...prev, { type: 'output', text: item.text }])
          setCurrentIdx((idx) => idx + 1)
        }, item.delay || 100)
      }
    }

    runScript()

    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current)
      if (outputTimerRef.current) clearTimeout(outputTimerRef.current)
    }
  }, [currentIdx, isPaused])

  return (
    <div 
      className="overflow-hidden rounded-lg shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] border border-zinc-800"
      style={{ backgroundColor: '#000000' }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3 select-none" style={{ backgroundColor: '#121212' }}>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
          <div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <div className="h-3 w-3 rounded-full bg-[#27c93f]" />
          <span className="ml-2 font-mono text-xs text-zinc-400 font-medium">
            bash — azim@demo-backend
          </span>
        </div>
        <div className="flex items-center gap-2">
          {isPaused ? (
            <span className="text-[10px] text-yellow-400 font-semibold font-mono bg-yellow-500/10 border border-yellow-500/20 px-2 py-0.5 rounded">
              ❚❚ PAUSED
            </span>
          ) : (
            <span className="text-[10px] text-emerald-400 font-semibold font-mono bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
              ● SIMULATED
            </span>
          )}
        </div>
      </div>

      {/* Terminal Output Stream */}
      <div 
        ref={terminalBodyRef}
        className="p-4 sm:p-6 font-mono text-xs leading-relaxed overflow-y-auto h-[240px] sm:h-[350px] scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent antialiased"
        style={{ backgroundColor: '#000000' }}
      >
        <div className="space-y-1">
          {displayedLines.map((line, idx) => (
            <div key={idx} className="whitespace-pre-wrap">
              {line.type === 'input' ? (
                <div>
                  <span className="text-emerald-500 font-semibold">azim@demo-backend:~$</span>{' '}
                  <span className="text-white font-semibold">{line.text}</span>
                </div>
              ) : (
                <div className="text-zinc-200">{line.text}</div>
              )}
            </div>
          ))}

          {/* Current input line details (rendered character-by-character) */}
          {!isPaused && SCRIPT[currentIdx]?.type === 'input' && (
            <div className="whitespace-pre-wrap">
              <span className="text-emerald-500 font-semibold">azim@demo-backend:~$</span>{' '}
              <span className="text-white font-semibold">{typedText}</span>
              <span className="w-1.5 h-3.5 ml-0.5 bg-primary animate-pulse inline-block align-middle" />
            </div>
          )}
        </div>
      </div>
      
      {/* Visual background ambient glow behind terminal */}
      <div className="absolute -inset-4 -z-10 rounded-2xl blur-3xl opacity-20 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(30,120,200,0.25), rgba(100,60,180,0.2), rgba(30,120,200,0.25))' }} />
    </div>
  )
}
