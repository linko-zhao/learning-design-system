(() => {
  const labels = {
    initial: '○ 初始', running: '● 执行中', paused: 'Ⅱ 已暂停', wait: '◷ 等待',
    success: '✓ 成功', error: '× 失败', empty: '○ 空数据', changed: '↺ 参数已变化', unknown: '? 未知',
  };

  function create(root, options) {
    const { interval = 1750, onChange = () => {}, comparePrediction = () => '', feedback: defaultFeedback = '可步进、播放或复位。' } = options;
    let steps = options.steps;
    const controls = Object.fromEntries(['previous', 'next', 'play', 'reset'].map(name => [name, root.querySelector(`[data-workbench-${name}]`)]));
    const status = root.querySelector('[data-workbench-status]');
    const step = root.querySelector('[data-workbench-step]');
    const explanation = root.querySelector('[data-workbench-explanation]');
    const feedback = root.querySelector('[data-workbench-feedback]');
    const parameters = root.querySelector('[data-workbench-parameters]');
    const predictions = root.querySelector('[data-workbench-predictions]');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0;
    let timer;
    let playback = 'stopped';
    let started = false;

    function current() { return steps[index]; }
    function render(message = '') {
      const snapshot = current();
      const snapshotState = snapshot.status || 'unknown';
      const state = playback === 'stopped' ? snapshotState : playback;
      root.dataset.state = state;
      status.textContent = playback === 'running' && snapshotState !== 'initial'
        ? `${labels.running} · ${labels[snapshotState]}`
        : labels[state];
      step.textContent = `第 ${index} / ${steps.length - 1} 步`;
      explanation.textContent = snapshot.explanation;
      const prediction = predictions?.elements.namedItem('prediction');
      if (prediction) prediction.disabled = started;
      const comparison = index === steps.length - 1 && prediction?.value ? comparePrediction(prediction.value, snapshot) : '';
      feedback.textContent = comparison || message || (motion.matches ? '减少动态效果：自动播放不可用，请使用下一步。' : defaultFeedback);
      const focused = document.activeElement;
      controls.previous.disabled = index === 0 || playback === 'running';
      controls.next.disabled = index === steps.length - 1 || playback === 'running';
      controls.play.disabled = index === steps.length - 1 || motion.matches;
      controls.play.textContent = playback === 'running' ? '暂停' : '播放';
      // Native buttons lose focus when disabled at a playback boundary.
      if (Object.values(controls).includes(focused) && focused.disabled) {
        const target = [controls.next, controls.previous, controls.reset].find(button => !button.disabled);
        // Playback can finish after the reader has scrolled away.
        target?.focus({ preventScroll: focused === controls.play });
      }
      onChange(snapshot, { index, state });
    }
    function stopPlayback() {
      clearInterval(timer);
      timer = undefined;
      if (playback === 'running') playback = 'paused';
    }
    function pause(message = '播放已暂停；可使用下一步继续。') {
      stopPlayback();
      render(message);
    }
    function move(nextIndex) {
      if (nextIndex > index) started = true;
      stopPlayback();
      index = Math.max(0, Math.min(nextIndex, steps.length - 1));
      playback = 'stopped';
      render();
    }
    function play() {
      if (playback === 'running') return pause();
      if (motion.matches || index === steps.length - 1) return;
      started = true;
      playback = 'running';
      render('自动播放中；暂停或页面隐藏会停止推进。');
      timer = setInterval(() => {
        if (index === steps.length - 1) return pause('播放结束。');
        index += 1;
        if (index === steps.length - 1) {
          clearInterval(timer);
          timer = undefined;
          playback = 'stopped';
        }
        render();
      }, interval);
    }
    function changeParameters(nextSteps, message) {
      stopPlayback();
      if (nextSteps) steps = nextSteps;
      index = 0;
      started = false;
      playback = 'changed';
      predictions?.reset();
      render(message);
    }
    function reset() {
      stopPlayback();
      index = 0;
      playback = 'stopped';
      started = false;
      predictions?.reset();
      render('已复位：保留参数，清空预测与轨迹。');
    }

    controls.previous.addEventListener('click', () => move(index - 1));
    controls.next.addEventListener('click', () => move(index + 1));
    controls.play.addEventListener('click', play);
    controls.reset.addEventListener('click', reset);
    for (const form of [parameters, predictions]) form?.addEventListener('submit', event => event.preventDefault());
    parameters?.addEventListener('change', () => changeParameters(null, '参数已变化：轨迹与预测已清空；新参数将在下次执行时生效。'));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && playback === 'running') pause('页面已隐藏，播放自动暂停。');
    });
    motion.addEventListener('change', () => {
      if (motion.matches && playback === 'running') pause('已启用减少动态效果，播放自动暂停。');
      else render();
    });
    render();
    return {
      next: () => move(index + 1), previous: () => move(index - 1), play, pause, reset,
      replaceSteps: nextSteps => changeParameters(nextSteps, '参数已变化：轨迹与预测已清空；新参数将在下次执行时生效。'),
      destroy: () => clearInterval(timer),
    };
  }

  window.LearningWorkbench = { create };
})();
