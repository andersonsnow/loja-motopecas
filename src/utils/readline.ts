import readline from 'readline';

let rlInstance: readline.Interface | null = null;

function getReadline(): readline.Interface {
  if (!rlInstance) {
    rlInstance = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  return rlInstance;
}

export const rl = new Proxy({} as readline.Interface, {
  get(_target, prop, receiver) {
    return Reflect.get(getReadline(), prop, receiver);
  }
});
