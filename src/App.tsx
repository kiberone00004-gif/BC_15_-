import { useState } from 'react';
import { Sparkles, Heart, Gift, Copy, CheckCircle2 } from 'lucide-react';

const ronaldoUrl = 'https://www.pngall.com/wp-content/uploads/5/Cristiano-Ronaldo-PNG-Image.png';
const trollfaceUrl = 'https://www.pngall.com/wp-content/uploads/2016/05/Trollface.png';

export function App() {
  const [name, setName] = useState('');
  const [recipient, setRecipient] = useState('мама');
  const [greeting, setGreeting] = useState('');
  const [memes, setMemes] = useState<any[]>([]);
  const [copied, setCopied] = useState(false);

  const generate = () => {
    if (!name.trim()) return;

    let text = '';
    if (recipient === 'мама') {
      text = `Дорогая мамочка, ${name}! ❤️\n\nПоздравляю тебя с 8 Марта! Желаю тебе крепкого здоровья, огромного счастья, море цветов и улыбок каждый день. Пусть все твои мечты сбываются, а глаза сияют только от радости.\n\nТы самая лучшая мама на свете! 🌸✨`;
    } else {
      text = `Милая сестренка ${name}! 💐\n\nС прекрасным праздником весны — 8 Марта! Желаю тебе всегда оставаться такой же красивой, умной и жизнерадостной. Пусть в твоей жизни будет много счастья, любви и приятных сюрпризов.\n\nЛюблю тебя! 🌷💖`;
    }
    setGreeting(text);
    setCopied(false);

    // Spawn memes
    const newMemes = Array.from({ length: 30 }).map((_, i) => ({
      id: Date.now() + i,
      url: Math.random() > 0.5 ? ronaldoUrl : trollfaceUrl,
      left: `${Math.random() * 100}vw`,
      duration: `${3 + Math.random() * 4}s`,
      delay: `${Math.random() * 0.5}s`,
      size: `${60 + Math.random() * 80}px`,
      rotation: Math.random() > 0.5 ? 'normal' : 'reverse',
    }));

    setMemes(prev => [...prev, ...newMemes]);

    setTimeout(() => {
      setMemes(prev => prev.filter(m => !newMemes.find(nm => nm.id === m.id)));
    }, 8000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(greeting);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 flex items-center justify-center p-4 font-sans relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 text-pink-300 opacity-50 animate-bounce">
        <Heart size={48} fill="currentColor" />
      </div>
      <div className="absolute bottom-20 right-10 text-rose-300 opacity-50 animate-bounce" style={{ animationDelay: '1s' }}>
        <Sparkles size={56} />
      </div>

      {/* Falling Memes Layer */}
      {memes.map((meme) => (
        <img
          key={meme.id}
          src={meme.url}
          alt="meme"
          className="falling-meme drop-shadow-2xl"
          style={{
            left: meme.left,
            animationDuration: meme.duration,
            animationDelay: meme.delay,
            width: meme.size,
            height: 'auto',
            animationDirection: meme.rotation as any
          }}
          onError={(e) => {
            // If the image fails to load, just hide it
            e.currentTarget.style.display = 'none';
          }}
        />
      ))}

      {/* Main Card */}
      <div className="bg-white/80 backdrop-blur-md rounded-[2rem] shadow-2xl p-8 max-w-md w-full z-10 border-4 border-white">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-pink-500 flex items-center justify-center gap-2 mb-2">
            <Sparkles className="w-8 h-8 text-pink-400" />
            С 8 Марта!
            <Sparkles className="w-8 h-8 text-pink-400" />
          </h1>
          <p className="text-gray-500 text-sm font-medium">Генератор идеальных поздравлений</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Имя получателя
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например, Анна"
              className="w-full px-5 py-3 rounded-2xl border-2 border-pink-100 focus:ring-4 focus:ring-pink-200 focus:border-pink-400 outline-none transition-all bg-white shadow-sm font-medium text-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Кому поздравление?
            </label>
            <select
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full px-5 py-3 rounded-2xl border-2 border-pink-100 focus:ring-4 focus:ring-pink-200 focus:border-pink-400 outline-none transition-all bg-white shadow-sm font-medium text-gray-800 cursor-pointer appearance-none"
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23ec4899'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundPosition: 'right 1rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em' }}
            >
              <option value="мама">Маме ❤️</option>
              <option value="сестра">Сестре 🌸</option>
            </select>
          </div>

          <button
            onClick={generate}
            disabled={!name.trim()}
            className="w-full bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl shadow-lg shadow-pink-200 hover:shadow-xl hover:shadow-pink-300 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-1 active:translate-y-0"
          >
            <Gift className="w-6 h-6" />
            Сгенерировать текст!
          </button>
        </div>

        {greeting && (
          <div className="mt-8 p-6 bg-pink-50/80 rounded-2xl border-2 border-dashed border-pink-300 relative animate-fade-in">
            <Heart className="absolute -top-4 -right-4 w-10 h-10 text-pink-400 drop-shadow-md" fill="currentColor" />
            <Heart className="absolute -bottom-4 -left-4 w-10 h-10 text-rose-400 drop-shadow-md" fill="currentColor" />
            
            <p className="text-gray-800 leading-relaxed font-medium text-[15px] whitespace-pre-wrap relative z-10">
              {greeting}
            </p>
            
            <button 
              onClick={copyToClipboard}
              className="mt-6 w-full text-pink-600 bg-pink-100 hover:bg-pink-200 py-2 rounded-xl flex items-center justify-center gap-2 text-sm font-bold transition-colors"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Скопировано!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Скопировать текст
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
