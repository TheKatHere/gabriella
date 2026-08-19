const { Text } = require("../../args.js");
const { client } = require("../../index.js");
const { config, logButFancy } = require("../../utils.js");

function wrap(text) {
  return "```\n" + text + "\n```";
}

module.exports = {
  args: [new Text({ rest: true })],
  description: "Secret evil eval",
  extDescription: "Evaluates JavaScript code and returns the result.",
  async execute({ message, args }) {
    if (!message?.author?.hasBotEvalPerms) {
      logButFancy("erradmin", "" + message.author.displayName + " (" + message.author.id + ") has asked me to evaluate \"" + args + "\" but couldn't lol !");
      return message.reply("haha no \n-# you're missing the bot eval permissions :shushing_face:");
    } else logButFancy("warnadmin", "" + message.author.displayName + " (" + message.author.id + ") has asked me to evaluate \"" + args + "\"");
    try {
      const result = eval(args[0] || "");
      message.reply(wrap(result));
    } catch (err) {
      message.reply(wrap(err.message ?? err));
    }
  }
};
