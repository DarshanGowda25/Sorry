import { useState } from 'react'
import sorryBearImg from './assets/sorry-bear.gif'
import dudu1Img from './assets/dudu1.gif'
import dudu2Img from './assets/dudu2.gif'
import dudu3Img from './assets/dudu3.gif'
import dudu4Img from './assets/dudu4.gif'
import dudu5Img from './assets/dudu5.gif'
import dudu6Img from './assets/dudu6.gif'
import './App.css'

const ANGRY_SLIDES = [
  {
    gif: dudu1Img,
    alt: 'Dudu crying on the table',
    text: 'Pleaseee don’t be angry 🥺👉👈',
  },
  {
    gif: dudu2Img,
    alt: 'Dudu walking away crying',
    text: 'I really didn’t mean to! 😭💔',
  },
  {
    gif: dudu3Img,
    alt: 'Dudu with puppy eyes crying',
    text: 'Pretty please my muddu alwa🥹🌹',
  },
]

const BG_HEARTS = [
  { left: '8%', size: '18px', duration: '9s', delay: '0s', emoji: '💗' },
  { left: '22%', size: '24px', duration: '12s', delay: '2s', emoji: '💕' },
  { left: '38%', size: '16px', duration: '10s', delay: '4s', emoji: '🌸' },
  { left: '56%', size: '22px', duration: '11s', delay: '1s', emoji: '💖' },
  { left: '74%', size: '20px', duration: '13s', delay: '3s', emoji: '🥺' },
  { left: '88%', size: '26px', duration: '9.5s', delay: '5s', emoji: '💓' },
]

const CONFETTI_HEARTS = Array.from({ length: 24 }, (_, idx) => ({
  id: idx,
  left: `${(idx * 4.2 + (idx % 3) * 2) % 98}%`,
  size: `${18 + (idx % 4) * 6}px`,
  duration: `${2.2 + (idx % 5) * 0.45}s`,
  delay: `${(idx % 6) * 0.12}s`,
  emoji: ['❤️', '💖', '💕', '🥰', '✨', '🌸'][idx % 6],
}))

function GifImage({ src, alt, className }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {!loaded && (
        <div className="gif-loader" role="status" aria-label="Loading image">
          <span className="gif-spinner" aria-hidden="true" />
          <span className="gif-loader-text">Loading...</span>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`${className} ${loaded ? 'is-loaded' : 'is-loading'}`}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </>
  )
}

