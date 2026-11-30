import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Circle, ExternalLink, FlaskConical, Play, RotateCcw, Sigma, Target } from 'lucide-react';
import { mathematicsModules, mathematicsTopicCount, mathematicsTopics } from './data/mathematics';
import { completeLesson } from './store';
import './mathematics.css';

const progressId = topic => `math-${topic.id}`;

function VectorLab() {
  const [a, setA] = useState({ x: 3, y: 1 });
  const [b, setB] = useState({ x: 1, y: 3 });
  const dot = a.x * b.x + a.y * b.y;
  const normA = Math.hypot(a.x, a.y);
  const normB = Math.hypot(b.x, b.y);
  const cosine = normA && normB ? dot / (normA * normB) : 0;
  const scale = 28;
  const origin = 150;
  const point = vector => ({ x: origin + vector.x * scale, y: origin - vector.y * scale });
  const pa = point(a);
  const pb = point(b);
  const pr = point({ x: a.x + b.x, y: a.y + b.y });
  const control = (label, axis, vector, setVector) => <label className="math-lab-control"><span>{label}.{axis}</span><input type="range" min="-5" max="5" step="1" value={vector[axis]} onChange={event => setVector({ ...vector, [axis]: Number(event.target.value) })} /><output>{vector[axis]}</output></label>;

  return <section className="math-lab" aria-labelledby="vector-lab-title">
    <div className="math-lab-heading"><FlaskConical size={20} /><div><p className="eyebrow">LAB INTERAKTIF</p><h2 id="vector-lab-title">Eksplorasi Vektor</h2></div></div>
    <div className="math-lab-grid">
      <svg className="math-vector-canvas" viewBox="0 0 300 300" role="img" aria-label="Visualisasi dua vektor dan hasil penjumlahan">
        <defs><marker id="arrow-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#69ceff" /></marker><marker id="arrow-b" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#ffd21a" /></marker><marker id="arrow-r" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#90dfb2" /></marker></defs>
        <line x1="20" y1={origin} x2="280" y2={origin} stroke="var(--muted)" strokeWidth="1" />
        <line x1={origin} y1="20" x2={origin} y2="280" stroke="var(--muted)" strokeWidth="1" />
        <line x1={origin} y1={origin} x2={pa.x} y2={pa.y} stroke="#69ceff" strokeWidth="3" markerEnd="url(#arrow-a)" />
        <line x1={origin} y1={origin} x2={pb.x} y2={pb.y} stroke="#ffd21a" strokeWidth="3" markerEnd="url(#arrow-b)" />
        <line x1={origin} y1={origin} x2={pr.x} y2={pr.y} stroke="#90dfb2" strokeWidth="3" markerEnd="url(#arrow-r)" />
        <circle cx={origin} cy={origin} r="3" fill="var(--text)" />
        <text x={pa.x + 7} y={pa.y - 7} fill="#69ceff" fontSize="13">a</text><text x={pb.x + 7} y={pb.y - 7} fill="#ffd21a" fontSize="13">b</text><text x={pr.x + 7} y={pr.y - 7} fill="#90dfb2" fontSize="13">a+b</text>
      </svg>
      <div className="math-lab-panel">
        <div className="math-lab-sliders">{control('a', 'x', a, setA)}{control('a', 'y', a, setA)}{control('b', 'x', b, setB)}{control('b', 'y', b, setB)}</div>
        <dl className="math-lab-results"><div><dt>a + b</dt><dd>({a.x + b.x}, {a.y + b.y})</dd></div><div><dt>a · b</dt><dd>{dot}</dd></div><div><dt>||a||</dt><dd>{normA.toFixed(2)}</dd></div><div><dt>cos θ</dt><dd>{cosine.toFixed(3)}</dd></div></dl>
      </div>
    </div>
  </section>;
}

