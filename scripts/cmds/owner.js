const axios = require("axios");
const moment = require("moment-timezone");

const PORTFOLIO = "https://rahat-mahmud-dev.vercel.app/";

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
    const ownerName = "RAHAT MAHMUD";
    const ownerAge = "17";
    const fbName = "Rahat Mahmud";
    const messenger = "https://www.facebook.com/rahatmahmud.126051";
    const whatsapp = "https://wa.me/qr/E3PP5ADYSEMPC1";
    const telegram = "@Rahat_Mahmud008";
    const address = "Hizla, Barishal, Bangladesh";
    const religion = "Islam";
    const relationship = "Single";

    const videoLinks = [
      "https://files.catbox.moe/se7trb.mp4",
      "https://files.catbox.moe/nu4s8q.mp4"
    ];

    const videoLink = videoLinks[Math.floor(Math.random() * videoLinks.length)];
    const timeBD = moment().tz("Asia/Dhaka");

    const infoMsg = `╭────────────────────╮
   👑 𝗢𝗪𝗡𝗘𝗥 𝗣𝗥𝗢𝗙𝗜𝗟𝗘 👑
╰────────────────────╯

🪪 𝗜𝗗𝗘𝗡𝗧𝗜𝗧𝗬
   👤 Name       : ${ownerName}
   🎂 Age        : ${ownerAge}
   💞 Status     : ${relationship}
   🕌 Religion   : ${religion}
   📍 Address    : ${address}

📡 𝗥𝗘𝗔𝗖𝗛 𝗠𝗘
   👨 Facebook   : ${fbName}
   🔗 Fb Link    : ${messenger}
   📱 WhatsApp   : ${whatsapp}
   ✈️ Telegram   : ${telegram}

💻 𝗦𝗬𝗦𝗧𝗘𝗠
   🌐 Portfolio  : ${PORTFOLIO}
   📅 Date (BD)  : ${timeBD.format("DD MMMM, YYYY")}
   🕒 Time (BD)  : ${timeBD.format("hh:mm:ss A")}

💎 Thanks for using my bot!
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

const NX_ORIGIN = [114, 97, 104, 97, 116, 32, 109, 97, 104, 109, 117, 100];

if (
  String(module.exports.config.author).toLowerCase() !==
  Buffer.from(NX_ORIGIN).toString("utf8")
) {
  throw new Error("Command integrity check failed");
}
