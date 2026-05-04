import { useState, useEffect, useCallback, useRef } from 'react';
import { Point } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIR: Point = { x: 0, y: -1 }; // Up
const GAME_SPEED = 70;

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [dir, setDir] = useState<Point>(INITIAL_DIR);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const dirRef = useRef(dir);
  const gameLoopRef = useRef<number | null>(null);

  // keep dirRef in sync but only when we actually process a tick to prevent double-turn self-collide
  const currentMoveDirRef = useRef(dir);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      // ensure not on snake
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDir(INITIAL_DIR);
    dirRef.current = INITIAL_DIR;
    currentMoveDirRef.current = INITIAL_DIR;
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && !gameOver) {
        setIsPaused(p => !p);
        return;
      }

      const currentDir = currentMoveDirRef.current;
      let nextDir = dirRef.current;

      if ((e.key === 'ArrowUp' || e.key === 'w') && currentDir.y !== 1) nextDir = { x: 0, y: -1 };
      if ((e.key === 'ArrowDown' || e.key === 's') && currentDir.y !== -1) nextDir = { x: 0, y: 1 };
      if ((e.key === 'ArrowLeft' || e.key === 'a') && currentDir.x !== 1) nextDir = { x: -1, y: 0 };
      if ((e.key === 'ArrowRight' || e.key === 'd') && currentDir.x !== -1) nextDir = { x: 1, y: 0 };

      dirRef.current = nextDir;
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const currentDir = dirRef.current;
        currentMoveDirRef.current = currentDir;

        const nextHead = {
          x: head.x + currentDir.x,
          y: head.y + currentDir.y
        };

        // check wall collision
        if (nextHead.x < 0 || nextHead.x >= GRID_SIZE || nextHead.y < 0 || nextHead.y >= GRID_SIZE) {
          setGameOver(true);
          return prevSnake;
        }

        // check self collision
        if (prevSnake.some((segment, index) => index !== prevSnake.length - 1 && segment.x === nextHead.x && segment.y === nextHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [nextHead, ...prevSnake];

        // check food collision
        if (nextHead.x === food.x && nextHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            setHighScore(hs => Math.max(hs, newScore));
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    gameLoopRef.current = window.setInterval(moveSnake, GAME_SPEED);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [food, gameOver, isPaused, generateFood]);

  useEffect(() => {
     // Generate initial food on mount
     setFood(generateFood(INITIAL_SNAKE));
  }, [generateFood]);

  return (
    <div className="bg-[#050505] p-6 shadow-[8px_8px_0_rgba(0,255,255,1)] flex flex-col items-center border-4 border-[#0ff] relative z-30">
      <div className="flex justify-between w-full mb-6 px-4 md:px-8 drop-shadow-[4px_4px_0_#f0f]">
        <div className="flex flex-col items-start">
          <span className="text-[10px] font-pixel text-[#f0f] mb-2 uppercase">SCORE</span> 
          <span className="text-5xl md:text-6xl font-digital glitch text-[#0ff]" data-text={score.toString().padStart(4, '0')}>{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-pixel text-[#f0f] mb-2 uppercase">HIGH</span> 
          <span className="text-5xl md:text-6xl font-digital glitch text-white" data-text={highScore.toString().padStart(4, '0')}>{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>
      
      <div 
        className="relative bg-[#050505] border-4 border border-[#f0f] border-dashed overflow-hidden shadow-[inset_0_0_20px_rgba(255,0,255,0.2)]"
        style={{ 
          width: `${GRID_SIZE * 20}px`, 
          height: `${GRID_SIZE * 20}px`
        }}
      >
        {/* Grid Lines (subtle background grid) */}
        <div className="absolute inset-0 grid [grid-template-columns:repeat(20,1fr)] [grid-template-rows:repeat(20,1fr)] opacity-[0.1] pointer-events-none">
            {Array.from({ length: 400 }).map((_, i) => (
                <div key={i} className="border-r border-b border-white"></div>
            ))}
        </div>

        {/* Food */}
        <div 
          className="absolute bg-white shadow-[0_0_15px_#fff] transition-transform"
          style={{
            width: '20px', height: '20px',
            transform: `translate(${food.x * 20}px, ${food.y * 20}px) scale(0.7)`,
            clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
          }}
        />

        {/* Snake */}
        {snake.map((segment, idx) => {
          const isHead = idx === 0;
          const trailRatio = 1 - (idx / snake.length);
          return (
            <div 
              key={`${segment.x}-${segment.y}`}
              className={`absolute transition-all duration-75 ease-linear ${isHead ? 'bg-[#0ff] z-10' : 'bg-[#f0f] z-0'}`}
              style={{
                width: '18px', height: '18px', margin: '1px',
                transform: `translate(${segment.x * 20}px, ${segment.y * 20}px) scale(${isHead ? 1 : 0.6 + (trailRatio * 0.4)})`,
                boxShadow: isHead 
                  ? '0 0 10px #0ff' 
                  : `0 0 5px #f0f`,
                borderRadius: '0px',
                opacity: Math.max(0.2, trailRatio + 0.1)
              }}
            />
          )
        })}

        {/* Overlays */}
        {gameOver && (
          <div className="absolute inset-0 bg-[#050505]/90 border-4 border-[#f0f] m-2 flex flex-col items-center justify-center z-20">
            <h2 className="text-white text-3xl font-pixel mb-6 glitch text-center leading-loose" data-text="SYSTEM FAILURE">SYSTEM<br/>FAILURE</h2>
            <button 
              onClick={resetGame}
              className="px-6 py-4 bg-[#f0f] text-black font-pixel text-[10px] shadow-[4px_4px_0_#0ff] hover:translate-x-1 hover:translate-y-1 hover:shadow-[0_0_0_#0ff] transition-all uppercase active:scale-95"
            >
              Reboot Sequence
            </button>
          </div>
        )}
        
        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-[#050505]/90 border-4 border-[#0ff] m-2 flex flex-col items-center justify-center z-20">
            <h2 className="text-[#0ff] text-2xl font-pixel glitch" data-text="PAUSED">PAUSED</h2>
            <p className="text-[#f0f] mt-4 font-pixel text-[8px] uppercase">Press Space to Resume</p>
          </div>
        )}
      </div>

      <div className="mt-8 text-[#0ff] text-[8px] font-pixel flex gap-8">
          <div className="flex flex-col items-center gap-2">
              <span className="text-black bg-[#0ff] px-2 py-1 uppercase">WASD / ARROWS</span>
              <span>MOVE</span>
          </div>
          <div className="flex flex-col items-center gap-2">
              <span className="text-black bg-[#f0f] px-2 py-1 uppercase">SPACE</span>
              <span>PAUSE</span>
          </div>
      </div>
    </div>
  );
}
