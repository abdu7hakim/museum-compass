import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Award, BookOpen, Brain, Check, ChevronDown, Clock3, RotateCcw, Search, X } from 'lucide-react'
import { kahootQuizzes, type KahootQuestion, type KahootQuiz } from '../data/kahootQuizzes'

const STORAGE_KEY = 'museum-compass:kahoot-best-scores'
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const
const QUESTION_TIME_SECONDS = 15

type SavedScore = {
  bestScore: number
  total: number
}

type ShuffledQuestion = KahootQuestion

type AnswerRecord = {
  question: ShuffledQuestion
  selectedIndex: number | null
  isCorrect: boolean
}

function readBestScores(): Record<string, SavedScore> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object') return {}
    return parsed as Record<string, SavedScore>
  } catch {
    return {}
  }
}

function saveBestScore(quizId: string, score: number, total: number): Record<string, SavedScore> {
  const current = readBestScores()
  const existing = current[quizId]
  const bestScore = existing ? Math.max(existing.bestScore, score) : score
  const updated: Record<string, SavedScore> = {
    ...current,
    [quizId]: { bestScore, total },
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // Ignore storage quota or private mode restrictions
  }
  return updated
}

function shuffleQuestionOptions(questions: KahootQuestion[]): ShuffledQuestion[] {
  return questions.map((question) => {
    const indexed = question.options.map((text, idx) => ({
      text,
      isCorrect: idx === question.correctIndex,
    }))
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      const temp = indexed[i]
      indexed[i] = indexed[j]
      indexed[j] = temp
    }
    return {
      ...question,
      options: indexed.map((item) => item.text),
      correctIndex: indexed.findIndex((item) => item.isCorrect),
    }
  })
}

function getEncouragingMessage(percentage: number) {
  if (percentage >= 90) {
    return 'A’lo natija! Muzey pedagogikasi mavzusini mukammal o‘zlashtiribsiz.'
  }
  if (percentage >= 70) {
    return 'Yaxshi natija! Asosiy tushunchalar va metodik yondashuvlarni puxta bilasiz.'
  }
  if (percentage >= 50) {
    return 'Yaxshi urinish! Mavzuga oid darslik matnini yana bir ko‘zdan kechirsangiz, natijangiz yanada yuqori bo‘ladi.'
  }
  return 'Boshlanishi yaxshi! Haftalik materiallar bo‘limidan darslikni qayta o‘qib, testni yana urinib ko‘ring.'
}

