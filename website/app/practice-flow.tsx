import Image from 'next/image';

const bars = [8,16,26,44,26,58,37,19,8,16,32,54,24,38,15,29,56,38,21,9,16,27,15];
const steps = [
  ['按组听', '先完整听一组句子，弄清场景，也听听句子之间是怎么接上的。'],
  ['逐句跟读', '遇到难句就单独重听，跟着原音模仿重音、停顿和节奏。'],
  ['看图核对', '先借助配图理解句意，卡住时再打开中文翻译。'],
] as const;

function StepArtwork({ step }: { step: number }) {
  if (step === 2) return <div className="step-art step-art-picture" aria-hidden="true">
    <Image src="/phrase-atlas-releases/neighborhood.webp" fill sizes="(max-width: 700px) 85vw, 360px" alt="" />
  </div>;
  return <div className={'step-art step-art-'+step} aria-hidden="true">
    <svg viewBox="0 0 320 146" focusable="false">
      {step === 0 ? <>
        <path d="M24 73H296" stroke="currentColor" opacity=".24" />
        {bars.map((height, i) => <rect key={i} x={28 + i*12} y={73-height/2} width="4" height={height} rx="2" fill="currentColor" opacity={i<9 ? 1 : i<16 ? .6 : .38} />)}
        <path d="M129 41v64m86-64v64" stroke="currentColor" strokeDasharray="2 5" opacity=".35" />
      </> : <>
        <rect x="60" y="48" width="200" height="50" rx="25" fill="currentColor" opacity=".1"/>
        <path d="M84 73h152" stroke="currentColor" opacity=".24"/>
        <path d="M108 73h91" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="108" cy="73" r="4" fill="currentColor"/><circle cx="199" cy="73" r="4" fill="currentColor"/>
        <path d="M199 56c-13-31-70-31-85 0m0 0 1-12m-1 12 12-3M108 90c14 31 70 31 86 0m0 0-1 12m1-12-12 3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      </>}
    </svg>
  </div>;
}

export function PracticeFlow() {
  return <section className="workflow" id="practice" aria-labelledby="workflow-title">
    <div className="workflow-intro">
      <h2 id="workflow-title">从一组，到一句。</h2>
      <p>先听懂大意，再把难句练到能开口。</p>
    </div>
    <ol className="steps">
      {steps.map(([title, description], index) => <li key={title}>
        <StepArtwork step={index} />
        <div className="step-copy">
          <span className="step-number" aria-hidden="true">0{index+1}</span>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </li>)}
    </ol>
  </section>;
}
