const { Text } = require("../../args.js");
const { loadFeatures, saveFeatures } = require("../../databases.js");
const { logButFancy } = require("../../utils.js");

module.exports = {
  args: [new Text({ rest: true, optional: true })],
  aliases: ["feat", "fts", "f", "list-all-of-the-delicious-features-that-only-admins-can-see-pretty-please"],
  description: "View or toggle bot features",
  extDescription: "View the current bot features, or toggle a feature on or off.",
  async execute({ message, args }) {
    const features = loadFeatures();
    const input = (args[0] || "").trim();
    logButFancy("warnadmin", message.author.displayName + " (" + message.author.id + ") is querying my features with args "+args)
    if (!input || input === "list") {
      const lines = Object.entries(features).map(
        ([name, enabled]) => `${enabled ? "✅" : "❌"} \`${name}\``
      );
      return message.reply(
        `current bot features:\n${lines.join("\n")}`
      );
    }

    const parts = input.split(/\s+/);
    if (parts.length < 2) {
      return message.reply("do something`");
    }

    const [name, state] = parts;
    if (!(name in features)) {
      return message.reply(
        `what kind of feature is \`${name}\`? use one of these: ${Object.keys(features).join(", ")}`
      );
    }

    const enabled = /^(on|true|1|enable)$/i.test(state);
    if (!enabled && !/^(off|false|0|disable)$/i.test(state)) {
      return message.reply("State must be `on` or `off`");
    }

    features[name] = enabled;
    saveFeatures(features);
    message.reply(`feature \`${name}\` ${enabled ? "enabled" : "disabled"}`);
  },
};