function GradientDescentLab() {
  const [learningRate, setLearningRate] = useState(0.15);
  const [start, setStart] = useState(4);
  const [x, setX] = useState(4);
  const [history, setHistory] = useState([4]);
  const loss = x * x;
  const gradient = 2 * x;
  const scaleX = 20;
  const scaleY = 5;
  const toPoint = value => ({ x: 150 + value * scaleX, y: 235 - value * value * scaleY });
  const path = Array.from({ length: 101 }, (_, index) => {
    const value = -5 + index / 10;
    const point = toPoint(value);
    return `${index ? 'L' : 'M'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
  }).join(' ');
  const current = toPoint(x);

  function step() {
    const next = x - learningRate * gradient;
    setX(next);
    setHistory(values => [...values.slice(-39), next]);
  }

  function reset() {
    setX(start);
    setHistory([start]);
  }

  return <section className="math-lab" aria-labelledby="gradient-lab-title">
    <div className="math-lab-heading"><Target size={20} /><div><p className="eyebrow">LAB INTERAKTIF</p><h2 id="gradient-lab-title">Gradient Descent pada f(x)=x²</h2></div></div>
    <div className="math-lab-grid">
      <svg className="math-vector-canvas" viewBox="0 0 300 300" role="img" aria-label="Grafik gradient descent menuju minimum nol">
        <line x1="30" y1="235" x2="280" y2="235" stroke="var(--muted)" strokeWidth="1" />
        <line x1="150" y1="20" x2="150" y2="270" stroke="var(--muted)" strokeWidth="1" />
        <path d={path} fill="none" stroke="#69ceff" strokeWidth="3" />
        {history.map((value, index) => {
          const point = toPoint(value);
          return <circle key={`${value}-${index}`} cx={point.x} cy={point.y} r={index === history.length - 1 ? 6 : 2.5} fill={index === history.length - 1 ? '#ffd21a' : '#90dfb2'} opacity={index === history.length - 1 ? 1 : 0.35 + index / history.length * 0.5} />;
        })}
        <text x="157" y="228" fill="var(--muted)" fontSize="11">minimum</text>
      </svg>
      <div className="math-lab-panel">
        <label className="math-lab-control"><span>Titik awal</span><input type="range" min="-5" max="5" step="0.5" value={start} onChange={event => { const value = Number(event.target.value); setStart(value); setX(value); setHistory([value]); }} /><output>{start}</output></label>
        <label className="math-lab-control"><span>Learning rate</span><input type="range" min="0.01" max="1.2" step="0.01" value={learningRate} onChange={event => setLearningRate(Number(event.target.value))} /><output>{learningRate.toFixed(2)}</output></label>
        <dl className="math-lab-results"><div><dt>x</dt><dd>{x.toFixed(4)}</dd></div><div><dt>f(x)</dt><dd>{loss.toFixed(4)}</dd></div><div><dt>gradien</dt><dd>{gradient.toFixed(4)}</dd></div><div><dt>langkah</dt><dd>{history.length - 1}</dd></div></dl>
        <div className="math-lab-actions"><button className="button blue small" type="button" onClick={step}><Play size={15} />Satu langkah</button><button className="button small" type="button" onClick={reset}><RotateCcw size={15} />Reset</button></div>
        {Math.abs(x) > 100 && <p className="math-lab-warning">Learning rate terlalu besar untuk fungsi ini sehingga iterasi divergen. Turunkan nilainya.</p>}
      </div>
    </div>
  </section>;
}

function TopicView({ module, topic, topicIndex, state, setState, notify }) {
  const completed = new Set(state.completed);
  const done = completed.has(progressId(topic));
  const previous = mathematicsTopics[topicIndex - 1];
  const next = mathematicsTopics[topicIndex + 1];

  function finish() {
    setState(current => completeLesson(current, progressId(topic)));
    notify('Topik matematika ditandai selesai.');
  }

  return <div className="math-topic-layout">
    <aside className="math-sidebar" aria-label="Daftar modul matematika">
      <a className="math-sidebar-home" href="#/matematika"><ArrowLeft size={16} />Semua modul</a>
      {mathematicsModules.map((item, index) => {
        const doneCount = item.topics.filter(topicItem => completed.has(progressId(topicItem))).length;
        return <a className={`math-module-link${item.id === module.id ? ' active' : ''}`} href={`#/matematika/${item.id}/${item.topics[0].id}`} key={item.id}>
          <span>{String(index + 1).padStart(2, '0')}</span><div><strong>{item.title}</strong><small>{doneCount}/{item.topics.length} selesai</small></div>
        </a>;
      })}
    </aside>

    <article className="math-topic">
      <div className="math-topic-breadcrumb"><a href="#/matematika">Matematika</a><span>/</span><span>{module.title}</span></div>
      <p className="eyebrow accent">TOPIK {topicIndex + 1} DARI {mathematicsTopicCount}</p>
      <h1>{topic.title}</h1>
      <p className="math-topic-summary">{topic.summary}</p>

      <section className="math-formula"><span>RUMUS / KONSEP</span><pre>{topic.formula}</pre></section>
      <div className="math-explanation">{topic.explanation.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      <section className="math-application"><Code2Icon /><div><h2>Kaitannya dengan Computer Science</h2><p>{topic.application}</p></div></section>
      <section className="math-example"><span>CONTOH</span><pre>{topic.example}</pre></section>

      {topic.lab === 'vectors' && <VectorLab />}
      {topic.lab === 'gradient-descent' && <GradientDescentLab />}

      <div className="math-topic-footer">
        <div>{previous ? <a className="button small" href={`#/matematika/${previous.moduleId}/${previous.id}`}><ArrowLeft size={16} />{previous.title}</a> : <span />}</div>
        <button className={`button small ${done ? 'finished' : 'yellow'}`} type="button" disabled={done} onClick={finish}>{done ? <CheckCircle2 size={16} /> : <Circle size={16} />}{done ? 'Sudah selesai' : 'Tandai selesai'}</button>
        <div>{next ? <a className="button small" href={`#/matematika/${next.moduleId}/${next.id}`}>{next.title}<ArrowRight size={16} /></a> : <a className="button small" href="#/matematika">Selesai<CheckCircle2 size={16} /></a>}</div>
      </div>
    </article>
  </div>;
}

