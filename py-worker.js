let py, flag, buffer;
self.onmessage = async ({data: message}) => {
  if (message.t === 'init') {
    try {
      importScripts(message.cdn + 'pyodide.js');
      flag = new Int32Array(message.sab.f);
      buffer = new Uint8Array(message.sab.b);
      py = await loadPyodide();
      py.setStdout({batched: text => self.postMessage({t: 'out', s: text})});
      py.setStderr({batched: text => self.postMessage({t: 'err', s: text})});
      self.ask = prompt => {
        self.postMessage({t: 'in', p: prompt});
        Atomics.wait(flag, 0, 0);
        const length = flag[1];
        Atomics.store(flag, 0, 0);
        return new TextDecoder().decode(buffer.slice(0, length));
      };
      py.runPython("import builtins, js\nbuiltins.input = lambda prompt='': js.ask(str(prompt))");
      self.postMessage({t: 'ready'});
    } catch (error) {
      self.postMessage({t: 'done', err: String(error)});
    }
  } else if (message.t === 'run' && py) {
    try {
      const globals = py.globals.get('dict')();
      py.runPython(message.code, {globals});
      globals.destroy();
      self.postMessage({t: 'done'});
    } catch (error) {
      self.postMessage({t: 'done', err: String(error.message || error).trim().split('\n').slice(-6).join('\n')});
    }
  }
};
