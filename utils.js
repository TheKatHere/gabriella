const { Filter } = require("glin-profanity");
const { client } = require("./index.js")
const { Chalk } = require("chalk");
const customChalk = new Chalk({ level: 1 });

/**
 * @param {import("discord.js").Message | null | undefined} message
 * @returns {Promise<import("discord.js").Attachment[]>}
 */
async function getAttachments(message) {
  if (message.attachments.size > 0) return message.attachments.toJSON();
  if (message.reference) {
    const replied = await message.fetchReference().catch(() => null);
    if (replied?.attachments.size > 0) return replied.attachments.toJSON();
  }
  return [];
}

const filter = new Filter({
  detectLeetspeak: true,
  leetspeakLevel: "aggressive",
  normalizeUnicode: true,
  caseSensitive: false,
  ignoreWords: ["fuck", "shit", "piss"]
});

function hasBadWords(string) {
  return filter.isProfane(string);
}

/**
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function random(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  if (min > max) [min, max] = [max, min];
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

class Semaphore {
  constructor(max) {
    this.max = max;
    this.count = 0;
    this.queue = [];
  }
  acquire() {
    return new Promise(resolve => {
      if (this.count < this.max) {
        this.count++;
        resolve();
      } else {
        this.queue.push(resolve);
      }
    });
  }
  release() {
    if (this.queue.length > 0) {
      this.queue.shift()();
    } else {
      this.count--;
    }
  }
}

<<<<<<< HEAD
=======
/**
 * @param {string} mode "info", "warn", "err", "fatal" PLUS "", "reload", "ai", "local", "fun", "admin", "util", and "ping"
 * @param {string} text "any"
 * @returns {void} nothing; instead logs text to console with colours
 */
function logButFancy(mode, text) {
  const totalSeconds = client.uptime / 1000.0;
  const loggedButFancy =
    mode.endsWith("reload") ? customChalk.bold.hex("#f80") :
      mode.endsWith("ai") ? customChalk.bold.magenta :
        mode.endsWith("local") ? customChalk.bold.blue :
          mode.endsWith("fun") ? customChalk.bold.green :
            mode.endsWith("admin") ? customChalk.bold.red :
              mode.endsWith("util") ? customChalk.bold.cyan:
                mode.endsWith("ping") ? customChalk.bold.white:
                  customChalk.bold.yellow;

  const pfx = customChalk.bold.white(" [ ") + loggedButFancy(totalSeconds) + customChalk.bold.white(" ] ");
  if (mode.startsWith("info")) console.log(
    pfx + customChalk.white(" " + text)
  );
  else if (mode.startsWith("warn")) console.log(
    pfx + customChalk.yellow(" " + text)
  );
  else if (mode.startsWith("err")) console.log(
    pfx + customChalk.red(" " + text)
  );
  else if (mode.startsWith("fatal")) console.log(
    pfx + customChalk.bgRed(" " + text)
  );
}

>>>>>>> 49b4344 (Log, but fancy!)
const ollamaSemaphore = new Semaphore(2);

module.exports = {
  getAttachments,
  hasBadWords,
  random,
  logButFancy,
  ollamaSemaphore
};