function Code2Icon() {
  return <Sigma size={25} aria-hidden="true" />;
}

export default function Mathematics({ state, setState, notify, moduleId, topicId }) {
  const completed = useMemo(() => new Set(state.completed), [state.completed]);
  const module = mathematicsModules.find(item => item.id === moduleId);
  const topic = mathematicsTopics.find(item => item.id === topicId && item.moduleId === moduleId);

  if (moduleId && (!module || (topicId && !topic))) {
    return <main className="mathematics-page"><section className="math-inner"><h1>Topik tidak ditemukan</h1><p>Pilih modul dari daftar kurikulum matematika.</p><a className="button blue small" href="#/matematika">Kembali ke matematika<ArrowRight size={16} /></a></section></main>;
  }

  if (module && topic) return <main className="mathematics-page"><div className="math-inner math-topic-container"><TopicView module={module} topic={topic} topicIndex={mathematicsTopics.indexOf(topic)} state={state} setState={setState} notify={notify} /></div></main>;

  const completedCount = mathematicsTopics.filter(item => completed.has(progressId(item))).length;
  return <main className="mathematics-page">
    <header className="math-hero">
      <div className="math-inner">
        <p className="eyebrow">MATEMATIKA UNTUK COMPUTER SCIENCE</p>
        <h1>Pahami Matematika di Balik Kode.</h1>
        <p>Dari logika dan aljabar linear hingga kalkulus, probabilitas, optimasi, grafis, dan keamanan. Materi orisinal berbahasa Indonesia dengan contoh penerapan langsung.</p>
        <div className="math-overview"><span><BookOpen size={16} />{mathematicsModules.length} modul</span><span><Sigma size={16} />{mathematicsTopicCount} topik</span><span><CheckCircle2 size={16} />{completedCount}/{mathematicsTopicCount} selesai</span></div>
      </div>
    </header>

    <section className="math-inner math-content" aria-label="Kurikulum matematika">
      <div className="math-featured-labs">
        <a href="#/matematika/linear-algebra/vectors"><FlaskConical size={22} /><div><strong>Lab Vektor</strong><span>Eksplorasi dot product dan cosine similarity.</span></div><ArrowRight size={18} /></a>
        <a href="#/matematika/calculus/gradients"><Target size={22} /><div><strong>Lab Gradient Descent</strong><span>Lihat learning rate mengubah proses optimasi.</span></div><ArrowRight size={18} /></a>
      </div>
      <div className="math-module-grid">
        {mathematicsModules.map((item, index) => {
          const done = item.topics.filter(topicItem => completed.has(progressId(topicItem))).length;
          return <a className="math-module-card" href={`#/matematika/${item.id}/${item.topics[0].id}`} key={item.id}>
            <div className="math-module-number">{String(index + 1).padStart(2, '0')}</div>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <div className="math-module-topics">{item.topics.slice(0, 4).map(topicItem => <span key={topicItem.id}>{topicItem.title}</span>)}{item.topics.length > 4 && <span>+{item.topics.length - 4} topik</span>}</div>
            <div className="math-module-progress"><div><span>{done}/{item.topics.length} selesai</span><span>{Math.round(done / item.topics.length * 100)}%</span></div><div className="math-progress-track"><span style={{ width: `${done / item.topics.length * 100}%` }} /></div></div>
            <div className="math-module-cta">Mulai modul<ArrowRight size={17} /></div>
          </a>;
        })}
      </div>
    </section>
  </main>;
}