function App() {
  const [forgiven, setForgiven] = useState(false)
  const [showAngryCard, setShowAngryCard] = useState(false)
  const [showFragileCard, setShowFragileCard] = useState(false)
  const [showPuzzleCard, setShowPuzzleCard] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)
  const [showTryOncePopup, setShowTryOncePopup] = useState(false)
  const [puzzleInput, setPuzzleInput] = useState('')
  const [angryIndex, setAngryIndex] = useState(0)

  const handleOkClick = () => {
    setForgiven(true)
    setShowAngryCard(false)
    setShowFragileCard(false)
    setShowPuzzleCard(false)
  }

  const handleOpenAngryCard = () => {
    setAngryIndex(0)
    setShowAngryCard(true)
  }

  const handleNextAngrySlide = () => {
    setAngryIndex((prev) => (prev + 1) % ANGRY_SLIDES.length)
  }

  const handleCloseAngryCard = () => {
    setShowAngryCard(false)
  }

  const handleOpenFragileCard = () => {
    setShowFragileCard(true)
  }

  const handleCloseFragileCard = () => {
    setShowFragileCard(false)
  }

  const handleOpenPuzzleCard = () => {
    setShowFragileCard(false)
    setPuzzleInput('')
    setShowAnswer(false)
    setShowTryOncePopup(false)
    setShowPuzzleCard(true)
  }

  const handleClosePuzzleCard = () => {
    setShowPuzzleCard(false)
    setShowAnswer(false)
    setShowTryOncePopup(false)
    setPuzzleInput('')
  }

  const handleDisplayAnswer = () => {
    if (puzzleInput.trim() === '') {
      setShowTryOncePopup(true)
      return
    }
    setShowAnswer(true)
  }

  const handleReset = () => {
    setForgiven(false)
    setShowAngryCard(false)
    setShowFragileCard(false)
    setShowPuzzleCard(false)
    setShowAnswer(false)
    setShowTryOncePopup(false)
    setPuzzleInput('')
    setAngryIndex(0)
  }

  const currentSlide = ANGRY_SLIDES[angryIndex]

  return (
    <div className="page-wrapper">
      <div className="floating-bg" aria-hidden="true">
        {BG_HEARTS.map((item, index) => (
          <span
            key={index}
            className="bg-heart"
            style={{
              left: item.left,
              fontSize: item.size,
              animationDuration: item.duration,
              animationDelay: item.delay,
            }}
          >
            {item.emoji}
          </span>
        ))}
      </div>

      {forgiven && (
        <div className="confetti-layer" aria-hidden="true">
          {CONFETTI_HEARTS.map((item) => (
            <span
              key={item.id}
              className="confetti-heart"
              style={{
                left: item.left,
                fontSize: item.size,
                animationDuration: item.duration,
                animationDelay: item.delay,
              }}
            >
              {item.emoji}
            </span>
          ))}
        </div>
      )}

      <main className={`sorry-card ${forgiven ? 'forgiven' : ''}`}>
        <div className="badge">
          {forgiven ? '💖 Yay! 💖' : '🥺'}
        </div>

        <div className="gif-container">
          <GifImage
            key={forgiven ? dudu4Img : sorryBearImg}
            src={forgiven ? dudu4Img : sorryBearImg}
            alt={
              forgiven
                ? 'Happy Dudu celebrating forgiveness'
                : 'Cute crying bear holding a bowl of tears'
            }
            className="sorry-gif"
          />
        </div>

        {!forgiven ? (
          <>
            <p className="sorry-message">
              oi🥺 really sorry i thought you muted me
            </p>
            <p className="sub-plea">Saw phone morning with sleepy eyes. My brain did not think properly🥺</p>

            <div className="button-group">
              <button
                type="button"
                className="btn btn-ok"
                onClick={handleOkClick}
              >
                <span>its ok neene alwa</span>
                <span aria-hidden="true">❤️</span>
              </button>

              <button
                type="button"
                className="btn btn-angry"
                onClick={handleOpenAngryCard}
                aria-label="Angry"
                title="Still angry?"
              >
                😠
              </button>
            </div>
          </>
        ) : (
          <>
            <h1 className="forgiven-banner">Aww thank youuu!! ❤️🥰</h1>
            <p className="forgiven-sub">
              You’re the sweetest! Promise I won’t repeat it again 🤍✨
            </p>
            <div className="button-group">
              <button
                type="button"
                className="btn btn-reset"
                onClick={handleReset}
              >
                Replay ↻
              </button>

              <span className="glasses-btn-wrap">
                <span className="click-me-tag" aria-hidden="true">
                  Click me! ✨
                </span>
                <button
                  type="button"
                  className="btn btn-glasses"
                  onClick={handleOpenFragileCard}
                  aria-label="Cool glasses"
                  title="Click me!"
                >
                  😎
                </button>
              </span>
            </div>
          </>
        )}
      </main>

      {showAngryCard && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Please don't be angry"
        >
          <div className="angry-card">
            <div className="badge">
              🥺 Please ({angryIndex + 1}/{ANGRY_SLIDES.length})
            </div>

            <div className="gif-container angry-gif-container">
              <GifImage
                key={currentSlide.gif}
                src={currentSlide.gif}
                alt={currentSlide.alt}
                className="sorry-gif"
              />
            </div>

            <p key={`text-${angryIndex}`} className="angry-card-text">
              {currentSlide.text}
            </p>

            <div className="button-group">
              <button
                type="button"
                className="btn btn-close-card"
                onClick={handleCloseAngryCard}
              >
                Close
              </button>

              <button
                type="button"
                className="btn btn-angry"
                onClick={handleNextAngrySlide}
                aria-label="Still angry"
                title="Next"
              >
                😠
              </button>
            </div>
          </div>
        </div>
      )}

      {showFragileCard && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Handle with care"
        >
          <div className="angry-card fragile-card">
            <div className="badge">😌</div>

            <div className="gif-container angry-gif-container">
              <GifImage
                key={dudu5Img}
                src={dudu5Img}
                alt="Dudu wearing glasses"
                className="sorry-gif"
              />
            </div>

            <p className="angry-card-text">
              Don't scold me😖 I’m fragile, handle me with care
            </p>

            <div className="button-group">
              <button
                type="button"
                className="btn btn-close-card"
                onClick={handleCloseFragileCard}
              >
                Close
              </button>

              <span className="glasses-btn-wrap">
                <span className="click-me-tag" aria-hidden="true">
                  Click me! ✨
                </span>
                <button
                  type="button"
                  className="btn btn-glasses"
                  onClick={handleOpenPuzzleCard}
                  aria-label="Solve riddle"
                  title="One more!"
                >
                  😎
                </button>
              </span>
            </div>
          </div>
        </div>
      )}

      {showPuzzleCard && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Solve this riddle"
        >
          <div className="angry-card puzzle-card">
            {!showAnswer ? (
              <>
                <div className="badge">😎 Quick Question</div>

                <p className="puzzle-question">
                  Please solve this, U+V = 15. what is the
                  value of U
                </p>

                <input
                  type="text"
                  className="puzzle-input"
                  placeholder="Enter value of X..."
                  value={puzzleInput}
                  onChange={(e) => setPuzzleInput(e.target.value)}
                />

                {puzzleInput.trim() !== '' && (
                  <p className="puzzle-wrong">Wrong ❌</p>
                )}

                <div className="button-group">
                  <button
                    type="button"
                    className="btn btn-close-card"
                    onClick={handleDisplayAnswer}
                  >
                    Display answer
                  </button>

                  <button
                    type="button"
                    className="btn btn-reset"
                    onClick={handleClosePuzzleCard}
                  >
                    Close
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="badge">😁 Answer</div>

                <div className="gif-container angry-gif-container">
                  <GifImage
                    key={dudu6Img}
                    src={dudu6Img}
                    alt="Dudu smiling"
                    className="sorry-gif"
                  />
                </div>

                <p className="angry-card-text">
                  Whatever may be V but U are 10/10 😁
                </p>

                <div className="button-group">
                  <button
                    type="button"
                    className="btn btn-close-card"
                    onClick={handleClosePuzzleCard}
                  >
                    Close
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {showTryOncePopup && (
        <div
          className="modal-backdrop try-once-backdrop"
          role="alertdialog"
          aria-modal="true"
          aria-label="Try once chinna"
        >
          <div className="try-once-popup">
            <div className="try-once-emoji" aria-hidden="true">
              🥺💖
            </div>
            <p className="try-once-text">try once chinna</p>
            <button
              type="button"
              className="btn btn-close-card"
              onClick={() => setShowTryOncePopup(false)}
            >
              Okay 💕
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
