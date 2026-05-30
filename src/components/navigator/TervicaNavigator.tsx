'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Compass, X, Send, Loader2 } from 'lucide-react'

interface Message {
  role: 'assistant' | 'user'
  content: string
}

export function TervicaNavigator() {
  const t = useTranslations('navigator')
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('[data-navigator-trigger]')) {
        setOpen(true)
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: 'assistant', content: t('greeting') }])
    }
  }, [open])

  const sendMessage = async () => {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)

    try {
      const res = await fetch('/api/navigator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, { role: 'user', content: userMsg }],
        }),
      })
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }])
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Entschuldigung, es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.',
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Floating button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all"
            style={{ background: '#c8a05a', color: '#0a0905' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#e8c878' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#c8a05a' }}
          >
            <Compass size={22} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 right-6 z-50 w-96 h-[560px] rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            style={{ background: '#13100a', border: '1px solid rgba(200,160,90,0.2)' }}
          >
            {/* Header */}
            <div className="px-5 py-4 flex items-center justify-between" style={{ background: 'rgba(200,160,90,0.08)', borderBottom: '1px solid rgba(200,160,90,0.15)' }}>
              <div className="flex items-center gap-3">
                <Compass size={18} style={{ color: '#c8a05a' }} />
                <div>
                  <div className="font-medium text-sm" style={{ color: '#f5f0e8' }}>{t('title')}</div>
                  <div className="text-xs" style={{ color: 'rgba(200,160,90,0.6)' }}>Tervica · AI-Assistent</div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="transition-colors"
                style={{ color: 'rgba(245,240,232,0.4)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#f5f0e8' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(245,240,232,0.4)' }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className="max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed"
                    style={msg.role === 'user'
                      ? { background: 'rgba(200,160,90,0.2)', color: '#f5f0e8', borderBottomRightRadius: '4px', border: '1px solid rgba(200,160,90,0.3)' }
                      : { background: 'rgba(30,24,16,0.8)', color: 'rgba(245,240,232,0.8)', borderBottomLeftRadius: '4px', border: '1px solid rgba(200,160,90,0.08)' }
                    }
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm px-4 py-3" style={{ background: 'rgba(30,24,16,0.8)', border: '1px solid rgba(200,160,90,0.08)' }}>
                    <Loader2 size={14} className="animate-spin" style={{ color: '#c8a05a' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4" style={{ borderTop: '1px solid rgba(200,160,90,0.1)' }}>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder={t('placeholder')}
                  className="flex-1 rounded-xl px-4 py-2.5 text-sm outline-none transition-colors"
                  style={{
                    background: 'rgba(30,24,16,0.8)',
                    border: '1px solid rgba(200,160,90,0.15)',
                    color: '#f5f0e8',
                  }}
                  onFocus={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(200,160,90,0.4)' }}
                  onBlur={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(200,160,90,0.15)' }}
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || loading}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all disabled:opacity-40"
                  style={{ background: '#c8a05a', color: '#0a0905' }}
                  onMouseEnter={e => { if (!loading && input.trim()) (e.currentTarget as HTMLElement).style.background = '#e8c878' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#c8a05a' }}
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
