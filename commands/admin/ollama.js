const { spawn } = require("child_process");
const { config } = require("../../databases");
const { loadFeatures } = require("../../databases.js");
const OLLAMA_BIN = config?.ollamaBin ?? false;
const OLLAMA_HOST = config?.ollamaHost || "http://localhost:11434";

async function isRunning() {
  try {
    const res = await fetch(`${OLLAMA_HOST}/api/tags`, { signal: AbortSignal.timeout(3000) });
    return res.ok;
  } catch {
    return false;
  }
}

module.exports = {
  description: "Start Ollama if it isn't already running",
  extDescription: "Starts the Ollama server if it isn't already running. This is only needed if you are using the Ollama LLM integration.",
  async execute({ message }) {
    const features = loadFeatures();
<<<<<<< HEAD
<<<<<<< HEAD
    logButFancy("warnadmin", message.author.displayName + " (" + message.author.id + ") is trying to start Ollama")
=======
>>>>>>> a52ffff (Drive-in Theatre)
=======
    logButFancy("warnadmin", message.author.displayName + " (" + message.author.id + ") is trying to start Ollama")
>>>>>>> 49b4344 (Log, but fancy!)
    if (features["disable-ai"]) return message.reply("*I--I can't handle this right now...*\n-# AI Features have been disabled on this instance.");
    if (OLLAMA_BIN === false) return await message.reply("ollama bin config is missing");

    const reply = await message.reply("checking if ollama is running...");

    if (await isRunning()) {
      return reply.edit("ollama is already running");
    }

    await reply.edit("ollama isn't running, starting it...");

    const child = spawn(OLLAMA_BIN, ["serve"], {
      detached: true,
      stdio: "ignore",
      windowsHide: true,
    });
    child.unref();

    for (let i = 0; i < 5; i++) {
      await new Promise(r => setTimeout(r, 3000));
      if (await isRunning()) {
        return reply.edit("ollama has been started");
      }
    }

    return reply.edit("started ollama but couldn't confirm it's ready");
  },
};
