const { EmbedBuilder, AttachmentBuilder } = require("discord.js");
const { Text, Num, Bool, Union } = require("../../args.js");
const { client } = require("../../index.js");
const { logButFancy } = require("../../utils.js");

module.exports = {
  description: "Replies with pong",
  execute({ message }) {

    logButFancy("infoutil", message.author.displayName + " (" + message.author.id + ") pung me")
    message.reply(`pong\nmy ping is like \`${client.ws.ping}ms\``);
  },
};
