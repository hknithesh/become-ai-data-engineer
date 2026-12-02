const homepage = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#090d12">
    <meta name="description" content="A practical, project-first roadmap to becoming an AI data engineer. Learn modern data foundations and build systems ready for AI.">
    <title>Become an AI Data Engineer</title>
    <style>
      :root {
        color-scheme: dark;
        --ink: #f0f3f5;
        --muted: #9ba6ad;
        --subtle: #6d7981;
        --canvas: #090d12;
        --panel: #10171d;
        --line: rgba(212, 226, 232, .11);
        --mint: #b6f09c;
        --blue: #a4c7ff;
        --violet: #c1a8ff;
        --mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-synthesis: none;
        text-rendering: optimizeLegibility;
      }

      * { box-sizing: border-box; }
      html { scroll-behavior: smooth; scroll-padding-top: 96px; }
      a:focus-visible, button:focus-visible { outline: 2px solid var(--mint); outline-offset: 3px; }
      body {
        margin: 0;
        overflow-x: clip;
        background:
          radial-gradient(ellipse at 75% 4%, rgba(87, 107, 151, .13), transparent 34rem),
          var(--canvas);
        color: var(--ink);
        -webkit-font-smoothing: antialiased;
      }
      a { color: inherit; text-decoration: none; }
      button { font: inherit; }
      .shell { width: min(1120px, calc(100% - 48px)); margin-inline: auto; }
      .topbar {
        position: sticky;
        z-index: 10;
        top: 0;
        border-bottom: 1px solid var(--line);
        background: rgba(9, 13, 18, .86);
        backdrop-filter: blur(16px);
      }
      .nav {
        display: flex;
        min-height: 76px;
        align-items: center;
        justify-content: space-between;
        gap: 30px;
      }
      .brand { display: inline-flex; align-items: center; gap: 11px; font-size: 14px; font-weight: 650; letter-spacing: -.025em; }
      .brand-mark {
        display: grid;
        width: 34px;
        height: 34px;
        place-items: center;
        border: 1px solid rgba(182, 240, 156, .3);
        border-radius: 11px;
        background: rgba(182, 240, 156, .08);
        color: var(--mint);
      }
      .brand-mark svg { width: 20px; height: 20px; }
      .nav-links { display: flex; align-items: center; gap: 30px; color: #aeb8bf; font-size: 13px; }
      .nav-links a:hover, .footer-links a:hover { color: var(--mint); }
      .nav-actions { display: flex; align-items: center; gap: 12px; }
      .button {
        display: inline-flex;
        min-height: 44px;
        align-items: center;
        justify-content: center;
        gap: 9px;
        padding: 0 17px;
        border: 1px solid var(--line);
        border-radius: 9px;
        color: var(--ink);
        font-size: 13px;
        font-weight: 600;
        transition: transform .18s ease, border-color .18s ease, background .18s ease;
      }
      .button:hover { transform: translateY(-2px); border-color: rgba(182, 240, 156, .45); }
      .button-primary { border-color: var(--mint); background: var(--mint); color: #10170e; }
      .button-primary:hover { border-color: #cef6bb; background: #cef6bb; }
      .button-quiet { background: rgba(255, 255, 255, .025); }
      .button svg { width: 15px; height: 15px; }
      .cta-short { display: none; }
      .menu-toggle { display: none; width: 42px; height: 42px; border: 1px solid var(--line); border-radius: 9px; background: transparent; color: var(--ink); }

      .hero {
        position: relative;
        display: grid;
        min-height: 590px;
        grid-template-columns: 1.04fr .96fr;
        align-items: center;
        gap: 64px;
        padding-block: 78px 88px;
      }
      .hero::before {
        position: absolute;
        z-index: -1;
        top: 10%;
        right: 0;
        width: 65%;
        height: 85%;
        background: radial-gradient(ellipse, rgba(91, 123, 173, .16), transparent 68%);
        content: "";
        pointer-events: none;
      }
      .eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        color: #c6d0d5;
        font-family: var(--mono);
        font-size: 11px;
        letter-spacing: .045em;
        text-transform: uppercase;
      }
      .eyebrow-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--mint); box-shadow: 0 0 14px rgba(182, 240, 156, .7); }
      h1 { max-width: 650px; margin: 25px 0 22px; font-size: clamp(46px, 6vw, 72px); font-weight: 590; letter-spacing: -.075em; line-height: .99; }
      .headline-accent { color: var(--mint); }
      .hero-copy { max-width: 490px; margin: 0; color: #a7b2b9; font-size: 16px; line-height: 1.8; }
      .hero-actions { display: flex; flex-wrap: wrap; gap: 11px; margin-top: 30px; }
      .hero-note { display: flex; align-items: center; gap: 9px; margin-top: 25px; color: var(--subtle); font-family: var(--mono); font-size: 11px; }
      .hero-note svg { width: 15px; height: 15px; color: var(--mint); }
      .hero-visual { position: relative; min-width: 0; }
      .visual-glow { position: absolute; inset: 12% 4%; border-radius: 50%; background: rgba(141, 174, 231, .09); filter: blur(48px); }
      .flow-card {
        position: relative;
        overflow: hidden;
        padding: 22px;
        border: 1px solid rgba(201, 218, 228, .14);
        border-radius: 17px;
        background: linear-gradient(145deg, rgba(21, 31, 39, .96), rgba(13, 19, 25, .97));
        box-shadow: 0 30px 90px rgba(0, 0, 0, .35);
      }
      .flow-card::after {
        position: absolute;
        top: -80px;
        right: -50px;
        width: 230px;
        height: 230px;
        border: 1px solid rgba(164, 199, 255, .08);
        border-radius: 50%;
        box-shadow: 0 0 0 26px rgba(164, 199, 255, .025), 0 0 0 52px rgba(164, 199, 255, .018);
        content: "";
        pointer-events: none;
      }
      .card-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 21px; }
      .card-heading strong { font-size: 13px; font-weight: 570; }
      .live-label { display: inline-flex; align-items: center; gap: 7px; color: #a9b5b9; font-family: var(--mono); font-size: 10px; }
      .live-label span { width: 6px; height: 6px; border-radius: 50%; background: var(--mint); }
      .code-window { overflow: hidden; border: 1px solid rgba(212, 226, 232, .1); border-radius: 11px; background: #0a1015; }
      .window-bar { display: flex; align-items: center; gap: 6px; padding: 11px 13px; border-bottom: 1px solid rgba(212, 226, 232, .08); }
      .window-bar i { width: 7px; height: 7px; border-radius: 50%; background: #465159; }
      .window-bar span { margin-left: 5px; color: #7e8b93; font-family: var(--mono); font-size: 10px; }
      .code-lines { display: grid; gap: 11px; padding: 17px 15px 19px; color: #b9c5cb; font-family: var(--mono); font-size: 11px; }
      .code-line { display: flex; gap: 12px; white-space: pre; }
      .line-no { width: 13px; color: #57636a; text-align: right; }
      .token-purple { color: var(--violet); }
      .token-green { color: var(--mint); }
      .token-blue { color: var(--blue); }
      .flow-label { margin: 20px 0 12px; color: #8e9ba2; font-family: var(--mono); font-size: 10px; letter-spacing: .04em; text-transform: uppercase; }
      .flow-steps { display: grid; grid-template-columns: 1fr 22px 1fr 22px 1fr; align-items: center; }
      .flow-step { display: grid; min-height: 65px; align-content: center; justify-items: center; gap: 6px; border: 1px solid var(--line); border-radius: 9px; background: rgba(255, 255, 255, .025); color: #d3dade; font-size: 10px; text-align: center; }
      .flow-step svg { width: 16px; height: 16px; color: var(--mint); }
      .flow-arrow { color: #69767e; text-align: center; }
      .flow-arrow svg { width: 14px; height: 14px; }
      .float-tag { position: absolute; display: flex; align-items: center; gap: 8px; padding: 9px 11px; border: 1px solid rgba(212, 226, 232, .14); border-radius: 8px; background: #121b22; color: #d1d9dd; box-shadow: 0 12px 30px rgba(0, 0, 0, .2); font-family: var(--mono); font-size: 10px; }
      .float-tag svg { width: 14px; height: 14px; color: var(--blue); }
      .float-tag-top { top: -20px; right: -18px; }
      .float-tag-bottom { bottom: -19px; left: -18px; }

      .section { padding-block: 88px; border-top: 1px solid var(--line); }
      .section-heading { display: flex; align-items: end; justify-content: space-between; gap: 32px; margin-bottom: 34px; }
      .section-kicker { margin: 0 0 12px; color: var(--mint); font-family: var(--mono); font-size: 10px; letter-spacing: .09em; text-transform: uppercase; }
      h2 { max-width: 600px; margin: 0; font-size: clamp(30px, 4vw, 43px); font-weight: 550; letter-spacing: -.055em; line-height: 1.1; }
      .section-intro { max-width: 390px; margin: 0 0 3px; color: var(--muted); font-size: 14px; line-height: 1.8; }
      .roadmap { display: grid; grid-template-columns: repeat(4, 1fr); gap: 13px; }
      .phase {
        position: relative;
        min-height: 242px;
        padding: 20px 18px 19px;
        border: 1px solid var(--line);
        border-radius: 12px;
        background: linear-gradient(155deg, rgba(255, 255, 255, .035), rgba(255, 255, 255, .012));
        transition: transform .2s ease, border-color .2s ease;
      }
      .phase:hover { transform: translateY(-4px); border-color: rgba(182, 240, 156, .3); }
      .phase-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 28px; }
      .phase-number { color: #849198; font-family: var(--mono); font-size: 11px; }
      .phase-icon { display: grid; width: 34px; height: 34px; place-items: center; border: 1px solid var(--line); border-radius: 9px; color: var(--mint); }
      .phase-icon svg { width: 17px; height: 17px; }
      .phase h3 { margin: 0 0 9px; font-size: 15px; font-weight: 580; letter-spacing: -.02em; }
      .phase p { min-height: 53px; margin: 0 0 17px; color: var(--muted); font-size: 12px; line-height: 1.7; }
      .phase-tags { display: flex; flex-wrap: wrap; gap: 6px; }
      .phase-tags span { padding: 5px 7px; border: 1px solid var(--line); border-radius: 5px; color: #aeb9bf; font-family: var(--mono); font-size: 9px; }

      .stack-section { padding-top: 81px; }
      .stack-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
      .stack-item { display: flex; min-height: 91px; align-items: flex-start; gap: 13px; padding: 17px; border: 1px solid var(--line); border-radius: 11px; background: rgba(255, 255, 255, .018); }
      .stack-icon { display: grid; width: 34px; height: 34px; flex: 0 0 34px; place-items: center; border-radius: 9px; background: rgba(164, 199, 255, .09); color: var(--blue); }
      .stack-icon svg { width: 17px; height: 17px; }
      .stack-item:nth-child(3n + 2) .stack-icon { background: rgba(182, 240, 156, .08); color: var(--mint); }
      .stack-item:nth-child(3n) .stack-icon { background: rgba(193, 168, 255, .09); color: var(--violet); }
      .stack-item strong { display: block; margin: 1px 0 6px; font-size: 12px; font-weight: 570; }
      .stack-item span { display: block; color: var(--muted); font-size: 11px; line-height: 1.5; }

      .project-card {
        display: grid;
        grid-template-columns: 1.1fr .9fr;
        gap: 30px;
        align-items: center;
        overflow: hidden;
        padding: 33px;
        border: 1px solid rgba(164, 199, 255, .18);
        border-radius: 15px;
        background: linear-gradient(115deg, rgba(35, 49, 62, .5), rgba(18, 26, 34, .68));
      }
      .project-card h2 { max-width: 500px; font-size: clamp(28px, 3.5vw, 38px); }
      .project-card p:not(.section-kicker) { max-width: 480px; margin: 15px 0 22px; color: var(--muted); font-size: 13px; line-height: 1.8; }
      .pipeline { display: grid; gap: 9px; }
      .pipeline-row { display: flex; align-items: center; gap: 12px; padding: 11px 12px; border: 1px solid var(--line); border-radius: 9px; background: rgba(8, 13, 18, .55); }
      .pipeline-index { display: grid; width: 25px; height: 25px; flex: 0 0 25px; place-items: center; border: 1px solid rgba(182, 240, 156, .25); border-radius: 7px; color: var(--mint); font-family: var(--mono); font-size: 10px; }
      .pipeline-row strong { display: block; font-size: 11px; font-weight: 550; }
      .pipeline-row span { display: block; margin-top: 3px; color: #8d999f; font-size: 10px; }
      .pipeline-connector { height: 8px; margin-left: 24px; border-left: 1px dashed rgba(182, 240, 156, .4); }

      .closing { display: flex; align-items: center; justify-content: space-between; gap: 30px; padding-block: 64px; }
      .closing h2 { max-width: 560px; font-size: clamp(28px, 4vw, 40px); }
      .closing p:not(.section-kicker) { margin: 12px 0 0; color: var(--muted); font-size: 13px; line-height: 1.7; }
      .footer { border-top: 1px solid var(--line); }
      .footer-inner { display: flex; min-height: 84px; align-items: center; justify-content: space-between; gap: 20px; color: var(--subtle); font-size: 11px; }
      .footer-links { display: flex; gap: 19px; }
      .footer-links a { color: #9ba6ad; }

      @media (max-width: 860px) {
        .hero { min-height: auto; grid-template-columns: 1fr; gap: 48px; padding-block: 75px 78px; }
        .hero-copy { max-width: 590px; }
        .hero-visual { width: min(100%, 560px); margin-inline: auto; }
        .roadmap, .stack-grid { grid-template-columns: repeat(2, 1fr); }
        .phase { min-height: 218px; }
        .project-card { grid-template-columns: 1fr; }
      }
      @media (max-width: 620px) {
        .shell { width: min(100% - 36px, 1120px); }
        .nav { min-height: 66px; }
        .nav > .brand { white-space: nowrap; font-size: 12px; }
        .nav-actions { gap: 8px; }
        .nav-links {
          position: absolute;
          top: calc(100% + 1px);
          right: 0;
          left: 0;
          display: none;
          align-items: stretch;
          gap: 0;
          padding: 8px 18px 16px;
          border-bottom: 1px solid var(--line);
          background: #0b1015;
        }
        .nav-links.is-open { display: flex; flex-direction: column; }
        .nav-links a { padding: 13px 0; }
        .nav-actions .button { min-height: 39px; padding-inline: 11px; font-size: 11px; white-space: nowrap; }
        .nav-actions .button-quiet { display: none; }
        .menu-toggle { display: grid; place-items: center; }
        .menu-toggle svg { width: 18px; height: 18px; }
        .hero { gap: 42px; padding-block: 64px 65px; }
        h1 { max-width: 500px; font-size: clamp(44px, 13vw, 62px); }
        .hero-copy { font-size: 14px; }
        .float-tag-top { right: -5px; }
        .float-tag-bottom { left: -5px; }
        .section { padding-block: 65px; }
        .section-heading { align-items: flex-start; flex-direction: column; gap: 14px; margin-bottom: 25px; }
        .section-intro { font-size: 13px; }
        .roadmap { gap: 9px; }
        .phase { min-height: 235px; padding: 16px 13px; }
        .phase-top { margin-bottom: 20px; }
        .phase p { font-size: 11px; }
        .phase-tags span { font-size: 8px; }
        .stack-grid { gap: 8px; }
        .stack-item { min-height: 88px; gap: 9px; padding: 12px 10px; }
        .stack-icon { width: 29px; height: 29px; flex-basis: 29px; }
        .stack-item strong { font-size: 11px; }
        .stack-item span { font-size: 10px; }
        .project-card { gap: 24px; padding: 23px 18px; }
        .closing { align-items: flex-start; flex-direction: column; padding-block: 56px; }
        .footer-inner { align-items: flex-start; flex-direction: column; justify-content: center; padding-block: 21px; }
      }
      @media (max-width: 380px) {
        .flow-card { padding: 15px; }
        .code-lines { font-size: 9px; }
        .phase { min-height: 250px; }
      }
      @media (max-width: 420px) {
        .cta-full { display: none; }
        .cta-short { display: inline; }
      }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; animation-duration: .01ms !important; }
      }
    </style>
  </head>
  <body>
    <header class="topbar">
      <nav class="nav shell" aria-label="Main navigation">
        <a class="brand" href="#" aria-label="Become an AI Data Engineer home">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M5 18V8.5L12 5l7 3.5V18l-7 3-7-3Z" stroke="currentColor" stroke-width="1.5"/><path d="m5.5 8.8 6.5 3.3 6.5-3.3M12 12.2V21M8.5 6.8l7 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          </span>
          <span>Become an AI Data Engineer</span>
        </a>
        <div class="nav-links" id="nav-links">
          <a href="#roadmap">Roadmap</a>
          <a href="#toolkit">Toolkit</a>
          <a href="#projects">Projects</a>
        </div>
        <div class="nav-actions">
          <a class="button button-quiet" href="#toolkit">Explore the stack</a>
          <a class="button button-primary" href="#roadmap"><span class="cta-full">Start the roadmap</span><span class="cta-short">Start here</span> <span aria-hidden="true">↗</span></a>
          <button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-controls="nav-links" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </nav>
    </header>

    <main>
      <section class="hero shell" aria-labelledby="hero-title">
        <div>
          <p class="eyebrow"><span class="eyebrow-dot"></span> A practical path into modern data</p>
          <h1 id="hero-title">Become an<br><span class="headline-accent">AI data engineer.</span></h1>
          <p class="hero-copy">Learn to move data from raw sources to reliable, AI-ready products. Build the foundations, connect the tools, and make projects you can explain.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#roadmap">Explore the roadmap <span aria-hidden="true">↓</span></a>
            <a class="button button-quiet" href="#projects">See what you’ll build</a>
          </div>
          <p class="hero-note">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 19 6v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg>
            Fundamentals first. AI where it adds value.
          </p>
        </div>

        <div class="hero-visual" aria-label="A preview of a modern data pipeline">
          <div class="visual-glow"></div>
          <div class="float-tag float-tag-top">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 5h14v14H5zM9 9h6M9 12h6M9 15h3"/></svg>
            SQL · Python · AI
          </div>
          <div class="flow-card">
            <div class="card-heading"><strong>A modern data workflow</strong><span class="live-label"><span></span> CONCEPT</span></div>
            <div class="code-window" aria-label="Example SQL transformation">
              <div class="window-bar"><i></i><i></i><i></i><span>models/customer_signals.sql</span></div>
              <div class="code-lines" aria-hidden="true">
                <div class="code-line"><span class="line-no">1</span><span><span class="token-purple">select</span> customer_id,</span></div>
                <div class="code-line"><span class="line-no">2</span><span>       <span class="token-green">count</span>(<span class="token-blue">distinct</span> order_id)</span></div>
                <div class="code-line"><span class="line-no">3</span><span>         <span class="token-purple">as</span> order_count</span></div>
                <div class="code-line"><span class="line-no">4</span><span><span class="token-purple">from</span> <span class="token-blue">stg_orders</span></span></div>
                <div class="code-line"><span class="line-no">5</span><span><span class="token-purple">group by</span> customer_id</span></div>
              </div>
            </div>
            <p class="flow-label">From source to useful signal</p>
            <div class="flow-steps">
              <div class="flow-step"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/></svg>Sources</div>
              <span class="flow-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span>
              <div class="flow-step"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 5h16M4 12h16M4 19h16M8 3v4m8 3v4m-5 3v4"/></svg>Model</div>
              <span class="flow-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span>
              <div class="flow-step"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 4 7v5c0 4.5 3.2 7.5 8 9 4.8-1.5 8-4.5 8-9V7l-8-4Z"/><path d="m9 12 2 2 4-4"/></svg>AI-ready</div>
            </div>
          </div>
          <div class="float-tag float-tag-bottom">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m4 17 5-5 4 3 7-8"/><path d="M15 7h5v5"/></svg>
            Reliable by design
          </div>
        </div>
      </section>

      <section class="section" id="roadmap" aria-labelledby="roadmap-title">
        <div class="shell">
          <div class="section-heading">
            <div><p class="section-kicker">The learning path</p><h2 id="roadmap-title">A clear route from data basics to AI systems.</h2></div>
            <p class="section-intro">Build the skills in the order you’ll use them: understand the data, shape it well, then put it to work.</p>
          </div>
          <div class="roadmap">
            <article class="phase">
              <div class="phase-top"><span class="phase-number">PHASE 01</span><span class="phase-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 5h14v14H5zM8 9h8M8 12h5M8 15h7"/></svg></span></div>
              <h3>Build the foundations</h3>
              <p>Get comfortable querying, scripting, and thinking in tables and systems.</p>
              <div class="phase-tags"><span>SQL</span><span>Python</span><span>Git</span></div>
            </article>
            <article class="phase">
              <div class="phase-top"><span class="phase-number">PHASE 02</span><span class="phase-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 5h16M4 12h16M4 19h16M8 3v4m8 3v4m-5 3v4"/></svg></span></div>
              <h3>Model trusted data</h3>
              <p>Turn messy inputs into documented, tested datasets people can rely on.</p>
              <div class="phase-tags"><span>Warehousing</span><span>dbt</span><span>Quality</span></div>
            </article>
            <article class="phase">
              <div class="phase-top"><span class="phase-number">PHASE 03</span><span class="phase-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="6" cy="18" r="2"/><path d="M8 6h3a3 3 0 0 1 3 3v0a3 3 0 0 0 3 3M8 18h3a3 3 0 0 0 3-3v0"/></svg></span></div>
              <h3>Ship dependable pipelines</h3>
              <p>Automate ingestion and transformations with observability and recovery in mind.</p>
              <div class="phase-tags"><span>APIs</span><span>Airflow</span><span>Cloud</span></div>
            </article>
            <article class="phase">
              <div class="phase-top"><span class="phase-number">PHASE 04</span><span class="phase-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1"/><circle cx="12" cy="12" r="4"/></svg></span></div>
              <h3>Make data AI-ready</h3>
              <p>Prepare useful context for retrieval and AI features with sound data practices.</p>
              <div class="phase-tags"><span>Embeddings</span><span>RAG</span><span>Evaluation</span></div>
            </article>
          </div>
        </div>
      </section>

      <section class="section stack-section" id="toolkit" aria-labelledby="toolkit-title">
        <div class="shell">
          <div class="section-heading">
            <div><p class="section-kicker">The toolkit</p><h2 id="toolkit-title">Learn the ideas behind the tools.</h2></div>
            <p class="section-intro">Tools change. The ability to select, connect, and operate them is what carries across projects.</p>
          </div>
          <div class="stack-grid">
            <div class="stack-item"><span class="stack-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 5h14v14H5zM8 9h8M8 12h5M8 15h8"/></svg></span><div><strong>Query & transform</strong><span>SQL · Python · dbt</span></div></div>
            <div class="stack-item"><span class="stack-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 7h16M4 12h16M4 17h16"/><circle cx="8" cy="7" r="1.3" fill="currentColor"/><circle cx="15" cy="12" r="1.3" fill="currentColor"/><circle cx="10" cy="17" r="1.3" fill="currentColor"/></svg></span><div><strong>Orchestrate workflows</strong><span>Scheduling · retries · lineage</span></div></div>
            <div class="stack-item"><span class="stack-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 19V5m0 14h16M8 15l3-4 3 2 5-7"/></svg></span><div><strong>Store & scale</strong><span>Warehouses · lakes · Spark</span></div></div>
            <div class="stack-item"><span class="stack-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v3m0 12v3M3 12h3m12 0h3"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></span><div><strong>Power AI features</strong><span>Embeddings · retrieval · RAG</span></div></div>
          </div>
        </div>
      </section>

      <section class="section" id="projects" aria-labelledby="project-title">
        <div class="shell">
          <div class="project-card">
            <div>
              <p class="section-kicker">Learn by building</p>
              <h2 id="project-title">Make a project that tells the whole story.</h2>
              <p>Practice the complete journey: bring in source data, shape a trusted model, then make that context available to an AI-powered experience.</p>
              <a class="button button-primary" href="#roadmap">See the learning path <span aria-hidden="true">↗</span></a>
            </div>
            <div class="pipeline" aria-label="Four stages of the capstone project">
              <div class="pipeline-row"><span class="pipeline-index">01</span><div><strong>Ingest real-world data</strong><span>Connect a source and validate what arrived</span></div></div>
              <div class="pipeline-connector"></div>
              <div class="pipeline-row"><span class="pipeline-index">02</span><div><strong>Model & test the data</strong><span>Transform it into a reliable product</span></div></div>
              <div class="pipeline-connector"></div>
              <div class="pipeline-row"><span class="pipeline-index">03</span><div><strong>Serve useful context</strong><span>Prepare it for search and AI applications</span></div></div>
            </div>
          </div>
          <div class="closing">
            <div><p class="section-kicker">Start with the next step</p><h2>Strong AI starts with strong data.</h2><p>Follow the roadmap and build your skills one practical layer at a time.</p></div>
            <a class="button button-primary" href="#roadmap">Start with the foundations <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="footer-inner shell">
        <a class="brand" href="#"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M5 18V8.5L12 5l7 3.5V18l-7 3-7-3Z" stroke="currentColor" stroke-width="1.5"/><path d="m5.5 8.8 6.5 3.3 6.5-3.3M12 12.2V21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></span><span>Become an AI Data Engineer</span></a>
        <span>Build the data. Make the AI useful.</span>
        <div class="footer-links"><a href="#roadmap">Roadmap</a><a href="#toolkit">Toolkit</a><a href="#projects">Projects</a></div>
      </div>
    </footer>
    <script>
      const menuButton = document.querySelector(".menu-toggle");
      const menu = document.querySelector("#nav-links");
      menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
        menu.classList.toggle("is-open", !isOpen);
      });
      menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          menu.classList.remove("is-open");
          menuButton.setAttribute("aria-expanded", "false");
          menuButton.setAttribute("aria-label", "Open navigation menu");
        }
      });
    </script>
  </body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        status: "ok",
        service: "become-ai-data-engineer",
      });
    }

    if (url.pathname === "/" && (request.method === "GET" || request.method === "HEAD")) {
      return new Response(request.method === "HEAD" ? null : homepage, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=300",
        },
      });
    }

    return new Response("Not found", {
      status: 404,
      headers: {
        "content-type": "text/plain; charset=utf-8",
      },
    });
  },
};
