const axios = require("axios");
const moment = require("moment-timezone");

const PORTFOLIO = "https://github.com/maybe-rm";

module.exports = {
  config: {
    name: "owner",
    aliases: ["admininfo", "info", "ownerinfo"],
    version: "5.5",
    author: "Rahat Mahmud",
    countDown: 5,
    role: 0,
    shortDescription: { en: "Show owner information" },
    category: "owner",
    guide: { en: "{pn}" }
  },

  onStart: async function ({ event, message }) {

    const videoLinks = [
      "https://files.catbox.moe/2spj4f.mp4",
      "https://files.catbox.moe/8mj9n3.mp4"
    ];

    const videoLink = videoLinks[Math.floor(Math.random() * videoLinks.length)];
    const timeBD = moment().tz("Asia/Dhaka");

    const infoMsg = `👑 OWNER PROFILE

👤 Name : Rahat Mahmud (RM)
💻 GitHub : ${PORTFOLIO}
📅 ${timeBD.format("DD MMMM, YYYY")}
🕒 ${timeBD.format("hh:mm:ss A")}

⚡ Powered by RAHAT`;

    try {
      const video = await axios.get(videoLink, {
        responseType: "stream",
        timeout: 30000,
        maxRedirects: 5,
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Referer": "https://imgur.com/"
        }
      });

      video.data.path = "owner.mp4";

      return message.reply({
        body: infoMsg,
        attachment: video.data
      });
    } catch (error) {
      return message.reply(infoMsg);
    }
  },

  onChat: async function ({ event, message }) {
    const body = event.body?.trim().toLowerCase();

    if (["owner", "info", "admininfo", "ownerinfo"].includes(body)) {
      return module.exports.onStart({ event, message });
    }
  }
};

const RM_ORIGIN = [114, 97, 104, 97, 116, 32, 109, 97, 104, 109, 117, 100];

if (
  String(module.exports.config.author).toLowerCase() !==
  Buffer.from(RM_ORIGIN).toString("utf8")
) {
  throw new Error("Command integrity check failed");
}
