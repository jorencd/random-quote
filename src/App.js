import React, { useEffect, useState } from 'react';

// Random Quote Machine - Single-file React component
export default function RandomQuoteMachine() {
  const [quote, setQuote] = useState('Loading quote...');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(true);
  const [bg, setBg] = useState('#f5f5f5');

  // Picks a pleasant random color for background
  function randomColor() {
    const hues = [200, 210, 220, 230, 240, 260, 280, 300, 320];
    const h = hues[Math.floor(Math.random() * hues.length)];
    const s = 60 + Math.floor(Math.random() * 15);
    const l = 60 - Math.floor(Math.random() * 10);
    return `hsl(${h} ${s}% ${l}%)`;
  }

  // Fetch random quote from ZenQuotes API
  async function fetchRandomQuote() {
    setLoading(true);
    try {
      const res = await fetch('https://zenquotes.io/api/random');
      if (!res.ok) throw new Error('Network response was not ok');
      const data = await res.json();
      
      // Ensure the author exists, otherwise fallback
      const quoteAuthor = data[0].a || 'Unknown';
      
      setQuote(data[0].q);  // Display the quote
      setAuthor(quoteAuthor);   // Display the author
      setBg(randomColor());     // Random background color
    } catch (err) {
      // Fallback quotes if the API fails
      const fallback = [
        { q: "Be yourself; everyone else is already taken.", a: 'Oscar Wilde' },
        { q: "Simplicity is the soul of efficiency.", a: 'Austin Freeman' },
        { q: "Life is what happens when you're busy making other plans.", a: 'John Lennon' },
        { q: "In three words I can sum up everything I've learned about life: it goes on.", a: 'Robert Frost' },
        { q: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.", a: 'Ralph Waldo Emerson' },
        { q: "It is never too late to be what you might have been.", a: 'George Eliot' },
        { q: "I have not failed. I've just found 10,000 ways that won't work.", a: 'Thomas Edison' },
        { q: "The only way to do great work is to love what you do.", a: 'Steve Jobs' },
        { q: "Success is not the key to happiness. Happiness is the key to success.", a: 'Albert Schweitzer' },
        { q: "The best way to predict the future is to invent it.", a: 'Alan Kay' },
        { q: "Do not go where the path may lead, go instead where there is no path and leave a trail.", a: 'Ralph Waldo Emerson' },
        { q: "You miss 100% of the shots you don’t take.", a: 'Wayne Gretzky' },
        { q: "Whether you think you can, or you think you can't – you're right.", a: 'Henry Ford' },
        { q: "Act as if what you do makes a difference. It does.", a: 'William James' },
        { q: "The only limit to our realization of tomorrow is our doubts of today.", a: 'Franklin D. Roosevelt' },
      ];
      const pick = fallback[Math.floor(Math.random() * fallback.length)];
      setQuote(pick.q);
      setAuthor(pick.a);
      setBg(randomColor());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchRandomQuote();
  }, []);

  // Twitter sharing URL
  const tweetHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `${quote} — ${author}`
  )}`;

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(135deg, ${bg}, #ffffff)`,
        transition: 'background 700ms ease',
        padding: '2rem',
      }}
    >
      <style>{`
        #quote-box {
          width: 100%;
          max-width: 680px;
          background: rgba(255,255,255,0.95);
          border-radius: 12px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.12);
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        #text {
          font-size: 1.45rem;
          line-height: 1.5;
          text-align: center;
          font-weight: 500;
        }

        #author {
          text-align: right;
          font-size: 1.05rem;
          color: #333;
          font-style: italic;
        }

        .controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
        }

        .left-controls {
          display: flex;
          gap: 0.5rem;
        }

        .btn {
          border: none;
          padding: 0.6rem 0.9rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          background: #222;
          color: white;
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        a#tweet-quote {
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          padding: 0.55rem 0.85rem;
          border-radius: 8px;
          border: 2px solid #1da1f2;
          color: #1da1f2;
          font-weight: 700;
        }

        @media (max-width: 480px) {
          #text { font-size: 1.15rem; }
        }
      `}</style>

      <main id="quote-box" aria-live="polite">
        <div id="text">{loading ? 'Loading...' : `“${quote}”`}</div>
        <div id="author">— {author}</div>

        <div className="controls">
          <div className="left-controls">
            <a
              id="tweet-quote"
              href={tweetHref}
              target="_blank"
              rel="noopener noreferrer"
              title="Tweet this quote"
            >
              Tweet
            </a>
          </div>

          <div style={{ marginLeft: 'auto' }}>
            <button
              id="new-quote"
              className="btn"
              onClick={fetchRandomQuote}
              disabled={loading}
              aria-label="Get a new quote"
            >
              {loading ? '...' : 'New Quote'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