function normalizeSearchText(value: string) {
  return value.toLowerCase().replace(/[\u2018\u2019'`ʼ]/g, "'")
}

export function KahootQuizSection() {
  const [search, setSearch] = useState('')
  const [bestScores, setBestScores] = useState<Record<string, SavedScore>>(() => readBestScores())
  const [activeQuiz, setActiveQuiz] = useState<KahootQuiz | null>(null)
  const [shuffledQuestions, setShuffledQuestions] = useState<ShuffledQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_SECONDS)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [isFinished, setIsFinished] = useState(false)
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(true)

  const timedOut = selectedOption === null && timeLeft === 0

  useEffect(() => {
    if (!activeQuiz || isFinished || selectedOption !== null || timeLeft <= 0) return

    const timerId = window.setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [activeQuiz, isFinished, selectedOption, timeLeft, currentIndex])

  const filteredQuizzes = kahootQuizzes.filter((quiz) => {
    if (!search.trim()) return true
    const haystack = normalizeSearchText(`${quiz.badge} ${quiz.eyebrow} ${quiz.title}`)
    return haystack.includes(normalizeSearchText(search.trim()))
  })

  function startQuiz(quiz: KahootQuiz) {
    setActiveQuiz(quiz)
    setShuffledQuestions(shuffleQuestionOptions(quiz.questions))
    setCurrentIndex(0)
    setSelectedOption(null)
    setTimeLeft(QUESTION_TIME_SECONDS)
    setAnswers([])
    setIsFinished(false)
    setIsBreakdownOpen(true)
  }

  function returnToGrid() {
    setActiveQuiz(null)
    setShuffledQuestions([])
    setCurrentIndex(0)
    setSelectedOption(null)
    setTimeLeft(QUESTION_TIME_SECONDS)
    setAnswers([])
    setIsFinished(false)
  }

  function handleSelectOption(optionIndex: number) {
    if (selectedOption !== null || timedOut || !activeQuiz) return
    const currentQuestion = shuffledQuestions[currentIndex]
    if (!currentQuestion) return
    setSelectedOption(optionIndex)
    setAnswers((prev) => {
      if (prev.some((record) => record.question.id === currentQuestion.id)) return prev
      return [
        ...prev,
        {
          question: currentQuestion,
          selectedIndex: optionIndex,
          isCorrect: optionIndex === currentQuestion.correctIndex,
        },
      ]
    })
  }

  function handleNextQuestion() {
    if (!activeQuiz || (selectedOption === null && !timedOut)) return
    const currentQuestion = shuffledQuestions[currentIndex]
    const nextAnswers =
      timedOut && currentQuestion && !answers.some((record) => record.question.id === currentQuestion.id)
        ? [...answers, { question: currentQuestion, selectedIndex: null, isCorrect: false }]
        : answers

    if (nextAnswers !== answers) {
      setAnswers(nextAnswers)
    }

    if (currentIndex + 1 < shuffledQuestions.length) {
      setCurrentIndex((prev) => prev + 1)
      setSelectedOption(null)
      setTimeLeft(QUESTION_TIME_SECONDS)
      return
    }
    const finalScore = nextAnswers.filter((item) => item.isCorrect).length
    const updated = saveBestScore(activeQuiz.id, finalScore, shuffledQuestions.length)
    setBestScores(updated)
    setIsFinished(true)
  }

  if (activeQuiz && isFinished) {
    const total = shuffledQuestions.length
    const score = answers.filter((item) => item.isCorrect).length
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0
    const best = bestScores[activeQuiz.id]

    return (
      <section className="kahoot-gallery">
        <div
          style={{
            maxWidth: '760px',
            margin: '0 auto',
            padding: '32px 28px',
            border: '1px solid rgba(176, 137, 56, 0.45)',
            background: '#FAF6EE',
            color: '#2C241B',
            boxShadow: '0 10px 30px rgba(44, 36, 27, 0.08)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '26px' }}>
            <span
              style={{
                width: '54px',
                height: '54px',
                margin: '0 auto 14px',
                display: 'grid',
                placeItems: 'center',
                borderRadius: '50%',
                border: '1px solid rgba(176, 137, 56, 0.55)',
                background: '#F2E9D9',
                color: '#B08938',
              }}
            >
              <Award size={26} strokeWidth={1.6} />
            </span>
            <p className="eyebrow" style={{ marginBottom: '6px' }}>
              {activeQuiz.badge} · Natija
            </p>
            <h2
              style={{
                margin: '0 0 14px',
                fontFamily: 'var(--serif)',
                fontSize: 'clamp(28px, 4vw, 38px)',
                fontWeight: 500,
                lineHeight: 1.05,
                color: '#2C241B',
              }}
            >
              {activeQuiz.title}
            </h2>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'baseline',
                gap: '14px',
                padding: '12px 24px',
                marginBottom: '14px',
                border: '1px solid rgba(176, 137, 56, 0.45)',
                background: '#F4EDE0',
              }}
            >
              <strong style={{ fontFamily: 'var(--serif)', fontSize: '42px', lineHeight: 1, color: '#2C241B' }}>
                {score} / {total}
              </strong>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#B08938' }}>{percentage}%</span>
            </div>

            <p style={{ maxWidth: '520px', margin: '0 auto 8px', fontSize: '13px', lineHeight: 1.7, color: '#4B3E31' }}>
              {getEncouragingMessage(percentage)}
            </p>
            {best && (
              <p style={{ margin: '0 0 20px', fontSize: '11px', color: '#7D6A54' }}>
                Saqlangan eng yaxshi natija: <strong>{best.bestScore}/{best.total}</strong>
              </p>
            )}

            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="button button-dark"
                style={{ minHeight: '40px', borderRadius: '999px', padding: '0 20px', gap: '8px' }}
                onClick={() => startQuiz(activeQuiz)}
              >
                <RotateCcw size={14} /> Qayta ishlash
              </button>
              <button
                type="button"
                className="button"
                style={{
                  minHeight: '40px',
                  borderRadius: '999px',
                  padding: '0 20px',
                  borderColor: 'rgba(176, 137, 56, 0.6)',
                  color: '#2C241B',
                  background: '#F4EDE0',
                }}
                onClick={returnToGrid}
              >
                Boshqa testni tanlash
              </button>
            </div>
          </div>

          <div style={{ borderTop: '1px solid rgba(117, 87, 52, 0.22)', paddingTop: '18px' }}>
            <button
              type="button"
              aria-expanded={isBreakdownOpen}
              onClick={() => setIsBreakdownOpen((prev) => !prev)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 4px',
                border: 0,
                background: 'transparent',
                color: '#2C241B',
                cursor: 'pointer',
              }}
            >
              <span style={{ fontFamily: 'var(--serif)', fontSize: '21px', fontWeight: 500 }}>
                Savollar tahlili ({score} to‘g‘ri · {total - score} xato)
              </span>
              <ChevronDown
                size={18}
                style={{
                  color: '#B08938',
                  transform: isBreakdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform .2s ease',
                }}
              />
            </button>

            {isBreakdownOpen && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
                {answers.map((record) => {
                  const chosenText =
                    record.selectedIndex !== null ? record.question.options[record.selectedIndex] : null
                  const correctText = record.question.options[record.question.correctIndex]
                  return (
                    <div
                      key={record.question.id}
                      style={{
                        padding: '13px 15px',
                        border: `1px solid ${record.isCorrect ? 'rgba(47, 111, 78, 0.35)' : 'rgba(142, 59, 59, 0.35)'}`,
                        borderLeft: `3px solid ${record.isCorrect ? '#2F6F4E' : '#8E3B3B'}`,
                        background: record.isCorrect ? 'rgba(231, 243, 236, 0.45)' : 'rgba(248, 233, 232, 0.45)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px', marginBottom: '6px' }}>
                        <strong style={{ fontSize: '12.5px', lineHeight: 1.5, color: '#2C241B' }}>
                          {record.question.number}. {record.question.prompt}
                        </strong>
                        <span
                          style={{
                            flexShrink: 0,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '2px 8px',
                            borderRadius: '999px',
                            fontSize: '9px',
                            fontWeight: 600,
                            color: record.isCorrect ? '#1E4D35' : '#6A2727',
                            background: record.isCorrect ? '#D8EDE1' : '#F2D6D5',
                          }}
                        >
                          {record.isCorrect ? <Check size={11} /> : <X size={11} />}
                          {record.isCorrect ? 'To‘g‘ri' : chosenText === null ? 'Vaqt tugadi' : 'Noto‘g‘ri'}
                        </span>
                      </div>
                      <p style={{ margin: '0', fontSize: '11.5px', lineHeight: 1.55, color: '#4B3E31' }}>
                        {chosenText !== null ? (
                          <>Sizning javobingiz: <strong>{chosenText}</strong></>
                        ) : (
                          <>Holat: <strong>Vaqt tugadi (javob belgilanmadi)</strong></>
                        )}
                      </p>
                      {!record.isCorrect && (
                        <p style={{ margin: '4px 0 0', fontSize: '11.5px', lineHeight: 1.55, color: '#1E4D35' }}>
                          To‘g‘ri javob: <strong>{correctText}</strong>
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    )
  }

  if (activeQuiz) {
    const currentQuestion = shuffledQuestions[currentIndex]
    const total = shuffledQuestions.length
    const isAnswered = selectedOption !== null
    const isLocked = isAnswered || timedOut
    const isUrgent = timeLeft <= 5
    const timerPct = Math.max(0, Math.min(100, (timeLeft / QUESTION_TIME_SECONDS) * 100))
    const isLastQuestion = currentIndex + 1 === total

    return (
      <section className="kahoot-gallery">
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px',
              flexWrap: 'wrap',
              marginBottom: '12px',
            }}
          >
            <button
              type="button"
              onClick={returnToGrid}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 0',
                border: 0,
                background: 'transparent',
                color: '#6A3435',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <ArrowLeft size={14} /> Testlar ro‘yxatiga qaytish
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: '#7D6A54' }}>
                Savol {currentIndex + 1} / {total}
              </span>
              <span
                aria-live="polite"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 11px',
                  borderRadius: '999px',
                  border: `1px solid ${isUrgent ? 'rgba(155, 59, 52, 0.65)' : 'rgba(176, 137, 56, 0.55)'}`,
                  background: isUrgent ? '#F8E9E8' : '#F4EDE0',
                  color: isUrgent ? '#7E2B26' : '#2C241B',
                  fontSize: '11px',
                  fontWeight: 700,
                  fontVariantNumeric: 'tabular-nums',
                  transition: 'background-color .25s ease, border-color .25s ease, color .25s ease',
                }}
              >
                <Clock3 size={13} color={isUrgent ? '#9B3B34' : '#B08938'} />
                {timeLeft}s
              </span>
            </div>
          </div>

          <div style={{ marginBottom: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px', marginBottom: '8px', flexWrap: 'wrap' }}>
              <span className="eyebrow" style={{ margin: 0 }}>{activeQuiz.badge} · {activeQuiz.eyebrow}</span>
              <span style={{ fontFamily: 'var(--serif)', fontSize: '18px', color: '#2C241B', fontWeight: 500 }}>
                {activeQuiz.title}
              </span>
            </div>
            <div style={{ height: '5px', width: '100%', background: '#E9DEC9', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${timerPct}%`,
                  background: isUrgent ? '#9B3B34' : '#B08938',
                  transition: 'width .9s linear, background-color .25s ease',
                }}
              />
            </div>
          </div>

          {currentQuestion && (
            <article
              style={{
                padding: '28px 26px 26px',
                border: '1px solid rgba(176, 137, 56, 0.42)',
                background: '#FAF6EE',
                color: '#2C241B',
                boxShadow: '0 10px 28px rgba(44, 36, 27, 0.08)',
              }}
            >
              <p className="eyebrow" style={{ marginBottom: '8px' }}>
                {currentQuestion.number}-savol
              </p>
              <h3
                style={{
                  margin: '0 0 22px',
                  fontFamily: 'var(--serif)',
                  fontSize: 'clamp(22px, 3vw, 28px)',
                  lineHeight: 1.22,
                  fontWeight: 500,
                  color: '#2C241B',
                }}
              >
                {currentQuestion.prompt}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {currentQuestion.options.map((optionText, optionIndex) => {
                  const isCorrectOption = optionIndex === currentQuestion.correctIndex
                  const isChosenWrong = isAnswered && selectedOption === optionIndex && !isCorrectOption
                  const isChosenOrRevealedCorrect = isLocked && isCorrectOption

                  let borderColor = 'rgba(117, 87, 52, 0.25)'
                  let background = '#FFFDF9'
                  let badgeBg = '#F1E8D7'
                  let badgeColor = '#2C241B'
                  let textColor = '#2C241B'

                  if (isChosenOrRevealedCorrect) {
                    borderColor = '#2F6F4E'
                    background = '#E7F3EC'
                    badgeBg = '#2F6F4E'
                    badgeColor = '#FFFFFF'
                    textColor = '#183E2B'
                  } else if (isChosenWrong) {
                    borderColor = '#8E3B3B'
                    background = '#F8E9E8'
                    badgeBg = '#8E3B3B'
                    badgeColor = '#FFFFFF'
                    textColor = '#5E2020'
                  }

                  return (
                    <button
                      key={optionIndex}
                      type="button"
                      disabled={isLocked}
                      onClick={() => handleSelectOption(optionIndex)}
                      style={{
                        width: '100%',
                        display: 'grid',
                        gridTemplateColumns: '32px 1fr auto',
                        alignItems: 'center',
                        gap: '13px',
                        padding: '13px 15px',
                        border: `1px solid ${borderColor}`,
                        background,
                        color: textColor,
                        textAlign: 'left',
                        cursor: isLocked ? 'default' : 'pointer',
                        transition: 'border-color .18s ease, background .18s ease',
                      }}
                    >
                      <span
                        style={{
                          width: '32px',
                          height: '32px',
                          display: 'grid',
                          placeItems: 'center',
                          borderRadius: '50%',
                          background: badgeBg,
                          color: badgeColor,
                          fontSize: '12px',
                          fontWeight: 700,
                        }}
                      >
                        {OPTION_LETTERS[optionIndex]}
                      </span>
                      <span style={{ fontSize: '13px', lineHeight: 1.5 }}>{optionText}</span>
                      <span style={{ display: 'grid', placeItems: 'center' }}>
                        {isChosenOrRevealedCorrect && <Check size={17} color="#2F6F4E" />}
                        {isChosenWrong && <X size={17} color="#8E3B3B" />}
                      </span>
                    </button>
                  )
                })}
              </div>

              {isLocked && (
                <div
                  style={{
                    marginTop: '20px',
                    paddingTop: '16px',
                    borderTop: '1px solid rgba(117, 87, 52, 0.18)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: isAnswered && selectedOption === currentQuestion.correctIndex ? '#2F6F4E' : '#8E3B3B',
                    }}
                  >
                    {timedOut
                      ? `Vaqt tugadi! To‘g‘ri javob: ${OPTION_LETTERS[currentQuestion.correctIndex]}) ${currentQuestion.options[currentQuestion.correctIndex]}`
                      : selectedOption === currentQuestion.correctIndex
                        ? 'Barakalla! To‘g‘ri javob.'
                        : `Noto‘g‘ri. To‘g‘ri javob: ${OPTION_LETTERS[currentQuestion.correctIndex]}) ${currentQuestion.options[currentQuestion.correctIndex]}`}
                  </span>
                  <button
                    type="button"
                    className="button button-dark"
                    style={{ minHeight: '40px', borderRadius: '999px', padding: '0 20px', gap: '8px' }}
                    onClick={handleNextQuestion}
                  >
                    {isLastQuestion ? 'Natijani ko‘rish' : 'Keyingi savol'} <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </article>
          )}
        </div>
      </section>
    )
  }

  return (
    <section className="kahoot-gallery">
      <div className="kahoot-gallery-heading">
        <div>
          <p className="eyebrow">Bilimingizni mustahkamlang</p>
          <h2>Mavzu bo‘yicha testni tanlang</h2>
        </div>
        <span>{filteredQuizzes.length} ta test</span>
      </div>

      <label className="presentation-search" style={{ marginBottom: '24px' }}>
        <span className="sr-only">Testlarni qidirish</span>
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Testlarni qidirish..."
        />
        <Search size={17} />
      </label>

      {filteredQuizzes.length > 0 ? (
        <div className="kahoot-quiz-grid">
          {filteredQuizzes.map((quiz) => {
            const QuizIcon = quiz.topicNumber % 2 === 0 ? BookOpen : Brain
            const best = bestScores[quiz.id]
            return (
              <article
                className="kahoot-quiz-card"
                key={quiz.id}
                style={{ background: '#FAF6EE', borderColor: 'rgba(176, 137, 56, 0.34)' }}
              >
                <span
                  className="kahoot-quiz-icon"
                  style={{ borderColor: 'rgba(176, 137, 56, 0.45)', background: '#F2E9D9', color: '#2C241B' }}
                >
                  <QuizIcon size={21} strokeWidth={1.6} />
                </span>
                <p className="eyebrow" style={{ color: '#B08938' }}>{quiz.badge}</p>
                <h3 style={{ color: '#2C241B' }}>{quiz.title}</h3>
                <p className="kahoot-quiz-description" style={{ marginBottom: '8px' }}>
                  {quiz.eyebrow} bo‘yicha interaktiv bilim sinovi.
                </p>
                <span className="kahoot-quiz-meta" style={{ marginBottom: best ? '8px' : '16px' }}>
                  {quiz.questions.length} ta savol
                </span>
                {best && (
                  <span
                    style={{
                      marginBottom: '14px',
                      padding: '4px 11px',
                      borderRadius: '999px',
                      border: '1px solid rgba(176, 137, 56, 0.45)',
                      background: '#F3EBD8',
                      color: '#2C241B',
                      fontSize: '10px',
                      fontWeight: 600,
                    }}
                  >
                    Eng yaxshi natija: {best.bestScore}/{best.total}
                  </span>
                )}
                <button
                  type="button"
                  className="button button-dark"
                  style={{
                    minHeight: '38px',
                    marginTop: 'auto',
                    borderRadius: '999px',
                    padding: '0 18px',
                    gap: '8px',
                  }}
                  onClick={() => startQuiz(quiz)}
                >
                  Testni boshlash <ArrowRight size={14} />
                </button>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="empty-state">
          <Search size={20} />
          <p>Qidiruvingizga mos test topilmadi.</p>
        </div>
      )}
    </section>
  )
}
