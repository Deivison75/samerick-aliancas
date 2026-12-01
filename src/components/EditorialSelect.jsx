import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

/**
 * Seletor acessível sob medida para a identidade Samérick (fundo espresso #140F0C,
 * texto marfim #F0E6D7, destaque dourado discreto #B28C53), substituindo controles
 * nativos inconsistentes no Windows/Chrome sem abrir mão de teclado e acessibilidade.
 */
export default function EditorialSelect({
  id,
  label,
  value,
  onChange,
  options,
  className = '',
}) {
  const [open, setOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const containerRef = useRef(null)
  const listRef = useRef(null)
  const listboxId = useId()

  const selectedIndex = options.findIndex((opt) => opt.value === value)
  const selectedOption = options[selectedIndex] || options[0]

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  useEffect(() => {
    if (open) {
      const idx = selectedIndex >= 0 ? selectedIndex : 0
      setHighlightedIndex(idx)
      requestAnimationFrame(() => {
        const listEl = listRef.current
        const activeEl = listEl?.children[idx]
        if (activeEl) {
          activeEl.scrollIntoView({ block: 'nearest' })
        }
      })
    }
  }, [open, selectedIndex])

  const commitSelection = (opt) => {
    onChange(opt.value)
    setOpen(false)
  }

  const handleKeyDown = (event) => {
    if (!open) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        setOpen(true)
      }
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setHighlightedIndex((prev) => {
        const next = Math.min(options.length - 1, prev + 1)
        listRef.current?.children[next]?.scrollIntoView({ block: 'nearest' })
        return next
      })
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setHighlightedIndex((prev) => {
        const next = Math.max(0, prev - 1)
        listRef.current?.children[next]?.scrollIntoView({ block: 'nearest' })
        return next
      })
    } else if (event.key === 'Home') {
      event.preventDefault()
      setHighlightedIndex(0)
      listRef.current?.children[0]?.scrollIntoView({ block: 'nearest' })
    } else if (event.key === 'End') {
      event.preventDefault()
      const last = options.length - 1
      setHighlightedIndex(last)
      listRef.current?.children[last]?.scrollIntoView({ block: 'nearest' })
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (highlightedIndex >= 0 && options[highlightedIndex]) {
        commitSelection(options[highlightedIndex])
      }
    } else if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="block font-sans text-[0.7rem] font-medium tracking-[0.2em] uppercase text-[#D4C2A7] mb-2.5"
        >
          {label}
        </label>
      )}

      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={`w-full flex items-center justify-between gap-3 bg-[#1B1410] border px-4 py-3 text-left text-[0.88rem] text-[#F0E6D7] transition-colors cursor-pointer ${
          open
            ? 'border-[#C9A46A]'
            : 'border-[#B28C53]/35 hover:border-[#B28C53]/70'
        }`}
      >
        <span className="truncate">{selectedOption?.label}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#C9A46A] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-label={label}
          className="absolute left-0 right-0 top-[calc(100%+4px)] z-50 max-h-60 overflow-y-auto bg-[#140F0C] border border-[#B28C53]/50 py-1 shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
          style={{ colorScheme: 'dark' }}
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value
            const isHighlighted = idx === highlightedIndex
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(idx)}
                onClick={() => commitSelection(opt)}
                className={`flex items-center justify-between gap-3 px-4 py-2.5 text-[0.86rem] cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-[#2C1E16] text-[#F0E6D7] font-medium'
                    : isHighlighted
                    ? 'bg-[#221812] text-[#F0E6D7]'
                    : 'text-[#E3D6C3] hover:bg-[#221812] hover:text-[#F0E6D7]'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && (
                  <Check
                    className="w-3.5 h-3.5 text-[#C9A46A] shrink-0"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
