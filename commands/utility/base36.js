const { EmbedBuilder, AttachmentBuilder } = require("discord.js");
const { Text, Num, Bool, Union } = require("../../args.js");
const { client } = require("../../index.js");
const { random, logButFancy } = require("../../utils.js");

module.exports = {
  args: [],
  description: "Get a random number in base 36",
  execute({ message, args }) {
    logButFancy("infoutil", message.author.displayName + " (" + message.author.id + ") wanted to eval in base36 args "+args)

    message.reply({
      content: random(1, Number.MAX_SAFE_INTEGER).toString(36),
      allowedMentions: { parse: [] }
    });
  }
};
