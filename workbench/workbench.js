(() => {
  const labels = {
    initial: '○ 初始', running: '● 执行中', paused: 'Ⅱ 已暂停', wait: '◷ 等待',
    success: '✓ 成功', error: '× 失败', empty: '○ 空数据', changed: '↺ 参数已变化', unknown: '? 未知',
  };

  function create(root, options) {
    const { interval = 800, onChange = () => {} } = options;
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
    let state = 'initial';

    function current() { return steps[index]; }
    function pause(message = '播放已暂停；可使用下一步继续。') {
      clearInterval(timer);
      timer = undefined;
      if (state === 'running') state = 'paused';
      render(message);
    }
    function render(message = '') {
      const snapshot = current();
      if (!['running', 'paused', 'changed'].includes(state)) state = snapshot.status || 'unknown';
      root.dataset.state = state;
      status.textContent = labels[state];
      step.textContent = `${index} / ${steps.length - 1} 步`;
      explanation.textContent = snapshot.explanation;
      feedback.textContent = message || (motion.matches ? '减少动态效果：自动播放不可用，请使用下一步。' : '教学模拟；预测不代表真实证据。');
      controls.previous.disabled = index === 0 || state === 'running';
      controls.next.disabled = index === steps.length - 1 || state === 'running';
      controls.play.disabled = index === steps.length - 1 || motion.matches;
      controls.play.textContent = state === 'running' ? '暂停' : '播放';
      onChange(snapshot, { index, state });
    }
    function move(nextIndex) {
      pause();
      index = Math.max(0, Math.min(nextIndex, steps.length - 1));
      state = current().status || 'unknown';
      render();
    }
    function play() {
      if (state === 'running') return pause();
      if (motion.matches || index === steps.length - 1) return;
      state = 'running';
      render('自动播放中；暂停或页面隐藏会停止推进。');
      timer = setInterval(() => {
        if (index === steps.length - 1) return pause('播放结束。');
        index += 1;
        if (index === steps.length - 1) {
          clearInterval(timer);
          timer = undefined;
          state = current().status || 'unknown';
        }
        render();
      }, interval);
    }
    function reset(message = '已复位：保留参数，清空预测与轨迹。') {
      pause();
      index = 0;
      state = 'initial';
      predictions?.reset();
      render(message);
    }

    controls.previous.addEventListener('click', () => move(index - 1));
    controls.next.addEventListener('click', () => move(index + 1));
    controls.play.addEventListener('click', play);
    controls.reset.addEventListener('click', () => reset());
    parameters?.addEventListener('change', () => {
      pause();
      index = 0;
      state = 'changed';
      predictions?.reset();
      render('参数已变化：轨迹与预测已清空；新参数将在下次执行时生效。');
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && state === 'running') pause('页面已隐藏，播放自动暂停。');
    });
    motion.addEventListener('change', () => {
      if (motion.matches && state === 'running') pause('已启用减少动态效果，播放自动暂停。');
      else render();
    });
    render();
    return {
      next: () => move(index + 1), previous: () => move(index - 1), play, pause, reset,
      replaceSteps(nextSteps) {
        pause();
        steps = nextSteps;
        index = 0;
        state = 'changed';
        predictions?.reset();
        render('参数已变化：轨迹与预测已清空；新参数将在下次执行时生效。');
      },
      destroy: () => clearInterval(timer),
    };
  }

  window.LearningWorkbench = { create };
})();
